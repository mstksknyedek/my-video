#!/usr/bin/env python3
"""Batch tool for the "Yazıyor..." chat stories (src/kisacasi/sohbet/hikayeler.ts).

  python3 scripts/yaziyor_toplu.py satirlar          # write strategy/senaryolar/<sesKlasoru>-satirlar.json for every story
  python3 scripts/yaziyor_toplu.py ses [ID ...]      # + voice each story with scripts/tts.py (skips ones already voiced)
  python3 scripts/yaziyor_toplu.py render [ID ...]   # + render out/<sesKlasoru>.mp4 (skips ones already rendered;
                                                     #   BROWSER=/path/to/chrome uses an installed browser)

No IDs = every story. Voicing uses scripts/tts.py (Gemini TTS: one dialogue request per story). Stories Y13+ come
from strategy/yaziyor/parti-*.json. Needs the Google keys of the cloud environment "my-video".
"""
import json, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = (ROOT / "src/kisacasi/sohbet/hikayeler.ts").read_text(encoding="utf-8")


def klasor_adi(sid):
    return re.sub(r"([a-z0-9])([A-Z])", r"\1-\2", sid).lower()


def stories():
    out = {}
    for m in re.finditer(r"export const (Y\w+): Hikaye = \{(.*?)\n\};", SRC, re.S):
        body = m.group(2)
        klasor = re.search(r'sesKlasoru: "([^"]+)"', body).group(1)
        lines = [{"kim": k, "metin": t, **({"ton": o} if o else {})}
                 for k, t, o in re.findall(r'kim: "([^"]+)", metin: "([^"]+)"(?:, ton: "([^"]+)")?', body)]
        out[m.group(1)] = (klasor, lines)
    # Y13 on: compact stories in strategy/yaziyor/parti-*.json (format in hikayeler.ts)
    for f in sorted((ROOT / "strategy/yaziyor").glob("parti-*.json")):
        for k in json.loads(f.read_text(encoding="utf-8")):
            lines = []
            for satir in k["s"]:
                kod, metin = satir.split("|", 1)
                lines.append({"kim": k["ben"] if "b" in kod else k["o"], "metin": metin})
            out[k["id"]] = (klasor_adi(k["id"]), lines)
    return out


def main():
    if len(sys.argv) < 2 or sys.argv[1] not in ("satirlar", "ses", "render"):
        sys.exit(__doc__)
    step, ids = sys.argv[1], sys.argv[2:]
    todo = []
    for sid, (klasor, lines) in stories().items():
        if ids and sid not in ids:
            continue
        f = ROOT / f"strategy/senaryolar/{klasor}-satirlar.json"
        f.write_text(json.dumps(lines, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        if step in ("ses", "render"):
            z = ROOT / f"public/voice/{klasor}/zamanlama.json"
            done = z.exists() and [r["metin"] for r in json.loads(z.read_text())] == [l["metin"] for l in lines]
            dur = None
            for _ in range(3 if not done else 0):  # voice, then check the split; re-voice when it is off
                r = subprocess.run([sys.executable, str(ROOT / "scripts/tts.py"), str(f), klasor])
                if r.returncode == 3:  # every TTS model's daily quota is used up
                    dur = "TTS quota used up for today; stopping. Run the same command again tomorrow."
                    break
                if r.returncode != 0:  # one story failing must not stop the others
                    print(f"{sid}: voicing failed, skipped (run again later)", flush=True)
                    break
                if subprocess.run([sys.executable, str(ROOT / "scripts/ses_kontrol.py"), klasor]).returncode == 0:
                    break
            if dur:
                print(dur)
                break
        print(f"{sid}: {len(lines)} satır ({step})", flush=True)
        voiced = step == "render" and z.exists() and \
            [r["metin"] for r in json.loads(z.read_text())] == [l["metin"] for l in lines]
        if voiced and not (ROOT / f"out/{klasor}.mp4").exists():
            todo.append(f"{sid}:{klasor}")
    if todo:
        subprocess.run(["node", "scripts/yaziyor_render.mjs", *todo], cwd=ROOT, check=True)


if __name__ == "__main__":
    main()
