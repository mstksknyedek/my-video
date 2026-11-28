#!/usr/bin/env python3
"""Expressive voiceover with Gemini TTS (Google AI Studio key), Turkish, with an acting direction per line.

Input: a JSON list of lines {"kim": "<character>", "metin": "<text>", "stil": "<how to perform it>"}; characters map to
voices in voice/sesler.json (the "gemini" field, else the Chirp name's last word, e.g. Laomedeia; "perde"/"tempo" make role
voices as in scripts/tts.py). Output in public/voice/<video>/: NN-<kim>.mp3 and zamanlama.json (same format as tts.py).

The API key is never stored here: the environment's network secret adds the x-goog-api-key header for
generativelanguage.googleapis.com (a new session picks it up).

  python3 scripts/gemini_tts.py strategy/senaryolar/08-standup-poset-satirlar.json 08-standup-poset
"""
import base64
import json
import re
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFTER = ROOT / "strategy" / "maliyet" / "gemini-kullanim.json"
MODEL = "gemini-2.5-flash-preview-tts"  # try "gemini-2.5-pro-preview-tts" if the delivery is not convincing
URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"


def tahmini_tl(d):
    f = d["fiyat_usd_milyon_token"][MODEL]
    usd = sum(k["giris_token"] * f["giris"] + k["ses_token"] * f["ses_cikis"] for k in d["kayitlar"]) / 1e6
    return usd * d["kur_tl_usd"]


def kayit_et(giris, ses):
    """Add this call to the spending ledger and warn: 50 % and 90 % of the TL limit (the run stops at 100 %)."""
    d = json.loads(DEFTER.read_text(encoding="utf-8"))
    d["kayitlar"].append({"tarih": time.strftime("%Y-%m-%d"), "model": MODEL, "giris_token": giris, "ses_token": ses, "not": ""})
    DEFTER.write_text(json.dumps(d, ensure_ascii=False, indent=2), encoding="utf-8")
    tl, limit = tahmini_tl(d), d["limit_tl"]
    print(f"  harcama tahmini: {tl:.2f} TL / {limit} TL (%{100 * tl / limit:.1f})", flush=True)
    if tl >= 0.9 * limit:
        print("  !!! UYARI: limitin %90'ına ulaşıldı, kanal sahibine HEMEN bildir.", flush=True)
    elif tl >= 0.5 * limit:
        print("  UYARI: limitin yarısı doldu, kanal sahibine bildir.", flush=True)


def limit_kontrol():
    d = json.loads(DEFTER.read_text(encoding="utf-8"))
    if tahmini_tl(d) >= d["limit_tl"]:
        sys.exit(f"STOP: spending estimate reached the {d['limit_tl']} TL limit. Ask the owner before any more calls.")


def synth(text, stil, voice):
    limit_kontrol()
    # Gemini TTS performs from natural language: the direction goes in front of the text.
    text = re.sub(r"\[pause long\]", "...", text)
    text = re.sub(r"\[pause[^\]]*\]", ",", text)
    prompt = f"{stil}\n\n{text}" if stil else text
    body = {"contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"responseModalities": ["AUDIO"],
                                 "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    req = urllib.request.Request(URL, data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json", "x-goog-api-key": "placeholder"})
    # the free tier allows only a few requests per minute: wait and retry on 429
    for deneme in range(8):
        try:
            r = json.load(urllib.request.urlopen(req, timeout=120))
            break
        except urllib.error.HTTPError as e:
            govde = e.read()[:300].decode("utf8", "ignore")
            if e.code == 429 and deneme < 7:
                print(f"  rate limit, waiting 30 s (try {deneme + 1}/8)", flush=True)
                time.sleep(30)
                continue
            sys.exit(f"Gemini TTS error {e.code}: {govde}")
    kullanim = r.get("usageMetadata", {})
    ses_token = sum(x.get("tokenCount", 0) for x in kullanim.get("candidatesTokensDetails", []) if x.get("modality") == "AUDIO")
    kayit_et(kullanim.get("promptTokenCount", 0), ses_token)
    return base64.b64decode(r["candidates"][0]["content"]["parts"][0]["inlineData"]["data"])  # 24 kHz mono PCM s16le


def duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                         capture_output=True, text=True, check=True)
    return float(out.stdout.strip())


def word_times(text, dur):
    words = re.sub(r"\[pause[^\]]*\]", " ", text).split()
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
    result = []
    for i, line in enumerate(lines, 1):
        kim, metin = line["kim"], line["metin"]
        cfg = voices[kim] if isinstance(voices[kim], dict) else {"ses": voices[kim]}
        voice = cfg.get("gemini") or cfg["ses"].split("-")[-1]
        pcm = out_dir / f"{i:02d}-{kim}.pcm"
        f = out_dir / f"{i:02d}-{kim}.mp3"
        pcm.write_bytes(synth(metin, line.get("stil", ""), voice))
        af = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05"
        if "perde" in cfg or "tempo" in cfg:
            af = f"rubberband=pitch={cfg.get('perde', 1.0)}:tempo={cfg.get('tempo', 1.0)}:formant=preserved,{af}"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", str(pcm),
                        "-af", af, str(f)], check=True)
        pcm.unlink()
        d = duration(f)
        result.append({"dosya": f"voice/{sys.argv[2]}/{f.name}", "kim": kim, "metin": metin, "sure": round(d, 3),
                       "kelimeler": word_times(metin, d)})
        print(f"{f.name}: {d:.2f}s  {metin}")
    (out_dir / "zamanlama.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
