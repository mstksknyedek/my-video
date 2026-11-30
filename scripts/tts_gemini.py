#!/usr/bin/env python3
"""Expressive Turkish voiceover with Gemini text-to-speech (takes acting directions per line).

Same input and output as scripts/tts.py, so SohbetSahnesi reads the result unchanged:
a JSON list of {"kim", "metin", optional "ton"}; writes public/voice/<folder>/NN-<kim>.mp3 + zamanlama.json.
"ton" is an acting direction in plain words ("alaycı ve hızlı", "sinirli, dişlerini sıkarak",
"fısıltıyla, telaşlı"); without one a neutral conversational tone is used.
Voices: voice/sesler.json, the Chirp name's last part is the Gemini voice (tr-TR-Chirp3-HD-Kore -> Kore).

The API key is never stored here: the environment's network secret adds the x-goog-api-key header to
requests for generativelanguage.googleapis.com. The model name can be changed with GEMINI_TTS_MODEL.

  python3 scripts/tts_gemini.py strategy/senaryolar/y02-enisteden-araba-satirlar.json y02-enisteden-araba
  python3 scripts/tts_gemini.py <json> <folder> 1,4,5     # only lines 1, 4 and 5 (to try a tone cheaply)
"""
import base64, json, os, subprocess, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODEL = os.environ.get("GEMINI_TTS_MODEL", "gemini-2.5-flash-preview-tts")
URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
HIZ_FILTRE = "atempo=1.12"  # a little faster than Gemini's natural pace; chat Shorts must not drag


def synth(text, ton, voice):
    yonerge = f"Bir Türk sohbetini canlandıran doğal bir konuşma aksanıyla, {ton or 'rahat, günlük, canlı'} bir tonla söyle: "
    body = {
        "contents": [{"parts": [{"text": yonerge + text}]}],
        "generationConfig": {
            "responseModalities": ["AUDIO"],
            "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}},
        },
    }
    req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=120) as r:
        data = json.load(r)
    part = data["candidates"][0]["content"]["parts"][0]["inlineData"]
    return base64.b64decode(part["data"])  # raw 16-bit mono PCM, 24 kHz


def duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                         capture_output=True, text=True, check=True)
    return float(out.stdout.strip())


def word_times(text, dur):
    words = text.split()
    w = [len(x.strip(".,!?…:;\"'")) + 1 for x in words]
    total, t, out = sum(w), 0.0, []
    for x, k in zip(words, w):
        d = dur * k / total
        out.append({"kelime": x, "baslangic": round(t, 3), "bitis": round(t + d, 3)})
        t += d
    return out


def main():
    if len(sys.argv) not in (3, 4):
        sys.exit(__doc__)
    lines = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    only = {int(x) for x in sys.argv[3].split(",")} if len(sys.argv) == 4 else None
    voices = json.loads((ROOT / "voice" / "sesler.json").read_text(encoding="utf-8"))
    out_dir = ROOT / "public" / "voice" / sys.argv[2]
    out_dir.mkdir(parents=True, exist_ok=True)
    zfile = out_dir / "zamanlama.json"
    old = {r["dosya"]: r for r in json.loads(zfile.read_text())} if only and zfile.exists() else {}
    result = []
    for i, line in enumerate(lines, 1):
        kim, metin = line["kim"], line["metin"]
        f = out_dir / f"{i:02d}-{kim}.mp3"
        rel = f"voice/{sys.argv[2]}/{f.name}"
        if only and i not in only and rel in old:
            result.append(old[rel])
            continue
        cfg = voices[kim] if isinstance(voices[kim], dict) else {"ses": voices[kim]}
        voice = cfg["ses"].split("-")[-1]
        pcm = out_dir / f"{i:02d}.pcm"
        pcm.write_bytes(synth(metin, line.get("ton"), voice))
        af = ("silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04,"
              "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.06,areverse," + HIZ_FILTRE)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", str(pcm),
                        "-af", af, "-b:a", "128k", str(f)], check=True)
        pcm.unlink()
        d = duration(f)
        result.append({"dosya": rel, "kim": kim, "metin": metin, "ton": line.get("ton"), "sure": round(d, 3),
                       "kelimeler": word_times(metin, d)})
        print(f"{f.name}: {d:.2f}s [{line.get('ton', '-')}] {metin}")
    zfile.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{len(result)} lines, total speech {sum(r['sure'] for r in result):.1f}s")


if __name__ == "__main__":
    main()
