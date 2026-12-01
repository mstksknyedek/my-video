#!/usr/bin/env python3
"""Generate a video's voiceover with Google Cloud Text-to-Speech (Chirp 3 HD, Turkish).

A character with "motor": "gemini" in voice/sesler.json is voiced by Gemini TTS instead, described by
its "kisi" ("a polite 20-year-old young man"); key on generativelanguage.googleapis.com. A chat between
two Gemini characters is voiced in ONE multi-speaker request (they react to each other) and cut into
lines at the pauses; other stories go line by line. Per-line "ton" notes are not used (too theatrical).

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
import re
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
# When a model's daily quota runs out the next one takes over (a whole dialogue always comes from one model).
GEMINI_MODELLER = os.environ.get(
    "GEMINI_TTS_MODEL", "gemini-3.1-flash-tts-preview,gemini-2.5-pro-preview-tts,gemini-2.5-flash-preview-tts"
).split(",")
KOTA_BITTI = 3  # exit code when every model's daily quota is used up (the batch script stops on it)


# How every Gemini voice is directed. The owner found "cheeky", "sly" and per-line acting notes too
# flippant (laubali) and an "Istanbul Turkish" note gave an accent: keep it plain, sincere, clear.
TARZ = ("Sound sincere, warm and natural, like real people talking on the phone: understated, not exaggerated, "
        "not over-acted, not cheeky or theatrical. The humour comes from the words, so deliver them plainly. "
        "Clear standard Turkish pronunciation as native Turkish speakers, no accent, normal brisk pace")


def gemini_audio(body, out_wav):
    """POST a Gemini TTS request and write the answer as a WAV. Waits on the per-minute quota."""
    for wait in (0, 20, 40, 60, 90):  # per-minute quota or an empty answer: wait and retry
        time.sleep(wait)
        req = urllib.request.Request(GEMINI_URL.format(GEMINI_MODELLER[0]), data=json.dumps(body).encode(),
                                     headers={"Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                data = json.load(r)["candidates"][0]["content"]["parts"][0]["inlineData"]
            break
        except urllib.error.HTTPError as e:
            if e.code >= 500:  # the service had a hiccup
                print(f"  server error {e.code}, retrying...")
                continue
            if e.code != 429:
                raise
            if "per_day" in e.read().decode(errors="replace"):
                print(f"  {GEMINI_MODELLER.pop(0)}: daily quota used up")
                if not GEMINI_MODELLER:
                    print("every Gemini TTS model's daily quota is used up; try again tomorrow")
                    sys.exit(KOTA_BITTI)
                return gemini_audio(body, out_wav)
            print("  quota hit, waiting...")
        except KeyError:  # an empty answer now and then (no audio part); just ask again
            print("  empty answer, retrying...")
        except (urllib.error.URLError, ConnectionError, TimeoutError) as e:  # dropped connection
            print(f"  connection problem ({e}), retrying...")
    else:
        sys.exit("Gemini TTS quota kept refusing")
    raw = base64.b64decode(data["data"])
    args = [] if raw.startswith(b"RIFF") else ["-f", "s16le", "-ar", "24000", "-ac", "1"]  # raw PCM, 24 kHz mono
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *args, "-i", "pipe:", str(out_wav)], input=raw, check=True)


def konusmaci(kim):
    """Speaker label for a multi-speaker prompt: sohbet-genc-kiz -> GencKiz."""
    return "".join(w.capitalize() for w in kim.removeprefix("sohbet-").split("-"))


def synth_dialog(lines, voices, out_wav):
    """The whole two-person chat in ONE request, so the voices answer each other instead of each line
    being read in a vacuum (and a video costs one request of the daily quota, not one per line)."""
    kimler = list(dict.fromkeys(l["kim"] for l in lines))
    kisiler = " ".join(f"{konusmaci(k)} is {voices[k]['kisi']}." for k in kimler)
    prompt = (f"Read this everyday Turkish conversation aloud as two ordinary native Turkish speakers. {kisiler} "
              f"{TARZ}, short gaps between turns.\n\n" +
              "\n".join(f"{konusmaci(l['kim'])}: {l['metin']}" for l in lines))
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"multiSpeakerVoiceConfig": {
                "speakerVoiceConfigs": [{"speaker": konusmaci(k), "voiceConfig": {
                    "prebuiltVoiceConfig": {"voiceName": voices[k]["ses"]}}} for k in kimler]}}}}
    gemini_audio(body, out_wav)


def split_dialog(wav, texts):
    """Cut a dialogue recording into one piece per line: of all the pauses, pick len(texts)-1 so that
    every piece is as long as its text predicts, preferring longer pauses. Returns (start, end) pairs."""
    total = duration(wav)
    err = subprocess.run(["ffmpeg", "-i", str(wav), "-af", "silencedetect=n=-40dB:d=0.1", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    g = [(a, b) for a, b in zip(map(float, re.findall(r"silence_start: ([0-9.]+)", err)),
                                map(float, re.findall(r"silence_end: ([0-9.]+)", err))) if a > 0.05 and b < total - 0.05]
    n, m = len(texts), len(g)
    if m < n - 1:
        sys.exit(f"dialogue has {m} pauses for {n} lines; cannot split it")
    w = [len(t) + 4 for t in texts]
    speech = total - sum(b - a for a, b in g)
    exp = [speech * x / sum(w) for x in w]
    mid = [(a + b) / 2 for a, b in g]
    seg = lambda p0, p1, i: (p1 - p0 - exp[i]) ** 2 / max(exp[i], 0.5)
    inf = float("inf")
    dp = [[inf] * m for _ in range(n)]
    back = [[0] * m for _ in range(n)]
    for j in range(m):
        dp[1][j] = seg(0, mid[j], 0) - 0.5 * (g[j][1] - g[j][0])
    for k in range(2, n):
        for j in range(m):
            for q in range(j):
                c = dp[k - 1][q] + seg(mid[q], mid[j], k - 1) - 0.5 * (g[j][1] - g[j][0])
                if c < dp[k][j]:
                    dp[k][j], back[k][j] = c, q
    j = min(range(m), key=lambda j: dp[n - 1][j] + seg(mid[j], total, n - 1)) if n > 1 else None
    chosen = []
    for k in range(n - 1, 0, -1):
        chosen.append(g[j])
        j = back[k][j]
    chosen.reverse()
    starts = [0.0] + [b for a, b in chosen]
    ends = [a for a, b in chosen] + [total]
    return list(zip(starts, ends))


def synth_gemini(text, voice, kisi, out_wav):
    """One line on its own (stories with more than two speakers). Retries when the model reads the
    direction aloud (the output is then far longer than the line needs)."""
    # Keep the direction short and in English: long or Turkish directions get read aloud.
    prompt = f"Say this as {kisi}. {TARZ}: {text}"
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    for _ in range(4):
        gemini_audio(body, out_wav)
        if duration(out_wav) <= len(text) / 8 + 2.5:
            return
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
    for line in lines:
        if line["kim"] not in voices:
            sys.exit(f"no voice for '{line['kim']}' in voice/sesler.json")
    cfgs = [voices[l["kim"]] if isinstance(voices[l["kim"]], dict) else {"ses": voices[l["kim"]]} for l in lines]
    parcalar = None
    if all(c.get("motor") == "gemini" for c in cfgs) and len({l["kim"] for l in lines}) == 2:
        dialog = out_dir / "diyalog.wav"
        synth_dialog(lines, voices, dialog)
        parcalar = split_dialog(dialog, [l["metin"] for l in lines])
    for i, line in enumerate(lines, 1):
        kim, metin = line["kim"], line["metin"]
        cfg = cfgs[i - 1]
        f = out_dir / f"{i:02d}-{kim}.mp3"
        raw = out_dir / f"{i:02d}-{kim}.raw.mp3"
        if parcalar:
            raw = raw.with_suffix(".wav")
            a, b = parcalar[i - 1]
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(dialog), "-ss", f"{max(0, a - 0.03):.3f}",
                            "-to", f"{b + 0.05:.3f}", str(raw)], check=True)
        elif cfg.get("motor") == "gemini":
            raw = raw.with_suffix(".wav")
            synth_gemini(metin, cfg["ses"], cfg["kisi"], raw)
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
    if parcalar:
        dialog.unlink()
    (out_dir / "zamanlama.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{len(result)} lines, {chars} characters, total speech {sum(r['sure'] for r in result):.1f}s")


if __name__ == "__main__":
    main()
