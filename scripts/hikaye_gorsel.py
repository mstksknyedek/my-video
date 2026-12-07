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
        "one red accent (#D7263D) reserved for story clues. Present-day (2026) rainy Istanbul night. No text, no letters, no logos, "
        "no watermark, no speech bubbles. Fictional people, must not resemble any real person.")

SAYFALAR = {
    "nevzat": dict(oran="16:9", ref=[], tarif=(
        "Character reference sheet of NEVZAT, a 52-year-old Turkish night-shift dolmus (shared minibus) driver in "
        "present-day Istanbul (2026). Tired but kind face, deep-set dark brown eyes with heavy bags, thick black "
        "moustache with a few grey hairs, stubble, short greying hair under a grey flat cap, slightly broad nose, a "
        "small scar through his LEFT eyebrow. Wears a burgundy knitted vest over a faded light-blue shirt with rolled "
        "sleeves, dark trousers, an old steel wristwatch on his left wrist; a modern smartphone sticks out of his "
        "shirt pocket. Show on one sheet, on a plain dark-blue background: front view full body, three-quarter "
        "view, side profile, back view; plus a row of 4 head close-ups with expressions: neutral-tired, suspicious "
        "(one eyebrow raised), startled, quiet determination. Same character in every view.")),
    "dolmus-ic": dict(oran="9:16", ref=["nevzat"], tarif=(
        "Set reference, present day (2026). CAMERA AND LOGIC: the camera sits on the back seat of the minibus and "
        "looks forward along the aisle to the driver. Interior of Nevzat's yellow Istanbul dolmus, a recent "
        "2020s minibus model: LED strip lights on the ceiling (switched off, only a dim glow), a smartphone holder "
        "and a USB charger on the dashboard, a small cash and coin tray by the driver, worn dark-red vinyl seats, a "
        "small blue evil-eye bead hanging under the rear-view mirror, rain streaks on the windscreen, orange street "
        "lights outside. Nevzat (the character in the attached sheet) sits at the wheel facing forward: we see the "
        "back of his cap and shoulders, and his eyes only as a reflection in the rear-view mirror. All passenger "
        "seats are empty. No taxi roof light, no meter.")),
    "dikiz-aynasi": dict(oran="9:16", ref=["nevzat", "dolmus-ic"], tarif=(
        "Signature shot, present day. CAMERA AND LOGIC: the camera is on the back seat looking forward, zoomed in on "
        "the rear-view mirror. Nevzat (attached sheet) sits at the wheel facing forward; the back of his grey cap is "
        "visible below and to the left of the mirror. In the mirror glass we see only his eyes and eyebrows (the scar "
        "through his LEFT eyebrow, which appears on the right side in the reflection), looking back at the camera. "
        "Nothing else is reflected in the mirror. The blue evil-eye bead swings under it. Orange street light "
        "sweeps across. Dark, tense.")),
    "dolmus-dis": dict(oran="9:16", ref=["dolmus-ic"], tarif=(
        "Set reference, present day (2026): exterior of the same yellow Istanbul dolmus minibus (a recent 2020s "
        "model, as in the attached image) driving alone along a wet coastal road at night in the rain, the sea on one "
        "side, a row of warm orange street lights, reflections on the asphalt, headlights cutting through the drizzle. "
        "No roof sign, no text on the vehicle, no taxi light. Only the driver inside. Low angle.")),
    "son-durak": dict(oran="9:16", ref=["dolmus-dis"], tarif=(
        "Set reference, present day (2026): the last stop of the line, a lonely seaside dolmus stop at 2 a.m.: a "
        "simple modern metal-and-glass shelter with a dark, switched-off advertising light box, one flickering "
        "street lamp, a wet bench, a closed simit kiosk with its shutter down, the dark sea and the lights of a "
        "distant ferry behind. Nobody there. No readable text anywhere.")),
    "gri-paltolu": dict(oran="16:9", ref=["nevzat"], tarif=(
        "Character reference sheet of the GREY-COATED PASSENGER, the series' mystery man, in present-day Istanbul: "
        "tall, thin, about 60, long charcoal-grey wool overcoat with the collar up, black leather gloves, a black "
        "umbrella, clean-shaven, pale, sharp cheekbones, his eyes always hidden in the shadow of a grey fedora. He "
        "carries a battered old brown leather briefcase (decades old on purpose: it is a story clue) with a small "
        "blank red tag on the handle (no writing on the tag) and an outer front pocket. Plain dark-blue background: "
        "front, three-quarter, side and back views, plus 3 close-ups: the shadowed face, the gloved hand on the "
        "briefcase, the briefcase alone on a minibus seat. Same art style as the attached sheet.")),
    "canta": dict(oran="1:1", ref=["gri-paltolu", "dolmus-ic"], tarif=(
        "Prop reference: the battered old brown leather briefcase with the small blank red tag (from the attached "
        "sheet) alone on the worn dark-red back seat of the minibus. Its brass lock is closed. It has an outer front "
        "leather pocket with a modern smartphone inside, the screen glowing cold blue-white through the pocket "
        "opening. Close-up, tense.")),
    "remzi": dict(oran="16:9", ref=["nevzat"], tarif=(
        "Character reference sheet of REMZI, the 63-year-old kahya (head) of the dolmus stop in present-day Istanbul: "
        "round jovial face, big warm smile, thick black-rimmed glasses, bald on top with neat white hair at the sides, "
        "white moustache, a heavy belly, a worn brown leather jacket over a checked shirt, a modern smartphone in "
        "his hand and a large ring of keys on his belt. No walkie-talkie, no radio. Friendly, fatherly, but his eyes "
        "do not quite smile. Plain dark-blue background, no vehicles: front, three-quarter, side and back views, "
        "plus 4 head close-ups: big laugh, talking on his phone, a brief cold stare, fake concern. Same art style "
        "as the attached sheet.")),
    "garaj": dict(oran="9:16", ref=["dolmus-ic", "son-durak"], tarif=(
        "Set reference, present day (2026): the dolmus cooperative's covered parking garage at 4 a.m.: a corrugated "
        "steel roof with rain dripping through, two yellow 2020s dolmus minibuses (like the one in the attached image) "
        "parked in the dark, a small security camera on a pillar, and along the back wall a long row of very old "
        "dented grey metal lockers that have stood there for decades, one locker door slightly ajar. A single "
        "LED work light hanging from a cable. Oily wet concrete floor with puddles reflecting orange light. No "
        "readable text or numbers.")),
    "defne": dict(oran="16:9", ref=["nevzat"], tarif=(
        "Character reference sheet of DEFNE, a 32-year-old Turkish police sergeant on the night shift in present-day "
        "Istanbul: sharp intelligent eyes, dark hair in a tight low bun, a thin silver hoop in one ear, a plain navy "
        "uniform jacket with no readable badges, text or emblems, a paper cup of tea, a pen behind her ear. Calm, "
        "sceptical, quick. Plain dark-blue background: front, three-quarter, side and back views, plus 4 close-ups: "
        "sceptical, typing a report, surprised, a slight knowing smile. Same art style as the attached sheet.")),
    "karakol": dict(oran="9:16", ref=["defne"], tarif=(
        "Set reference, present day (2026): a small neighbourhood police station front desk at 3 a.m.: a counter, "
        "a modern flat computer monitor and keyboard, a document scanner, a stack of forms, a flickering ceiling "
        "panel light, a wall clock, a bench for visitors, rain on the window. No readable text or emblems anywhere.")),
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
