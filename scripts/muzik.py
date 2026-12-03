#!/usr/bin/env python3
"""Make an original music cue with Google Lyria (Gemini API) and save it under sounds/generated/muzik/
and public/sfx/muzik/ (CLAUDE.md rule 4: music is only ever our own).

  python3 scripts/muzik.py gm-b02-lyria "a slow, tender solo piano ..."

The API key is added by the environment's network secret for generativelanguage.googleapis.com.
"""
import base64
import json
import shutil
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
URL = "https://generativelanguage.googleapis.com/v1beta/models/lyria-3-pro-preview:generateContent"


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    ad, istem = sys.argv[1], sys.argv[2]
    body = {"contents": [{"role": "user", "parts": [{"text": istem}]}]}
    req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=600) as r:
        d = json.load(r)
    for c in d.get("candidates", []):
        for part in c.get("content", {}).get("parts", []):
            blob = part.get("inlineData") or part.get("inline_data")
            if part.get("text"):
                print(part["text"][:600])
            if blob:
                hedef = ROOT / "sounds" / "generated" / "muzik" / f"{ad}.mp3"
                hedef.parent.mkdir(parents=True, exist_ok=True)
                hedef.write_bytes(base64.b64decode(blob["data"]))
                (ROOT / "public" / "sfx" / "muzik").mkdir(parents=True, exist_ok=True)
                shutil.copy(hedef, ROOT / "public" / "sfx" / "muzik" / f"{ad}.mp3")
                print(hedef)
                return
    sys.exit("no audio: " + json.dumps(d)[:800])


if __name__ == "__main__":
    main()
