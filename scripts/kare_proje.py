#!/usr/bin/env python3
"""Build a "limited animation" project: numbered still frames (made in ChatGPT) laid out on the voice track.

Input: a kurgu (edit) JSON, e.g. seriler/27-kat/b01-kurgu.json:
  {
    "proje": "27-kat-b01",                 # frames live in public/kareler/<proje>/NNN.png|jpg|webp
    "satirlar": [{"id": "k1", "kim": "kaan", "metin": "Stajyer! ..."}],   # voices from voice/sesler.json
    "cekimler": [                           # shots, in order
      {"kare": "001", "sure": 2.0, "aciklama": "...", "kamera": "yaklas", "gecis": "erime"},
      {"kare": {"kapali": "004", "yari": "005", "acik": "006"}, "satir": "k1", "kamera": "sabit",
       "efekt": ["yumruk"], "aciklama": "..."}
    ],
    "sfx": [{"dosya": "sfx/whoosh.mp3", "cekim": 3, "kaydir": 0.0, "ses": 0.4}],
    "muzik": {"dosya": "muzik/x.mp3", "ses": 0.25}          # optional
  }
A shot with "satir" starts that line at the shot's start (+0.12 s) and lasts the line plus "ara" (default 0.3 s)
unless "sure" is given; a shot without one lasts "sure" seconds. Several frames on one line: give the first
shot the "satir" and the next ones "sure" only (they play while the line continues).

What it does: synthesizes missing lines with scripts/tts.py's voices (public/voice/<proje>/), measures each line's
loudness envelope per video frame (for mouth flaps), lays everything out, and writes src/kare/projeler/<id>.ts,
which the KareVideo composition plays. Missing frame files are fine: the video shows a numbered placeholder card
with the shot description, so the timing can be checked before any image exists.

  python3 scripts/kare_proje.py seriler/27-kat/b01-kurgu.json            # build
  python3 scripts/kare_proje.py seriler/27-kat/b01-kurgu.json --yeniden-ses   # re-voice every line
"""
import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
from tts import duration, synth, word_times  # noqa: E402

FPS = 30
MOTOR = "chirp"  # "el" = ElevenLabs for characters that have an "el" voice in voice/sesler.json
SES_GECIKME = 0.12
UZANTILAR = (".png", ".jpg", ".jpeg", ".webp")


def ts_ad(proje):
    return re.sub(r"[^A-Za-z0-9]", "_", proje)


# room the line is heard in (voice reverb); "telefon" = the other end of a phone call
ODA = {
    "dis": "aecho=0.8:0.4:50:0.08",
    "kucuk": "aecho=0.8:0.5:14|27:0.16|0.09",
    "ofis": "aecho=0.8:0.6:35|70:0.13|0.07",
    "ev": "aecho=0.8:0.5:22|41:0.12|0.07",
    "telefon": "highpass=f=320,lowpass=f=3400,acompressor=threshold=-20dB:ratio=3,volume=1.4",
}


def synth_markup(metin, ses, hiz):
    """Chirp 3 HD with [pause short] / [pause] / [pause long] tags (sent as markup)."""
    import base64
    import urllib.request
    girdi = {"markup": metin} if "[pause" in metin else {"text": metin}
    body = {"input": girdi, "voice": {"languageCode": "tr-TR", "name": ses},
            "audioConfig": {"audioEncoding": "MP3", "speakingRate": hiz}}
    req = urllib.request.Request("https://texttospeech.googleapis.com/v1/text:synthesize",
                                 data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return base64.b64decode(json.load(r)["audioContent"])


def synth_el(metin, voice_id, duygu=""):
    """ElevenLabs eleven_v3 (Turkish, audio tags like [excited] [sighs] [whispers]); key comes from the proxy."""
    import urllib.request
    metin = re.sub(r"\s*\[pause long\]\s*", "... ", metin)
    metin = re.sub(r"\s*\[pause[^\]]*\]\s*", "... ", metin).replace("......", "...")
    body = {"text": (duygu + " " + metin).strip(), "model_id": "eleven_v3", "language_code": "tr",
            "voice_settings": {"stability": 0.5, "similarity_boost": 0.8}}
    req = urllib.request.Request(
        f"https://api.elevenlabs.io/v1/text-to-speech/{voice_id}?output_format=mp3_44100_128",
        data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "xi-api-key": "proxy"})
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read()


