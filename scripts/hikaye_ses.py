#!/usr/bin/env python3
"""Voice an episode of a "Hikâye modu" series with Gemini TTS.

  python3 scripts/hikaye_ses.py strategy/hikaye-modu/son-sefer/b01-ses.json son-sefer-b01

The owner's sound rule: never voice line by line. Gemini takes at most two speakers per request, so the
narrator and the other main speaker of the episode are voiced together in ONE take (the whole episode),
then cut at the pauses; a third speaker's few words are voiced on their own. Lines marked "telsiz" get a
phone-speaker filter. Output: public/voice/<ad>/NN-<kim>.wav and zamanlama.json (as scripts/tts.py).
"""
import json, subprocess, sys
from collections import Counter
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import tts

ROOT = tts.ROOT
TARZ = ("Narrate like a quiet, tense night-time radio drama: low, intimate, unhurried, with real pauses between "
        "sentences. Sincere and understated, never theatrical. Clear standard Turkish pronunciation, no accent")


def main():
    lines = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    ad = sys.argv[2]
    voices = json.loads((ROOT / "voice/sesler.json").read_text(encoding="utf-8"))
    out = ROOT / "public/voice" / ad
    out.mkdir(parents=True, exist_ok=True)
    ikili = [k for k, _ in Counter(l["kim"] for l in lines).most_common(2)]
    ana = [l for l in lines if l["kim"] in ikili]
    tts.TARZ = TARZ
    dialog = out / "diyalog.wav"
    if not dialog.exists():
        tts.synth_dialog(ana, voices, dialog)
    parcalar = iter(tts.split_dialog(dialog, [l["metin"] for l in ana]))
    result = []
    for i, l in enumerate(lines, 1):
        raw = out / f"{i:02d}.raw.wav"
        if l["kim"] in ikili:
            a, b = next(parcalar)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(dialog), "-ss", f"{max(0, a - 0.03):.3f}",
                            "-to", f"{b + 0.05:.3f}", str(raw)], check=True)
        else:
            c = voices[l["kim"]]
            tts.synth_gemini(l["metin"], c["ses"], c["kisi"], raw)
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
    (out / "zamanlama.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"total speech {sum(r['sure'] for r in result):.1f}s")


if __name__ == "__main__":
    main()
