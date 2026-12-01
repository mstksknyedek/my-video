#!/usr/bin/env python3
"""Generate a video's voiceover with Google Cloud Text-to-Speech (Chirp 3 HD, Turkish).

A character with "motor": "gemini" in voice/sesler.json is voiced by Gemini TTS instead,
directed by its "tarif" (short English style note, e.g. "quickly and casually, like a sly
45-year-old Turkish uncle") plus an optional per-line "ton" (English); key on generativelanguage.googleapis.com.

Input: a JSON list of lines, each {"kim": "<character>", "metin": "<text>"}; characters are
mapped to voices in voice/sesler.json (a voice name, or {ses, perde, tempo}). Output, in public/voice/<video>/:
  - NN-<character>.mp3 for every line
  - zamanlama.json: each line's file, duration and per-word timings
Leading silence is trimmed from every file. Video 1 (01-aile-grubu) was made before this
and trims its untrimmed files in the composition instead; do not regenerate its audio.
Word timings are estimated by spreading the measured line duration over the words in
proportion to their length (Chirp 3 HD returns no timestamps). Good enough for word-highlight
captions; replace with forced alignment if it ever drifts noticeably.

The API key is never stored here: the environment's network secret adds the X-Goog-Api-Key
header to requests for texttospeech.googleapis.com.

  python3 scripts/tts.py strategy/senaryolar/03-satirlar.json 01-aile-grubu
"""
import base64
import json
import subprocess
import os
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
URL = "https://texttospeech.googleapis.com/v1/text:synthesize"
GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/{}:generateContent"
# Tier 1 allows only 50 requests a day per TTS model, so the model can be switched per run:
#   GEMINI_TTS_MODEL=gemini-2.5-pro-preview-tts python3 scripts/tts.py ...
# 3.1-flash and 2.5-pro speak clear Turkish; gemini-3.8-flash-tts reads the direction aloud, do not use it.
GEMINI_MODEL = os.environ.get("GEMINI_TTS_MODEL", "gemini-3.1-flash-tts-preview")


def synth_gemini(text, voice, tarif, ton, out_wav):
    """Gemini TTS: a character directed by a style note. Retries when the model reads the note aloud
    (the output is then far longer than the line needs)."""
    # Keep the direction short and in English: long or Turkish directions get read aloud.
    prompt = f"Say {tarif}" + (f", {ton}" if ton else "") + f": {text}"
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    limit = len(text) / 8 + 1.5
    for _ in range(4):
        req = urllib.request.Request(GEMINI_URL.format(GEMINI_MODEL), data=json.dumps(body).encode(),
                                     headers={"Content-Type": "application/json"})
        for wait in (0, 20, 40, 60, 90):  # per-minute quota or an empty answer: wait and retry
            time.sleep(wait)
            try:
                with urllib.request.urlopen(req, timeout=120) as r:
                    data = json.load(r)["candidates"][0]["content"]["parts"][0]["inlineData"]
                break
            except urllib.error.HTTPError as e:
                if e.code != 429:
                    raise
                if "per_day" in e.read().decode(errors="replace"):
                    sys.exit(f"{GEMINI_MODEL}: daily quota used up. Try again tomorrow or run with another model, "
                             "e.g. GEMINI_TTS_MODEL=gemini-2.5-flash-preview-tts")
                print("  quota hit, waiting...")
            except KeyError:  # an empty answer now and then (no audio part); just ask again
                print("  empty answer, retrying...")
        else:
            sys.exit("Gemini TTS quota kept refusing")
        raw = base64.b64decode(data["data"])
        if not raw.startswith(b"RIFF"):  # raw 16-bit PCM, 24 kHz mono
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1",
                            "-i", "pipe:", str(out_wav)], input=raw, check=True)
        else:
            out_wav.write_bytes(raw)
        trimmed = out_wav.with_suffix(".t.wav")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(out_wav), "-af",
                        "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                        "silenceremove=start_periods=1:start_threshold=-45dB,areverse", str(trimmed)], check=True)
        if duration(trimmed) <= limit:
            trimmed.replace(out_wav)
            return
        trimmed.unlink()
        print(f"  too long ({duration(out_wav):.1f}s), retrying: {text}")
    sys.exit(f"Gemini kept reading the direction aloud for: {text}")


def synth(text, voice, rate):
    body = {
        "input": {"text": text},
        "voice": {"languageCode": "tr-TR", "name": voice},
        "audioConfig": {"audioEncoding": "MP3", "speakingRate": rate},
    }
    req = urllib.request.Request(URL, data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=60) as r:
        return base64.b64decode(json.load(r)["audioContent"])


def duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "csv=p=0", str(path)], capture_output=True, text=True, check=True)
    return float(out.stdout.strip())


def word_times(text, dur):
    words = text.split()
    weights = [len(w.strip(".,!?…:;\"'")) + 1 for w in words]
    total, t, out = sum(weights), 0.0, []
    for w, k in zip(words, weights):
        d = dur * k / total
        out.append({"kelime": w, "baslangic": round(t, 3), "bitis": round(t + d, 3)})
        t += d
    return out


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    lines = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
    voices = json.loads((ROOT / "voice" / "sesler.json").read_text(encoding="utf-8"))
    out_dir = ROOT / "public" / "voice" / sys.argv[2]
    out_dir.mkdir(parents=True, exist_ok=True)
    result, chars = [], 0
    for i, line in enumerate(lines, 1):
        kim, metin = line["kim"], line["metin"]
        if kim not in voices:
            sys.exit(f"no voice for '{kim}' in voice/sesler.json")
        cfg = voices[kim] if isinstance(voices[kim], dict) else {"ses": voices[kim]}
        f = out_dir / f"{i:02d}-{kim}.mp3"
        raw = out_dir / f"{i:02d}-{kim}.raw.mp3"
        if cfg.get("motor") == "gemini":
            raw = raw.with_suffix(".wav")
            synth_gemini(metin, cfg["ses"], cfg.get("tarif", ""), line.get("ton"), raw)
        else:
            raw.write_bytes(synth(metin, cfg["ses"], line.get("hiz", cfg.get("hiz", 1.0))))
        # Chirp 3 HD files start with 0.1-0.7 s of silence; cut it (keep 50 ms) so word times line up.
        # A character may also set "perde" (pitch factor) and "tempo" to age or deepen the voice.
        af = ("silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,"
              "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08,areverse")
        if cfg.get("motor") == "gemini":
            # Gemini pauses mid-line ("Olur. ... Bir şartla."); cap every inner pause at 0.15 s.
            af = "silenceremove=stop_periods=-1:stop_duration=0.15:stop_threshold=-40dB:stop_silence=0.15," + af
        if "perde" in cfg or "tempo" in cfg:
            af = (f"rubberband=pitch={cfg.get('perde', 1.0)}:tempo={cfg.get('tempo', 1.0)}"
                  f":formant=preserved,{af}")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-af", af, str(f)], check=True)
        raw.unlink()
        chars += len(metin)
        d = duration(f)
        result.append({"dosya": f"voice/{sys.argv[2]}/{f.name}", "kim": kim, "metin": metin, "ton": line.get("ton"),
                       "sure": round(d, 3), "kelimeler": word_times(metin, d)})
        print(f"{f.name}: {d:.2f}s  {metin}")
    (out_dir / "zamanlama.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{len(result)} lines, {chars} characters, total speech {sum(r['sure'] for r in result):.1f}s")


if __name__ == "__main__":
    main()
