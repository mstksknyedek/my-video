#!/usr/bin/env python3
"""Draw the reference sheets of a "Hikâye modu" series with Gemini (Nano Banana).

  python3 scripts/hikaye_gorsel.py                 # draw every missing sheet of Son Sefer
  python3 scripts/hikaye_gorsel.py nevzat dolmus-ic  # (re)draw these

Sheets are drawn in order: each one may name earlier sheets as references ("ref"), so the first sheet
(the character) fixes the style and the face, and the sets and other characters follow it.
Output: public/hikaye/son-sefer/referans/<ad>.png. These same files are what the owner attaches in the
Gemini app when drawing an episode's frames (strategy/hikaye-modu/son-sefer/KARAKTER-VE-MEKAN.md).
The API key is added by the environment's network secret for generativelanguage.googleapis.com.
"""
import base64, json, sys, time, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/hikaye/son-sefer/referans"
MODEL = "gemini-3.1-flash-image"

STIL = ("Style: modern graphic-novel / comic-book illustration, bold confident black ink outlines, flat colour with "
        "cel shading, subtle halftone dot texture in the shadows, cinematic film-noir lighting. Limited night palette: "
        "deep night blue (#0E1A2B), sodium-orange street-light glow (#F28C28), taxi-yellow (#F2C200) for the minibus, "
        "one red accent (#D7263D) reserved for story clues. Rainy Istanbul night mood. No text, no letters, no logos, "
        "no watermark, no speech bubbles. Fictional people, must not resemble any real person.")

SAYFALAR = {
    "nevzat": dict(oran="16:9", ref=[], tarif=(
        "Character reference sheet of NEVZAT, a 52-year-old Turkish night-shift minibus (dolmus) driver. Tired but "
        "kind face, deep-set dark brown eyes with heavy bags, thick black moustache with a few grey hairs, stubble, "
        "short greying hair under a grey flat cap, slightly broad nose, a small scar through his left eyebrow. "
        "Wears a burgundy knitted vest over a faded light-blue shirt with rolled sleeves, an old steel wristwatch on "
        "his left wrist. Show on one sheet, on a plain dark-blue background: front view full body, three-quarter "
        "view, side profile, back view; plus a row of 4 head close-ups with expressions: neutral-tired, suspicious "
        "(one eyebrow raised), startled, quiet determination. Same character in every view.")),
    "dolmus-ic": dict(oran="9:16", ref=["nevzat"], tarif=(
        "Set reference: the interior of Nevzat's old yellow Turkish dolmus minibus at 2 a.m., seen from the back "
        "seats looking forward to the driver. Worn dark-red vinyl seats, a coin tray and paper notes clipped by the "
        "driver, a small blue evil-eye bead (nazar boncugu) hanging from the rear-view mirror, rain streaks on the "
        "windscreen, orange street lights smearing outside. Nevzat (the character in the attached sheet) is at the "
        "wheel, seen from behind, his eyes visible in the rear-view mirror. Empty passenger seats.")),
    "dikiz-aynasi": dict(oran="9:16", ref=["nevzat", "dolmus-ic"], tarif=(
        "Signature shot: extreme close-up of the minibus rear-view mirror with the blue evil-eye bead swinging. In "
        "the mirror, only Nevzat's eyes and eyebrows (the character in the attached sheet, with the scar through his "
        "left eyebrow), lit by a passing orange street light, looking back at the empty rear seats. Dark, tense.")),
    "dolmus-dis": dict(oran="9:16", ref=["dolmus-ic"], tarif=(
        "Set reference: exterior of the same old yellow dolmus minibus (the one in the attached image) driving alone "
        "along a wet coastal road at night in the rain, sea on one side, a row of sodium street lights, reflections "
        "on the asphalt, headlights cutting through the drizzle. The route sign on the roof is blank. Low angle.")),
    "son-durak": dict(oran="9:16", ref=["dolmus-dis"], tarif=(
        "Set reference: the last stop of the line, a lonely seaside minibus stop at 2 a.m.: a small rusty shelter, "
        "one flickering street lamp, a wet bench, a closed simit kiosk with its shutter down, the dark sea and the "
        "lights of a distant ferry behind. Nobody there. The yellow minibus waits at the kerb with its door open.")),
    "gri-paltolu": dict(oran="16:9", ref=["nevzat"], tarif=(
        "Character reference sheet of the GREY-COATED PASSENGER, the series' mystery man: tall, thin, about 60, "
        "long charcoal-grey wool overcoat with the collar up, black leather gloves, a wet black umbrella, clean-shaven, "
        "pale, sharp cheekbones, his eyes always hidden in the shadow of a grey fedora. He carries a battered "
        "brown leather briefcase with a small blank red tag on the handle (the story clue; the tag has no writing on it). Plain dark-blue background: "
        "front, three-quarter, side and back views, plus 3 close-ups: the shadowed face, the gloved hand on the "
        "briefcase, the briefcase alone on a minibus seat. Same art style as the attached sheet.")),
    "canta": dict(oran="1:1", ref=["gri-paltolu", "dolmus-ic"], tarif=(
        "Prop reference: the battered brown leather briefcase with the small red tag (from the attached sheet), left "
        "alone on the worn dark-red back seat of the minibus, its brass lock closed, the faint glow of a phone screen "
        "leaking through the seam. Close-up, tense.")),
    "remzi": dict(oran="16:9", ref=["nevzat"], tarif=(
        "Character reference sheet of REMZI, the 63-year-old dispatcher (durak sefi) of the minibus line: round "
        "jovial face, big warm smile, thick black-rimmed glasses, bald on top with neat white hair at the sides, "
        "white moustache, a heavy belly, a worn brown leather jacket over a checked shirt, a black walkie-talkie "
        "in one hand and a large ring of keys on his belt. Friendly, fatherly, but his eyes do not quite smile. "
        "Plain dark-blue background: front, three-quarter, side and back views, plus 4 head close-ups: big "
        "laugh, talking into the walkie-talkie, a brief cold stare, fake concern. Same art style as the attached sheet.")),
    "garaj": dict(oran="9:16", ref=["dolmus-ic", "son-durak"], tarif=(
        "Set reference: the line's old minibus garage at 4 a.m.: a high corrugated-iron hangar, rain dripping "
        "through the roof, two old yellow minibuses (like the one in the attached image) parked in the dark, and a "
        "long row of dented grey metal lockers along the wall, one locker door slightly ajar. A single bare "
        "bulb swinging. Oily wet concrete floor with puddles reflecting the orange light.")),
    "defne": dict(oran="16:9", ref=["nevzat"], tarif=(
        "Character reference sheet of DEFNE, a 32-year-old Turkish police sergeant on the night shift: sharp "
        "intelligent eyes, dark hair in a tight low bun, a thin silver hoop in one ear, navy police uniform sweater "
        "with no readable badges or text, a paper cup of tea, a pen behind her ear. Calm, sceptical, quick. Plain "
        "dark-blue background: front, three-quarter, side and back views, plus 4 close-ups: sceptical, writing "
        "a report, surprised, a slight knowing smile. Same art style as the attached sheet.")),
    "karakol": dict(oran="9:16", ref=["defne"], tarif=(
        "Set reference: a small neighbourhood police station front desk at 3 a.m.: a scratched wooden counter, an "
        "old computer monitor, a stack of forms, a flickering fluorescent tube, a wall clock, a bench for visitors, "
        "rain on the window. No readable text or emblems anywhere.")),
}


