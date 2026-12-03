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
# Voice colouring. No reverb: it made the words muddy ("boğuk"). Every line gets a light clarity EQ
# (less low-mid mud, a little presence); "telefon" = the other end of a phone call.
NETLIK = "highpass=f=90,equalizer=f=280:t=q:w=1.2:g=-2.5,equalizer=f=3500:t=q:w=1:g=2.5"
ODA = {
    "dis": NETLIK,
    "kucuk": NETLIK,
    "ofis": NETLIK,
    "ev": NETLIK,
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


def el_metin(metin, duygu=""):
    metin = re.sub(r"\s*\[pause[^\]]*\]\s*", "... ", metin).replace("......", "...")
    return (duygu + " " + metin).strip()


def sahne_uret(sid, grup, kimler, klasor, proje, sira, yeniden):
    """Voice a whole scene in one ElevenLabs dialogue take; cut it into per-line files with real word timings.
    The take and its timestamps are cached (sahne-<id>.mp3/.json), so a rebuild costs no credits."""
    import base64
    import urllib.request
    ham = klasor / f"sahne-{sid}.mp3"
    js = klasor / f"sahne-{sid}.json"
    girdi = [{"text": el_metin(s["metin"], s.get("duygu", "")), "voice_id": kimler[s["kim"]]["el"]["voice_id"]}
             for s in grup]
    if yeniden or not (ham.exists() and js.exists()) or json.loads(js.read_text()).get("girdi") != girdi:
        body = {"inputs": girdi, "model_id": "eleven_v3", "language_code": "tr"}
        req = urllib.request.Request(
            "https://api.elevenlabs.io/v1/text-to-dialogue/with-timestamps?output_format=mp3_44100_128",
            data=json.dumps(body).encode(), headers={"Content-Type": "application/json", "xi-api-key": "proxy"})
        with urllib.request.urlopen(req, timeout=300) as r:
            d = json.load(r)
        ham.write_bytes(base64.b64decode(d["audio_base64"]))
        js.write_text(json.dumps({"girdi": girdi, "segmentler": d["voice_segments"], "hiza": d["alignment"]},
                                 ensure_ascii=False))
        print(f"sahne {sid}: {len(grup)} replik tek parça seslendirildi")
    veri = json.loads(js.read_text())
    seg = {g["dialogue_input_index"]: g for g in veri["segmentler"]}
    hiza = veri["hiza"]
    karakter, bas_t, son_t = hiza["characters"], hiza["character_start_times_seconds"], hiza["character_end_times_seconds"]
    sonuc = {}
    for j, s in enumerate(grup):
        g = seg[j]
        a0 = max(0.0, g["start_time_seconds"] - 0.03)
        a1 = (seg[j + 1]["start_time_seconds"] if j + 1 in seg else g["end_time_seconds"] + 0.4)
        a1 = min(a1, g["end_time_seconds"] + 0.35)
        f = klasor / f"{sira[s['id']]:02d}-{s['id']}-{s['kim']}.mp3"
        af = "afade=t=out:st={:.3f}:d=0.06".format(max(0.0, a1 - a0 - 0.06))
        oda = "telefon" if s.get("telefon") else s.get("oda")
        af += "," + (ODA[oda] if oda else NETLIK)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{a0:.3f}", "-to", f"{a1:.3f}", "-i", str(ham),
                        "-af", af, str(f)], check=True)
        # real word timings from the character alignment, tags in [brackets] dropped
        kelimeler, kelime, kb, ke, etiket = [], "", None, None, False
        for ci in range(g["character_start_index"], min(g["character_end_index"], len(karakter))):
            ch = karakter[ci]
            if ch == "[":
                etiket = True
            if etiket:
                etiket = ch != "]"
                continue
            if ch.isspace():
                if kelime.strip(". "):
                    kelimeler.append({"kelime": kelime, "baslangic": round(kb - a0, 3), "bitis": round(ke - a0, 3)})
                kelime, kb = "", None
                continue
            kelime += ch
            kb = bas_t[ci] if kb is None else kb
            ke = son_t[ci]
        if kelime.strip(". "):
            kelimeler.append({"kelime": kelime, "baslangic": round(kb - a0, 3), "bitis": round(ke - a0, 3)})
        hedef_kelime = temiz(s["metin"]).split()
        if len(kelimeler) != len(hedef_kelime):  # fall back to estimated timings if the alignment disagrees
            kelimeler = word_times(temiz(s["metin"]), a1 - a0)
        else:
            for w, h in zip(kelimeler, hedef_kelime):
                w["kelime"] = h
        sonuc[s["id"]] = {**s, "dosya": f"voice/{proje}/{f.name}", "sure": duration(f), "kelimeler": kelimeler,
                          "zarf": zarf(f)}
    return sonuc


