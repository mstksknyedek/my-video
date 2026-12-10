#!/usr/bin/env python3
"""Voice an episode of a "Hikâye modu" series.

  python3 scripts/hikaye_ses.py strategy/hikaye-modu/son-sefer/b01-ses.json son-sefer-b01

The owner's sound rule: never voice line by line (voice and emotion jump between lines). So every line of the
most frequent speaker (the narrator) is read in ONE request, with long pauses between lines, and then cut at
those pauses; the other speakers' few lines are voiced on their own.
- Characters with "motor": "gemini" in voice/sesler.json: the narrator and the second speaker go together in one
  Gemini multi-speaker take (needs Gemini API credit).
- Other characters: Google Cloud TTS Chirp 3 HD (paid Cloud account), narrator in one "markup" request with
  [pause long] between lines.
Lines marked "telefon" (or "telsiz") get a phone-speaker filter. Output: public/voice/<ad>/NN-<kim>.wav and
zamanlama.json (as scripts/tts.py).
"""
import base64, json, subprocess, sys, urllib.request
from collections import Counter
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import tts

ROOT = tts.ROOT
TARZ = ("Narrate clearly at a normal speaking volume, like a man telling a friend what happened one night: natural, "
        "sincere and unhurried, with real pauses between sentences. Not whispered, not husky, not theatrical. "
        "Clear standard Turkish pronunciation, no accent")


def chirp(markup, cfg, out_wav):
    body = {"input": {"markup": markup}, "voice": {"languageCode": "tr-TR", "name": cfg["ses"]},
            "audioConfig": {"audioEncoding": "LINEAR16", "sampleRateHertz": 24000}}
    req = urllib.request.Request(tts.URL, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        raw = base64.b64decode(json.load(r)["audioContent"])
    af = []
    if "perde" in cfg or "tempo" in cfg:
        af = ["-af", f"rubberband=pitch={cfg.get('perde', 1.0)}:tempo={cfg.get('tempo', 1.0)}:formant=preserved"]
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "pipe:", *af, str(out_wav)], input=raw, check=True)


def main():
    lines = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    ad = sys.argv[2]
    voices = json.loads((ROOT / "voice/sesler.json").read_text(encoding="utf-8"))
    out = ROOT / "public/voice" / ad
    out.mkdir(parents=True, exist_ok=True)
    sira = [k for k, _ in Counter(l["kim"] for l in lines).most_common()]
    anlatici = sira[0]
    gemini = voices[anlatici].get("motor") == "gemini"
    # Gemini: narrator + second speaker in one multi-speaker take. Chirp: every speaker with two or more lines
    # reads all of their lines in one take (owner's rule: no line-by-line voicing), cut at the pauses.
    if gemini:
        gruplar = [sira[:2]]
    else:
        gruplar = [[k] for k in sira if sum(l["kim"] == k for l in lines) > 1]
    parcalar, kaynak = {}, {}
    for g, grup in enumerate(gruplar):
        ana = [l for l in lines if l["kim"] in grup]
        dialog = out / f"diyalog{g}.wav"
        if gemini:
            tts.TARZ = TARZ
            tts.synth_dialog(ana, voices, dialog)
        else:
            chirp(" [pause long] ".join(l["metin"] for l in ana), voices[grup[0]], dialog)
        it = iter(tts.split_dialog(dialog, [l["metin"] for l in ana]))
        for k in grup:
            parcalar[k], kaynak[k] = it, dialog
    result = []
    for i, l in enumerate(lines, 1):
        raw = out / f"{i:02d}.raw.wav"
        c = voices[l["kim"]]
        if l["kim"] in parcalar:
            a, b = next(parcalar[l["kim"]])
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(kaynak[l["kim"]]), "-ss", f"{max(0, a - 0.03):.3f}",
                            "-to", f"{b + 0.05:.3f}", str(raw)], check=True)
        elif c.get("motor") == "gemini":
            tts.synth_gemini(l["metin"], c["ses"], c["kisi"], raw)
        else:
            chirp(l["metin"], c, raw)
        af = ("silenceremove=stop_periods=-1:stop_duration=0.45:stop_threshold=-40dB:stop_silence=0.45,"
              "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05:detection=peak,"
              "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08:detection=peak,areverse")
        if l.get("telsiz") or l.get("telefon"):
            af += ",highpass=f=400,lowpass=f=3200,acrusher=bits=10:mix=0.25,volume=1.4"
        f = out / f"{i:02d}-{l['kim']}.wav"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-af", af, str(f)], check=True)
        raw.unlink()
        d = tts.duration(f)
        result.append({"kare": l["kare"], "dosya": f"voice/{ad}/{f.name}", "kim": l["kim"], "metin": l["metin"],
                       "sure": round(d, 3), "kelimeler": tts.word_times(l["metin"], d)})
        print(f"{f.name}: {d:.2f}s  {l['metin']}")
    for d in set(kaynak.values()):
        d.unlink()
    (out / "zamanlama.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"total speech {sum(r['sure'] for r in result):.1f}s")


if __name__ == "__main__":
    main()