def ciz(ad, hedef=None):
    hedef = hedef or OUT
    s = SAYFALAR[ad]
    parts = []
    for r in s["ref"]:
        parts.append({"inline_data": {"mime_type": "image/png",
                                      "data": base64.b64encode((OUT / f"{r}.png").read_bytes()).decode()}})
    on = ("Use the attached image(s) as the reference for the characters, the minibus and the art style; keep them "
          "identical. " if s["ref"] else "")
    parts.append({"text": on + s["tarif"] + " " + STIL})
    body = {"contents": [{"parts": parts}],
            "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": s["oran"]}}}
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent"
    for wait in (0, 20, 60, 120):
        time.sleep(wait)
        try:
            req = urllib.request.Request(url, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
            r = json.load(urllib.request.urlopen(req, timeout=300))
            part = next(p for p in r["candidates"][0]["content"]["parts"] if "inlineData" in p)
            break
        except urllib.error.HTTPError as e:
            if e.code != 429:
                sys.exit(f"{ad}: HTTP {e.code} {e.read()[:300]!r}")
            print("  quota hit, waiting...")
        except (KeyError, StopIteration):
            print("  no image in the answer, retrying...")
    else:
        sys.exit(f"could not draw {ad}")
    hedef.mkdir(parents=True, exist_ok=True)
    (hedef / f"{ad}.png").write_bytes(base64.b64decode(part["inlineData"]["data"]))
    print(f"{ad}.png")


def main():
    ids = sys.argv[1:] or [a for a in SAYFALAR if not (OUT / f"{a}.png").exists()]
    for ad in ids:
        ciz(ad)


if __name__ == "__main__":
    main()