DUYGU_TR = {}  # optional Turkish wording of emotion tags for the Gemini director note (tags are passed as-is otherwise)


def sozcukler(metin):
    """Lower-case words of a line, punctuation and digits dropped (Turkish-aware)."""
    metin = metin.replace("I", "ı").replace("İ", "i").lower()
    return [w for w in re.findall(r"[a-zçğıöşü]+", metin) if len(w) > 1]


def yaziya_dok(dosya):
    """Transcribe a take with Gemini Flash (to check that no line was skipped)."""
    import base64
    import urllib.request
    body = {"contents": [{"parts": [
        {"inline_data": {"mime_type": "audio/wav", "data": base64.b64encode(Path(dosya).read_bytes()).decode()}},
        {"text": "Bu Türkçe ses kaydını kelimesi kelimesine, sayıları yazıyla yaz. Sadece metni yaz."}]}]}
    req = urllib.request.Request(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
        data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        d = json.load(r)
    return "".join(p.get("text", "") for p in d["candidates"][0]["content"]["parts"])


def sahne_gemini(sid, grup, kimler, klasor, proje, sira, yeniden, kurgu_ad):
    """Voice a whole scene in one Gemini TTS take (up to two speakers), then cut it into lines.
    Gemini returns no timestamps: line boundaries are estimated from the text and snapped to the nearest
    pause in the audio. The take is cached (sahne-<id>-gem.wav/.json); a rebuild costs nothing."""
    import base64
    import urllib.request
    ham = klasor / f"sahne-{sid}-gem.wav"
    js = klasor / f"sahne-{sid}-gem.json"
    adlar = {}
    for s in grup:
        adlar.setdefault(s["kim"], s["kim"].capitalize())
    notlar = "\n".join(f"- {adlar[s['kim']]}: {s.get('duygu', '').replace('[', '').replace(']', '').strip() or 'doğal'}"
                       for s in grup)
    yonerge = ("Aşağıdaki Türkçe sahneyi bir anime dizisinin dublajı gibi, doğal, sinematik ve duygulu seslendir. "
               "Repliklerin arasında doğal bir nefes payı bırak, üç nokta gördüğün yerde dur. Satırların duyguları:\n"
               + notlar + "\n\n")
    metin = "\n".join(f"{adlar[s['kim']]}: {temiz(s['metin'])}" for s in grup)
    istek = yonerge + metin
    konusmacilar = list(dict.fromkeys(s["kim"] for s in grup))
    if len(konusmacilar) > 2:
        sys.exit(f"scene {sid}: Gemini takes at most two speakers per scene")
    if len(konusmacilar) == 1:
        konus = {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": kimler[konusmacilar[0]]["gemini"]}}}
    else:
        konus = {"multiSpeakerVoiceConfig": {"speakerVoiceConfigs": [
            {"speaker": adlar[k], "voiceConfig": {"prebuiltVoiceConfig": {"voiceName": kimler[k]["gemini"]}}}
            for k in konusmacilar]}}
    if yeniden or not (ham.exists() and js.exists()) or json.loads(js.read_text()).get("istek") != istek:
        body = {"contents": [{"parts": [{"text": istek}]}],
                "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": konus}}
        # Gemini TTS sometimes answers with no audio, or silently skips a line. Every take is transcribed and
        # compared with the script; a take that lost words is made again (at most three tries in all).
        beklenen = sozcukler(" ".join(temiz(s["metin"]) for s in grup))
        for deneme in range(3):
            req = urllib.request.Request(
                "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-pro-preview-tts:generateContent",
                data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
            with urllib.request.urlopen(req, timeout=300) as r:
                d = json.load(r)
            try:
                pcm = base64.b64decode(d["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])
            except (KeyError, IndexError):
                print(f"sahne {sid}: Gemini ses döndürmedi ({d.get('candidates', [{}])[0].get('finishReason')}), "
                      "yeniden deneniyor")
                continue
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-",
                            str(ham)], input=pcm, check=True)
            duyulan = sozcukler(yaziya_dok(ham))
            kapsam = len([w for w in beklenen if w in duyulan]) / max(1, len(beklenen))
            if kapsam >= 0.85:
                break
            print(f"sahne {sid}: metnin yalnızca %{kapsam * 100:.0f}'i okunmuş, yeniden deneniyor")
        else:
            sys.exit(f"scene {sid}: no complete take after three tries")
        js.write_text(json.dumps({"istek": istek}, ensure_ascii=False))
        print(f"sahne {sid}: {len(grup)} replik Gemini ile tek parça seslendirildi")
    toplam = duration(ham)
    # pauses in the take (start, end) of at least 0.25 s
    out = subprocess.run(["ffmpeg", "-i", str(ham), "-af", "silencedetect=n=-38dB:d=0.25", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    bas_l = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    son_l = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    sessiz = [(a, b) for a, b in zip(bas_l, son_l)]
    # Boundaries: a line's share of the text is its share of the SPOKEN time (pauses left out), so a long
    # dramatic pause inside a line ("Ben döndüğümde... o yoktu.") is not mistaken for the gap between lines.
    # Each boundary goes into the pause whose spoken-time position is nearest the estimate.
    sessiz = [g for g in sessiz if g[0] > 0.05 and g[1] < toplam - 0.05]
    konusma = toplam - sum(b - a for a, b in sessiz)
    once = []  # spoken seconds before each pause
    for a, b in sessiz:
        once.append(a - sum(min(y, a) - x for x, y in sessiz if x < a))
    uz = [len(temiz(s["metin"])) for s in grup]
    sinir, birikim, son_i = [], 0, -1
    for L in uz[:-1]:
        birikim += L
        hedef_t = konusma * birikim / sum(uz)
        aday = [i for i in range(son_i + 1, len(sessiz))]
        if aday:
            i = min(aday, key=lambda i: abs(once[i] - hedef_t))
            son_i = i
            sinir.append((sessiz[i][0] + sessiz[i][1]) / 2)
        else:
            sinir.append(toplam * birikim / sum(uz))
    kesim = [0.0] + sinir + [toplam]
    sonuc = {}
    for j, s in enumerate(grup):
        a0, a1 = kesim[j], kesim[j + 1]
        f = klasor / f"{sira[s['id']]:02d}-{s['id']}-{s['kim']}.mp3"
        oda = "telefon" if s.get("telefon") else s.get("oda")
        af = ("silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.04,"
              "areverse,silenceremove=start_periods=1:start_threshold=-42dB:start_silence=0.12,areverse,"
              + (ODA[oda] if oda else NETLIK))
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{a0:.3f}", "-to", f"{a1:.3f}", "-i", str(ham),
                        "-af", af, "-ar", "44100", str(f)], check=True)
        d = duration(f)
        sonuc[s["id"]] = {**s, "dosya": f"voice/{proje}/{f.name}", "sure": d,
                          "kelimeler": word_times(temiz(s["metin"]), d), "zarf": zarf(f)}
    return sonuc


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
    ap.add_argument("--motor", choices=["chirp", "el", "gemini"], default="gemini",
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
    liste = k.get("satirlar", [])
    # RULE: a scene's lines are voiced together in one take (ElevenLabs text-to-dialogue), so voices and emotion
    # stay continuous from line to line; each line is then cut out of the take at its real boundaries.
    sahneler = []
    for s in liste:
        sid = s.get("sahne")
        if sid and sahneler and sahneler[-1][0] == sid:
            sahneler[-1][1].append(s)
        else:
            sahneler.append((sid, [s]))
    sira = {s["id"]: i for i, s in enumerate(liste, 1)}
    for sid, grup in sahneler:
        gem_ok = MOTOR == "gemini" and all(isinstance(kimler.get(s["kim"]), dict) and kimler[s["kim"]].get("gemini")
                                           for s in grup)
        if gem_ok:
            satirlar.update(sahne_gemini(sid or grup[0]["id"], grup, kimler, ses_klasor, proje, sira, a.yeniden_ses,
                                         a.kurgu))
            continue
        el_ok = MOTOR == "el" and all(isinstance(kimler.get(s["kim"]), dict) and kimler[s["kim"]].get("el") for s in grup)
        if el_ok:
            satirlar.update(sahne_uret(sid or grup[0]["id"], grup, kimler, ses_klasor, proje, sira, a.yeniden_ses))
            continue
        for s in grup:
            f = ses_klasor / f"{sira[s['id']]:02d}-{s['id']}-{s['kim']}.mp3"
            if a.yeniden_ses or not f.exists():
                if s["kim"] not in kimler:
                    sys.exit(f"no voice for '{s['kim']}' in voice/sesler.json")
                ses_uret(s, kimler, f)
                print(f"ses: {f.name}  {s['metin']}")
            d = duration(f)
            satirlar[s["id"]] = {**s, "dosya": f"voice/{proje}/{f.name}", "sure": d,
                                 "kelimeler": word_times(temiz(s["metin"]), d), "zarf": zarf(f)}

    # RULE: a shot never cuts away before its sound effect has played: it lasts at least offset + effect
    # length (at most 2.5 s longer than written), so a spill, a crash or a ding finishes on its own picture.
    asgari = {}
    for e in k.get("sfx", []):
        if e.get("tasabilir"):
            continue
        d = duration(ROOT / "public" / e["dosya"])
        asgari[e["cekim"]] = max(asgari.get(e["cekim"], 0), e.get("kaydir", 0) + d + 0.1)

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
        no = len(cekimler) + 1
        if no in asgari and asgari[no] > sure:
            sure = min(asgari[no], sure + 2.5)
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
            **({"odak": c["odak"]} if "odak" in c else {}), **({"zum": c["zum"]} if "zum" in c else {}),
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

    # music: from the start of shot bas_cekim to the start of shot son_cekim (1-based), faded, ducked under speech
    muzik = k.get("muzik")
    if muzik:
        b = cekimler[muzik.get("bas_cekim", 1) - 1]["bas"] + round(muzik.get("kaydir", 0) * FPS)
        e = cekimler[muzik["son_cekim"] - 1]["bas"] if muzik.get("son_cekim") else round(t * FPS) + 15
        muzik = {"dosya": muzik["dosya"], "ses": muzik.get("ses", 0.3), "bas": b, "son": e,
                 "baslangic": muzik.get("baslangic", 0)}

    cikti = {
        "proje": proje, "fps": FPS, "sure": round(t * FPS) + 15, "cekimler": cekimler, "sesler": sesler,
        "altyazi": altyazi, "sfx": sfx, "muzik": muzik,
        "ortamlar": [{key: o[key] for key in ("dosya", "bas", "son", "ses")} for o in ortamlar],
        "zarflar": {s["dosya"]: s["zarf"] for s in satirlar.values()},
    }
    if k.get("son_kart"):
        sk = k["son_kart"]
        cikti["sonKart"] = {"baslik": sk["baslik"], "soru": sk["soru"], "bas": cekimler[-1]["bas"] + round(0.4 * FPS)}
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
