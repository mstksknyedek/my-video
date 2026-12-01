#!/usr/bin/env python3
"""Generate or edit an image with Gemini (Nano Banana Pro), using reference images for consistency.

  python3 scripts/gorsel.py -o out.png -r ref1.png -r ref2.png --oran 9:16 "prompt..."
  python3 scripts/gorsel.py -o out.png -r ref.png --prompt-dosya istem.txt

Reference images go in the order given, before the prompt, so the prompt can name them
("image 1 is Serkan's character sheet, image 2 is the room"). --oran sets the aspect ratio
(9:16, 1:1, 16:9, ...). --model picks another image model (default gemini-3-pro-image).

The API key is never stored here: the environment's network secret adds it to requests
for generativelanguage.googleapis.com.
"""
import argparse
import base64
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

URL = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
MIME = {".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp"}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("prompt", nargs="?", default="")
    ap.add_argument("-o", "--cikti", required=True)
    ap.add_argument("-r", "--referans", action="append", default=[])
    ap.add_argument("--prompt-dosya")
    ap.add_argument("--oran", default="9:16")
    ap.add_argument("--boyut", default="2K", help="1K, 2K or 4K")
    ap.add_argument("--model", default="gemini-3-pro-image")
    a = ap.parse_args()
    prompt = Path(a.prompt_dosya).read_text(encoding="utf-8") if a.prompt_dosya else a.prompt
    if not prompt:
        sys.exit("no prompt")

    parts = []
    for r in a.referans:
        p = Path(r)
        parts.append({"inline_data": {"mime_type": MIME[p.suffix.lower()],
                                      "data": base64.b64encode(p.read_bytes()).decode()}})
    parts.append({"text": prompt})
    body = {
        "contents": [{"role": "user", "parts": parts}],
        "generationConfig": {"responseModalities": ["IMAGE"],
                             "imageConfig": {"aspectRatio": a.oran, "imageSize": a.boyut}},
    }
    req = urllib.request.Request(URL.format(model=a.model), data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json"})
    for deneme in range(3):
        try:
            with urllib.request.urlopen(req, timeout=300) as r:
                d = json.load(r)
            break
        except urllib.error.HTTPError as e:
            msg = e.read().decode()[:500]
            if e.code in (429, 500, 503) and deneme < 2:
                time.sleep(20 * (deneme + 1))
                continue
            sys.exit(f"HTTP {e.code}: {msg}")
    for c in d.get("candidates", []):
        for part in c.get("content", {}).get("parts", []):
            blob = part.get("inline_data") or part.get("inlineData")
            if blob:
                out = Path(a.cikti)
                out.parent.mkdir(parents=True, exist_ok=True)
                out.write_bytes(base64.b64decode(blob["data"]))
                print(out)
                return
    sys.exit("no image in response: " + json.dumps(d)[:800])


if __name__ == "__main__":
    main()
