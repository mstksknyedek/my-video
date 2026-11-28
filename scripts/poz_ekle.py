#!/usr/bin/env python3
"""Add a stand-up pose drawing for Derya or Baris.

  python3 scripts/poz_ekle.py derya agiz-acik ~/indirilenler/derya-acik.png

The picture must have a transparent background and the SAME canvas (same framing, full body, feet at the bottom) as the
approved original (1024x1536). The script scales it to that canvas if only the size differs, crops it exactly like the
default picture so every pose lines up, saves public/standup/<kim>-<poz>.webp and registers it in
src/kisacasi/karakterler/pozlar.json. Poses: agiz-kapali agiz-acik kahkaha saskin sinirli ciddi omuz-silk dusunen
oturuyor oturuyor-gulen (see strategy/gorevler/standup-poz-listesi.md).
"""
import json
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
POZLAR = {"agiz-kapali", "agiz-acik", "kahkaha", "saskin", "sinirli", "ciddi", "omuz-silk", "dusunen",
          "oturuyor", "oturuyor-gulen"}
KIRPMA = {"derya": (220, 8, 884, 1529), "baris": (192, 8, 947, 1527)}  # bbox of the approved picture on 1024x1536
TUVAL = (1024, 1536)


def main():
    if len(sys.argv) != 4 or sys.argv[1] not in KIRPMA or sys.argv[2] not in POZLAR:
        sys.exit(__doc__)
    kim, poz, dosya = sys.argv[1:]
    im = Image.open(dosya).convert("RGBA")
    if im.size != TUVAL:
        if abs(im.width / im.height - TUVAL[0] / TUVAL[1]) > 0.02:
            sys.exit(f"{im.size}: the canvas ratio must be 2:3 like the original ({TUVAL[0]}x{TUVAL[1]})")
        im = im.resize(TUVAL, Image.LANCZOS)
    if im.getchannel("A").getextrema()[0] > 250:
        sys.exit("no transparency found: the background must be transparent (cut-out)")
    out = Path("standup") / f"{kim}-{poz}.webp"
    im.crop(KIRPMA[kim]).save(ROOT / "public" / out, quality=94)
    yol = ROOT / "src/kisacasi/karakterler/pozlar.json"
    kayit = json.loads(yol.read_text())
    kayit[kim][poz] = str(out)
    yol.write_text(json.dumps(kayit, indent=2, sort_keys=True) + "\n")
    print(f"ok: {out}  ({kim}/{poz}); ready poses: {sorted(kayit[kim])}")


if __name__ == "__main__":
    main()
