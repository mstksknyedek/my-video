#!/usr/bin/env python3
"""Draw "Yazıyor..." chat avatars with Gemini in the house style (strategy/yaziyor-avatarlar.md).

  python3 scripts/avatar_uret.py            # draw every avatar in AVATARLAR that is missing
  python3 scripts/avatar_uret.py anne baba  # (re)draw these

public/brand/avatar-evli-cift.png is sent as the style reference; output is public/brand/avatar/<ad>.png,
512x512. The API key is added by the environment's network secret for generativelanguage.googleapis.com.
"""
import base64, json, subprocess, sys, time, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODEL = "gemini-3.1-flash-image"
AVATARLAR = {
    "anne": "a Turkish mother in her 50s, short curly hair, reading glasses on the tip of her nose, holding a rolling pin, an 'I told you so' look",
    "baba": "a 55-year-old Turkish father, greying moustache, sweater, holding a newspaper and a tulip tea glass, serious but lovable",
    "ogretmen": "a 40-year-old Turkish female teacher, hair in a bun, glasses, cardigan, holding a red pen and a notebook, kind but strict",
    "dede": "a 75-year-old Turkish grandfather, white moustache, flat cap, holding prayer beads, warm smile",
    "babaanne": "a 72-year-old Turkish grandmother, white headscarf loosely tied, rosy cheeks, holding a plate of cookies, sweet smile",
    "kayinvalide": "a 60-year-old elegant Turkish woman, neat bun, pearl necklace, one eyebrow raised, holding prayer beads",
    "patron": "a 45-year-old Turkish man in a suit with a loosened tie, wristwatch, holding a phone, tense smile",
    "kardes": "a 15-year-old Turkish boy, hoodie, headphones around his neck, mischievous grin",
    "sevgili-kiz": "a 25-year-old Turkish woman, long wavy hair, arms crossed, suspicious look",
    "sevgili-erkek": "a 27-year-old Turkish man, short beard, shy smile, holding a flower",
    "komsu": "a 65-year-old Turkish neighbour lady with hair curlers, looking out of a window with curiosity",
    "ev-sahibi": "a 62-year-old Turkish landlord, bald with grey side hair, thick eyebrows, holding a bunch of keys, stern look",
    "kanka": "a 22-year-old Turkish young man, messy hair, t-shirt, big friendly grin, giving a thumbs up",
    "arkadas-kiz": "a 22-year-old Turkish young woman, ponytail, denim jacket, holding a coffee cup, cheerful",
    "kuzen": "a 25-year-old Turkish young man, cap worn backwards, sunglasses on his head, confident smile",
    "abla": "a 32-year-old Turkish woman, shoulder-length hair, blouse, hands on hips, big-sister look",
    "teyze": "a cheerful Turkish aunt in her 50s, colourful headscarf, holding a tray of pastries",
}
STYLE = ("Using the attached image only as a STYLE reference (same warm-toned hand-drawn cartoon illustration style, "
         "soft shading, clean dark outlines), create a new square avatar portrait of {}. Head and shoulders centered, "
         "plain cream background, no text, no border, no circle crop. Fictional character, must not resemble any real person.")


def draw(ad, tarif):
    ref = base64.b64encode((ROOT / "public/brand/avatar-evli-cift.png").read_bytes()).decode()
    body = {"contents": [{"parts": [{"inline_data": {"mime_type": "image/png", "data": ref}},
                                    {"text": STYLE.format(tarif)}]}],
            "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": "1:1"}}}
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
    for wait in (0, 20, 60, 120):
        time.sleep(wait)
        try:
            req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
            r = json.load(urllib.request.urlopen(req, timeout=240))
            part = next(p for p in r["candidates"][0]["content"]["parts"] if "inlineData" in p)
            break
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
            print("  quota hit, waiting...")
        except (KeyError, StopIteration):
            print("  no image in the answer, retrying...")
    else:
        sys.exit(f"could not draw {ad}")
    out = ROOT / f"public/brand/avatar/{ad}.png"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", "pipe:", "-vf", "scale=512:512:flags=lanczos", str(out)],
                   input=base64.b64decode(part["inlineData"]["data"]), check=True)
    print(f"{out.relative_to(ROOT)}")


def main():
    ids = sys.argv[1:] or [a for a in AVATARLAR if not (ROOT / f"public/brand/avatar/{a}.png").exists()]
    for ad in ids:
        draw(ad, AVATARLAR[ad])


if __name__ == "__main__":
    main()