def temiz(metin):
    return re.sub(r"\s*\[pause[^\]]*\]\s*", " ", metin).strip()


def ses_uret(satir, kimler, hedef):
    cfg = kimler[satir["kim"]]
    cfg = cfg if isinstance(cfg, dict) else {"ses": cfg}
    raw = hedef.with_suffix(".raw.mp3")
    el = cfg.get("el") if MOTOR == "el" else None
    if el:
        raw.write_bytes(synth_el(satir["metin"], el["voice_id"], satir.get("duygu", "")))
    else:
        raw.write_bytes(synth_markup(satir["metin"], cfg["ses"], satir.get("hiz", 1.0)))
    af = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05"
    perde = 1.0 if el else cfg.get("perde", 1.0) * satir.get("perde", 1.0)
    if perde != 1.0 or ("tempo" in cfg and not el):
        af = f"rubberband=pitch={perde}:tempo={cfg.get('tempo', 1.0)}:formant=preserved,{af}"
    oda = "telefon" if satir.get("telefon") else satir.get("oda")
    if oda:
        af += "," + ODA[oda]
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-af", af, str(hedef)], check=True)
    raw.unlink()


def zarf(dosya):
    """Loudness per video frame, 0-1 (95th percentile = 1)."""
    pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(dosya), "-ac", "1", "-ar", "16000",
                          "-f", "s16le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768
    n = 16000 // FPS
    kare = len(x) // n + 1
    x = np.pad(x, (0, kare * n - len(x)))
    rms = np.sqrt((x.reshape(kare, n) ** 2).mean(axis=1))
    tepe = np.percentile(rms, 95) or 1
    return [round(float(min(1, v / tepe)), 3) for v in rms]


