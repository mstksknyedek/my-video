#!/usr/bin/env python3
"""(Kept for reference: since 07.12.2026 the owner draws frames in the Gemini app; write prompts only.)
Draw an episode's frames of a "Hikâye modu" series with Gemini, from the series' reference sheets.

  python3 scripts/hikaye_kare.py strategy/hikaye-modu/son-sefer/b01-kareler.json        # missing frames
  python3 scripts/hikaye_kare.py strategy/hikaye-modu/son-sefer/b01-kareler.json k04 k09  # redraw these

The JSON lists frames {"ad", "ref": [sheet names], "tarif"}; frames go to public/hikaye/son-sefer/bNN/<ad>.png
(bNN from the file name). Style sentence and drawing code come from hikaye_gorsel.py.
"""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import hikaye_gorsel as hg

liste = Path(sys.argv[1])
bolum = liste.name.split("-")[0]
out = hg.ROOT / f"public/hikaye/son-sefer/{bolum}"
out.mkdir(parents=True, exist_ok=True)
kareler = __import__("json").loads(liste.read_text())
secili = sys.argv[2:]
for k in kareler:
    if (secili and k["ad"] not in secili) or (not secili and (out / f"{k['ad']}.png").exists()):
        continue
    hg.SAYFALAR[k["ad"]] = dict(oran="9:16", ref=k["ref"], tarif=k["tarif"] + " No taxi roof light, no checker pattern.")
    hg.ciz(k["ad"], out)
