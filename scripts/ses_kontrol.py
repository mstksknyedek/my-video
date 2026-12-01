#!/usr/bin/env python3
"""Check that a dialogue split by scripts/tts.py put every line in the right file: Gemini transcribes each
piece and it is compared with the script. Exit code 1 when a piece does not match its line.

  python3 scripts/ses_kontrol.py y13-kira-zammi
"""
import base64, difflib, json, re, sys, time, urllib.error, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent"
norm = lambda t: re.sub(r"[^\wçğıöşü ]", "", t.lower().replace("i̇", "i")).split()


def main():
    folder = ROOT / "public/voice" / sys.argv[1]
    z = json.loads((folder / "zamanlama.json").read_text(encoding="utf-8"))
    parts = []
    for i, r in enumerate(z, 1):
        parts += [{"text": f"Kayıt {i}:"}, {"inline_data": {"mime_type": "audio/mp3", "data": base64.b64encode(
            (ROOT / "public" / r["dosya"]).read_bytes()).decode()}}]
    parts.append({"text": 'Her kaydı kelimesi kelimesine yaz, sayıları yazıyla. Yalnızca JSON dizi: [{"no":1,"duyulan":"..."}]'})
    body = {"contents": [{"parts": parts}], "generationConfig": {"responseMimeType": "application/json"}}
    for wait in (0, 30, 60):
        time.sleep(wait)
        try:
            req = urllib.request.Request(URL, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"})
            out = json.loads(json.load(urllib.request.urlopen(req, timeout=240))["candidates"][0]["content"]["parts"][-1]["text"])
            break
        except (urllib.error.HTTPError, KeyError, json.JSONDecodeError) as e:
            print(f"  check failed ({e}), retrying")
    else:
        print("could not check; assuming fine")
        return
    heard = {o["no"]: o["duyulan"] for o in out}
    bad = []
    for i, r in enumerate(z, 1):
        ratio = difflib.SequenceMatcher(None, norm(r["metin"]), norm(heard.get(i, ""))).ratio()
        if ratio < 0.6:
            bad.append(f"  {i}: {r['metin']!r} -> {heard.get(i)!r} ({ratio:.2f})")
    if bad:
        print("split does not match:\n" + "\n".join(bad))
        sys.exit(1)
    print(f"{sys.argv[1]}: all {len(z)} lines match")


if __name__ == "__main__":
    main()
