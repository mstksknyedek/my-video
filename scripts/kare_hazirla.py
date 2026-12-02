#!/usr/bin/env python3
"""Put the frames made in ChatGPT into a project: public/kareler/<proje>/NNN.jpg at 1080x1920.

  python3 scripts/kare_hazirla.py <zip | folder> 27-kat-b01
  python3 scripts/kare_hazirla.py <zip | folder> 27-kat-b01 --kurgu seriler/27-kat/b01-kurgu.json

The frame number is the first number in each file name (001.png, "KARE 12.png", kare_012.webp -> 012).
Images are cropped to fill 9:16 (ChatGPT's 2:3 portrait loses a little at the sides). A contact sheet of all
frames is written to out/<proje>-kareler.jpg to check that the characters stay the same. With --kurgu the
edit is rebuilt (scripts/kare_proje.py) so the new frames replace their placeholder cards.
"""
import argparse
import re
import subprocess
import sys
import tempfile
import zipfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parent.parent
W, H = 1080, 1920
UZANTI = {".png", ".jpg", ".jpeg", ".webp"}


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("kaynak")
    ap.add_argument("proje")
    ap.add_argument("--kurgu")
    a = ap.parse_args()
    kaynak = Path(a.kaynak)
    gecici = None
    if kaynak.suffix.lower() == ".zip":
        gecici = Path(tempfile.mkdtemp())
        with zipfile.ZipFile(kaynak) as z:
            for ad in z.namelist():
                p = Path(ad)
                if p.suffix.lower() in UZANTI and ".." not in p.parts and not p.name.startswith("."):
                    (gecici / p.name).write_bytes(z.read(ad))
        kaynak = gecici
    dosyalar = sorted(p for p in kaynak.rglob("*") if p.suffix.lower() in UZANTI)
    hedef = ROOT / "public" / "kareler" / a.proje
    hedef.mkdir(parents=True, exist_ok=True)
    yazilan, atlanan = [], []
    for p in dosyalar:
        m = re.search(r"\d+", p.stem)
        if not m:
            atlanan.append(p.name)
            continue
        no = f"{int(m.group()):03d}"
        im = ImageOps.exif_transpose(Image.open(p)).convert("RGB")
        im = ImageOps.fit(im, (W, H), Image.LANCZOS, centering=(0.5, 0.45))
        for eski in hedef.glob(f"{no}.*"):
            eski.unlink()
        im.save(hedef / f"{no}.jpg", quality=90)
        yazilan.append(no)
    print(f"{len(yazilan)} kare -> public/kareler/{a.proje}/" + (f"; numarasız atlandı: {atlanan}" if atlanan else ""))

    # contact sheet with frame numbers
    hepsi = sorted(hedef.glob("*.jpg"))
    if hepsi:
        tw, th, sutun = 150, 267, 10
        satir = (len(hepsi) + sutun - 1) // sutun
        tabaka = Image.new("RGB", (sutun * (tw + 4), satir * (th + 4)), "white")
        for i, p in enumerate(hepsi):
            t = Image.open(p).resize((tw, th))
            ImageDraw.Draw(t).rectangle((0, 0, 44, 20), fill="black")
            ImageDraw.Draw(t).text((4, 4), p.stem, fill="yellow")
            tabaka.paste(t, ((i % sutun) * (tw + 4), (i // sutun) * (th + 4)))
        (ROOT / "out").mkdir(exist_ok=True)
        tabaka.save(ROOT / "out" / f"{a.proje}-kareler.jpg", quality=80)
        print(f"kontrol tablosu: out/{a.proje}-kareler.jpg")
    if a.kurgu:
        subprocess.run([sys.executable, str(ROOT / "scripts" / "kare_proje.py"), a.kurgu], check=True)


if __name__ == "__main__":
    main()