def kare_dosyasi(proje, ad):
    for u in UZANTILAR:
        if (ROOT / "public" / "kareler" / proje / f"{ad}{u}").exists():
            return f"kareler/{proje}/{ad}{u}"
    return None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("kurgu")
    ap.add_argument("--yeniden-ses", action="store_true")
    ap.add_argument("--motor", choices=["chirp", "el"], default="el",
                    help="voice engine: el = ElevenLabs v3 where a character has an el voice (default), chirp = Google")
    a = ap.parse_args()
    global MOTOR
    MOTOR = a.motor
    k = json.loads(Path(a.kurgu).read_text(encoding="utf-8"))
    proje = k["proje"]
    kimler = json.loads((ROOT / "voice" / "sesler.json").read_text(encoding="utf-8"))
    ses_klasor = ROOT / "public" / "voice" / proje
    ses_klasor.mkdir(parents=True, exist_ok=True)

    satirlar = {}
    for i, s in enumerate(k.get("satirlar", []), 1):
        f = ses_klasor / f"{i:02d}-{s['id']}-{s['kim']}.mp3"
        if a.yeniden_ses or not f.exists():
            if s["kim"] not in kimler:
                sys.exit(f"no voice for '{s['kim']}' in voice/sesler.json")
            ses_uret(s, kimler, f)
            print(f"ses: {f.name}  {s['metin']}")
        d = duration(f)
        satirlar[s["id"]] = {**s, "dosya": f"voice/{proje}/{f.name}", "sure": d,
                             "kelimeler": word_times(temiz(s["metin"]), d), "zarf": zarf(f)}

    t = 0.0
    cekimler, sesler, altyazi, ortamlar = [], [], [], []
    ortam = None
    for c in k["cekimler"]:
        bas = t
        if "ortam" in c:
            ortam = c["ortam"]
        bf = round(bas * FPS)
        if ortamlar and ortamlar[-1]["ad"] == ortam:
            pass
        else:
            if ortamlar:
                ortamlar[-1]["son"] = bf
            if ortam:
                ortamlar.append({"ad": ortam, "dosya": f"sfx/ortam/{ortam}.wav", "bas": bf, "son": None,
                                 "ses": c.get("ortamSes", 1.0)})
        satir = satirlar.get(c.get("satir")) if c.get("satir") else None
        if c.get("satir") and not satir:
            sys.exit(f"unknown line id {c['satir']}")
        sure = c.get("sure") or (satir["sure"] + SES_GECIKME + c.get("ara", 0.3) if satir else 2.0)
        kare = c["kare"]
        if isinstance(kare, dict):
            dosyalar = {ag: kare_dosyasi(proje, ad) for ag, ad in kare.items()}
            etiket = "/".join(kare.values())
        else:
            dosyalar = {"kapali": kare_dosyasi(proje, kare)}
            etiket = kare
        konusma = None
        if satir:
            sb = bas + SES_GECIKME
            sesler.append({"dosya": satir["dosya"], "bas": round(sb * FPS), "ses": satir.get("ses", 0.95)})
            altyazi.append({"kim": satir["kim"], "bas": round(sb * FPS), "son": round((sb + satir["sure"]) * FPS),
                            "kelimeler": [[w["kelime"], w["baslangic"], w["bitis"]] for w in satir["kelimeler"]]})
            konusma = {"dosya": satir["dosya"], "bas": round(sb * FPS)}
        cekimler.append({
            "bas": round(bas * FPS), "son": round((bas + sure) * FPS), "etiket": etiket, "dosyalar": dosyalar,
            "aciklama": c.get("aciklama", ""), "kamera": c.get("kamera", "sabit"), "efekt": c.get("efekt", []),
            "gecis": c.get("gecis", "kesme"), "konusma": konusma,
        })
        t += sure

    if ortamlar and ortamlar[-1]["son"] is None:
        ortamlar[-1]["son"] = round(t * FPS) + 15
    ortamlar = [o for o in ortamlar if o["son"] and o["son"] > o["bas"]]

    # a shot without its own line keeps the mouth of the line still playing (several frames on one line)
    son_konusma = None
    for c in cekimler:
        if c["konusma"]:
            son_konusma = c["konusma"]
        elif son_konusma and c["bas"] < son_konusma["bas"] + len(
                next(s["zarf"] for s in satirlar.values() if s["dosya"] == son_konusma["dosya"])):
            c["konusma"] = son_konusma

    sfx = []
    for s in k.get("sfx", []):
        c = cekimler[s["cekim"] - 1]
        sfx.append({"dosya": s["dosya"], "bas": c["bas"] + round(s.get("kaydir", 0) * FPS), "ses": s.get("ses", 0.4)})

    cikti = {
        "proje": proje, "fps": FPS, "sure": round(t * FPS) + 15, "cekimler": cekimler, "sesler": sesler,
        "altyazi": altyazi, "sfx": sfx, "muzik": k.get("muzik"),
        "ortamlar": [{key: o[key] for key in ("dosya", "bas", "son", "ses")} for o in ortamlar],
        "zarflar": {s["dosya"]: s["zarf"] for s in satirlar.values()},
    }
    hedef = ROOT / "src" / "kare" / "projeler" / f"{ts_ad(proje)}.ts"
    hedef.parent.mkdir(parents=True, exist_ok=True)
    hedef.write_text(
        f"// Generated by scripts/kare_proje.py from {Path(a.kurgu).as_posix()}. Do not edit by hand.\n"
        "import type { KareProje } from \"../tipler\";\n\n"
        f"export const PROJE: KareProje = {json.dumps(cikti, ensure_ascii=False)};\n", encoding="utf-8")
    eksik = [c["etiket"] for c in cekimler if None in c["dosyalar"].values()]
    print(f"{hedef.relative_to(ROOT)}: {len(cekimler)} çekim, {len(sesler)} replik, {t:.1f} sn")
    if eksik:
        print(f"görseli henüz olmayan çekim: {len(eksik)} (yer tutucu kartla gösterilir)")


if __name__ == "__main__":
    main()
