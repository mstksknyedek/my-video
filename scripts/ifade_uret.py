#!/usr/bin/env python3
"""Draw the corner reaction faces of the phone owner (KURAL-KITABI 5.5: at most 5 fixed expressions).

  python3 scripts/ifade_uret.py            # draw the missing ones
  python3 scripts/ifade_uret.py saskin     # (re)draw these

The neutral face is drawn first in the house avatar style; every other expression is drawn from it, so the
character stays the same person. Output: public/brand/ifade/<ifade>.png, 512x512.
"""
import base64, json, subprocess, sys, time, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODEL = "gemini-3.1-flash-image"
KISI = ("a 27-year-old Turkish woman, shoulder-length dark brown hair, small hoop earrings, mustard-yellow sweater, "
        "holding a smartphone in one hand and looking at its screen")
IFADELER = {
    "normal": "calm, neutral, slightly curious look",
    "saskin": "shocked: eyebrows raised high, eyes wide open, mouth a small 'o'",
    "bikkin": "fed up: half-closed eyes rolled up, flat mouth, cheek resting on her free hand",
    "panik": "panicking: wide eyes, both hands on her cheeks, mouth open in a silent scream",
    "sinsi": "sly: one eyebrow raised, side-eye, small sneaky grin",
}
URL = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"


def iste(ref_png, metin):
    ref = base64.b64encode(ref_png.read_bytes()).decode()
    body = {"contents": [{"parts": [{"inline_data": {"mime_type": "image/png", "data": ref}}, {"text": metin}]}],
            "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": "1:1"}}}
    for wait in (0, 20, 60, 120):
        time.sleep(wait)
        try:
            req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
            r = json.load(urllib.request.urlopen(req, timeout=240))
            return next(p for p in r["candidates"][0]["content"]["parts"] if "inlineData" in p)["inlineData"]["data"]
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
            print("  quota hit, waiting...")
        except (KeyError, StopIteration):
            print("  no image in the answer, retrying...")
    sys.exit("could not draw")


def ciz(ifade):
    out = ROOT / f"public/brand/ifade/{ifade}.png"
    out.parent.mkdir(parents=True, exist_ok=True)
    if ifade == "normal":
        data = iste(ROOT / "public/brand/avatar-evli-cift.png",
                    "Using the attached image only as a STYLE reference (same warm-toned hand-drawn cartoon illustration "
                    f"style, soft shading, clean dark outlines), create a square portrait of {KISI}, with a "
                    f"{IFADELER['normal']}. Head and shoulders centered, big readable facial expression, plain cream "
                    "background, no text, no border, no circle crop. Fictional character, must not resemble any real person.")
    else:
        data = iste(ROOT / "public/brand/ifade/normal.png",
                    "Redraw exactly this same character (same face, hair, earrings, sweater, phone, same art style, same "
                    f"framing and cream background) with a different, strongly exaggerated cartoon expression: {IFADELER[ifade]}. "
                    "No text, no border.")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "pipe:", "-vf", "scale=512:512:flags=lanczos", str(out)],
                   input=base64.b64decode(data), check=True)
    print(out.relative_to(ROOT))


def main():
    ids = sys.argv[1:] or [i for i in IFADELER if not (ROOT / f"public/brand/ifade/{i}.png").exists()]
    for i in sorted(ids, key=lambda i: i != "normal"):
        ciz(i)


if __name__ == "__main__":
    main()
