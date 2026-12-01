#!/usr/bin/env python3
"""Build a lively kahvehane background bed: Turkish walla (background chatter) + table foley.

The walla is made with Google Cloud TTS (several Chirp 3 HD voices saying everyday kahvehane lines),
pushed back with a low-pass, a little room echo and panning so no single line pops out. Over it go
okey tile clacks, tea spoons, glasses on saucers, the odd laugh and the samovar, from the earshot
one-shots in sounds/generated/kahvehane/ (make them with `earshot make "<name>" -o ...`, see the list
in PARCALAR). Placement is random but seeded, so the same seed always gives the same bed.

  python3 scripts/kahvehane_ambiyans.py public/sfx/kahvehane-canli.wav --sure 60 --tohum 7

Output: a stereo 48 kHz WAV at about -24 LUFS, meant to play at volume ~1 under the dialogue
(duck it in the composition while someone speaks).
"""
import argparse
import random
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from tts import synth  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
PARCA = ROOT / "sounds" / "generated" / "kahvehane"

SESLER = ["tr-TR-Chirp3-HD-Achird", "tr-TR-Chirp3-HD-Alnilam", "tr-TR-Chirp3-HD-Fenrir",
          "tr-TR-Chirp3-HD-Rasalgethi", "tr-TR-Chirp3-HD-Umbriel", "tr-TR-Chirp3-HD-Zubenelgenubi",
          "tr-TR-Chirp3-HD-Sadaltager", "tr-TR-Chirp3-HD-Algieba", "tr-TR-Chirp3-HD-Enceladus"]
SATIRLAR = [
    "Hadi abi, oyna artık, sabah oldu.", "Sıra kimde? Sende mi?", "Okey kimde lan bu elde?",
    "Çift gidiyorum ben, haberiniz olsun.", "Bir çay daha söyle bana.", "Dün maçı izledin mi?",
    "Bunu da mı attın ya, olur mu?", "Ya sabır, ya sabır.", "Tavla kuralım mı sonra?",
    "Abi bu el benim, yazın bir kenara.", "Yok yok, o taşı vermem.", "Ocak, iki çay buraya!",
    "Bak bak, seri dizdi yine.", "Kaç oldu, sayıyor musun?", "Çayım soğudu ya.",
    "Sen dur, ben bakarım.", "Eşli mi oynuyoruz tekli mi?", "Hesap kimde bugün?",
]
# earshot one-shot, mean gap (s), volume, jitter
PARCALAR = [
    ("type-mechanical.wav", 0.9, 0.55), ("type-light.wav", 1.1, 0.5), ("toggle-key_down.wav", 2.5, 0.35),
    ("cup-set.wav", 3.5, 0.45), ("glass-tap.wav", 4.0, 0.35), ("spoon-stir.wav", 7.0, 0.35),
    ("plate-set.wav", 9.0, 0.3), ("step-floorboard.wav", 6.0, 0.3), ("laugh-crowd.wav", 14.0, 0.22),
    ("drink-pour.wav", 20.0, 0.25), ("kettle-boil.wav", 25.0, 0.12),
]


def ff(*a):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *a], check=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("cikti")
    ap.add_argument("--sure", type=float, default=60)
    ap.add_argument("--tohum", type=int, default=7)
    a = ap.parse_args()
    rnd = random.Random(a.tohum)
    tmp = Path(tempfile.mkdtemp())

    olaylar = []  # (file, start s, volume, pan -1..1)
    # walla: render each line once per voice it is given to, then scatter them, three or four at a time
    for i, metin in enumerate(SATIRLAR):
        ses = SESLER[i % len(SESLER)]
        f = tmp / f"w{i:02d}.mp3"
        f.write_bytes(synth(metin, ses, rnd.uniform(0.95, 1.12)))
        olaylar.append((f, None, None, None))
    walla = [o[0] for o in olaylar]
    olaylar = []
    t = 0.0
    while t < a.sure:
        olaylar.append((rnd.choice(walla), t, rnd.uniform(0.35, 0.6), rnd.uniform(-0.8, 0.8)))
        t += rnd.uniform(0.5, 1.4)
    for dosya, aralik, vol in PARCALAR:
        t = rnd.uniform(0, aralik)
        while t < a.sure:
            olaylar.append((PARCA / dosya, t, vol * rnd.uniform(0.7, 1.0), rnd.uniform(-0.7, 0.7)))
            t += rnd.expovariate(1 / aralik)

    girdiler, filtre = [], []
    for k, (f, bas, vol, pan) in enumerate(olaylar):
        girdiler += ["-i", str(f)]
        sol, sag = (1 - pan) / 2, (1 + pan) / 2
        walla_mi = f.parent == tmp
        renk = "lowpass=f=2600,highpass=f=180," if walla_mi else ""
        filtre.append(f"[{k}:a]aformat=channel_layouts=stereo,{renk}volume={vol:.3f},"
                      f"pan=stereo|c0={sol:.2f}*c0|c1={sag:.2f}*c1,adelay={int(bas * 1000)}|{int(bas * 1000)}[a{k}]")
    n = len(olaylar)
    filtre.append("".join(f"[a{k}]" for k in range(n)) +
                  f"amix=inputs={n}:normalize=0:duration=longest,"
                  "aecho=0.8:0.7:45|90:0.25|0.15,"
                  f"atrim=0:{a.sure},afade=t=in:d=0.5,afade=t=out:st={a.sure - 0.5}:d=0.5,"
                  "loudnorm=I=-24:TP=-6[out]")
    script = tmp / "filtre.txt"
    script.write_text(";\n".join(filtre))
    ff(*girdiler, "-filter_complex_script", str(script), "-map", "[out]", "-ar", "48000", a.cikti)
    print(a.cikti, f"{n} olay")


if __name__ == "__main__":
    main()
