#!/usr/bin/env python3
"""Batch tool for the "Yazıyor..." chat stories (src/kisacasi/sohbet/hikayeler.ts).

  python3 scripts/yaziyor_toplu.py satirlar          # write strategy/senaryolar/<sesKlasoru>-satirlar.json for every story
  python3 scripts/yaziyor_toplu.py ses [ID ...]      # + voice each story with scripts/tts.py (skips ones already voiced)
  python3 scripts/yaziyor_toplu.py render [ID ...]   # + render out/<sesKlasoru>.mp4

No IDs = every story. Voicing uses scripts/tts_gemini.py (acting directions) when the story lines have a "ton",
otherwise scripts/tts.py. Needs the Google keys of the cloud environment "my-video".
"""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = (ROOT / "src/kisacasi/sohbet/hikayeler.ts").read_text(encoding="utf-8")


def stories():
    out = {}
    for m in re.finditer(r"export const (Y\w+): Hikaye = \{(.*?)\n\};", SRC, re.S):
        body = m.group(2)
        klasor = re.search(r'sesKlasoru: "([^"]+)"', body).group(1)
        lines = [{"kim": k, "metin": t, **({"ton": o} if o else {})}
                 for k, t, o in re.findall(r'kim: "([^"]+)", metin: "([^"]+)"(?:, ton: "([^"]+)")?', body)]
        out[m.group(1)] = (klasor, lines)
    return out


def main():
    if len(sys.argv) < 2 or sys.argv[1] not in ("satirlar", "ses", "render"):
        sys.exit(__doc__)
    step, ids = sys.argv[1], sys.argv[2:]
    all_ = stories()
    for sid, (klasor, lines) in all_.items():
        if ids and sid not in ids:
            continue
        f = ROOT / f"strategy/senaryolar/{klasor}-satirlar.json"
        f.write_text(json.dumps(lines, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        if step in ("ses", "render"):
            z = ROOT / f"public/voice/{klasor}/zamanlama.json"
            done = z.exists() and [(r["metin"], r.get("ton")) for r in json.loads(z.read_text())] == [
                (l["metin"], l.get("ton")) for l in lines
            ]
            if not done:
                motor = "tts_gemini.py" if any("ton" in l for l in lines) else "tts.py"
                subprocess.run([sys.executable, str(ROOT / "scripts" / motor), str(f), klasor], check=True)
        if step == "render":
            subprocess.run(["npx", "remotion", "render", sid, f"out/{klasor}.mp4", "--log=error"], cwd=ROOT, check=True)
        print(f"{sid}: {len(lines)} satır ({step})")


if __name__ == "__main__":
    main()
