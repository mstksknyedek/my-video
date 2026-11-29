#!/usr/bin/env python3
"""Make a stand-up Short from a spec: voiceover (Gemini TTS) -> audio processing -> composition -> render -> master.

  python3 scripts/standup_video_uret.py strategy/senaryolar/10-standup-xxx-spec.json [--no-render]

Spec (JSON): {"id": "10-standup-xxx", "kompozisyon": "Video10StandupXxx", "ana": "derya"|"baris",
 "satirlar": [{"kim", "metin", "stil", "ton": sakin|heyecan|vurgu|punchline|kahkaha, "kadraj": orta|yakin (optional),
   "tempo": 1.28, "bosluk": frames after the line, "x"/"d": position override,
   "yazi": {"metin","oran","sure","renk","ust","boyut","ses"} (optional on-screen sound word / badge)}],
 "punchline": {"satir": <index of the punchline line>, "yazilar": ["LINE 1", "LINE 2"], "ikinci_kelime": "<first word of
   the second sentence>"}, "kahkaha_sonra": true, "kapanis": <index of the closing line>}
The punchline line is shown as big text instead of captions. Output: out/<id>.mp4 (about -14 LUFS).
"""
import json
import math
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FPS = 30
TON_X = {"sakin": [380, 520, 620, 460], "heyecan": [560, 700, 430, 620], "vurgu": [520, 600], "punchline": [540], "kahkaha": [600]}
TON_D = {"sakin": 0.55, "heyecan": 0.9, "vurgu": 0.85, "punchline": 1.0, "kahkaha": 0.5}


def run(*a, **k):
    return subprocess.run(a, check=True, capture_output=True, text=True, **k)


def sure(f):
    return float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(f)).stdout)


def sessizlikler(f):
    out = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(f), "-af", "silencedetect=noise=-38dB:d=0.18", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    return list(zip(st, en[:len(st)]))


def kelimeler(metin, d, sil, bas):
    """Words with start/end (ms): the line's characters spread over its non-silent stretches."""
    kel = re.sub(r"\[pause[^\]]*\]", " ", metin).replace("(fısıltı)", "").split()
    iv, t = [], 0.0
    for a, b in sil:
        if a - t > 0.05:
            iv.append((t, a))
        t = b
    if d - t > 0.05:
        iv.append((t, d))
    iv = iv or [(0, d)]
    konus = sum(b - a for a, b in iv)
    w = [len(x.strip(".,!?…:;\"'")) + 1 for x in kel]
    tot = sum(w)

    def at(fr):
        x = fr * konus
        for a, b in iv:
            if x <= b - a:
                return a + x
            x -= b - a
        return iv[-1][1]

    out, c = [], 0
    for k, n in zip(kel, w):
        out.append((k, bas * 1000 / FPS + at(c / tot) * 1000, bas * 1000 / FPS + at((c + n) / tot) * 1000))
        c += n
    return out


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    render = "--no-render" not in sys.argv
    if len(args) != 1:
        sys.exit(__doc__)
    spec = json.loads(Path(args[0]).read_text(encoding="utf-8"))
    vid, komp, ana = spec["id"], spec["kompozisyon"], spec["ana"]
    sat = spec["satirlar"]
    n = len(sat)
    kd = ROOT / "public" / "voice" / vid

    # 1) voiceover (resumes: lines that already exist are kept)
    tts_in = ROOT / "strategy" / "senaryolar" / f"{vid}-satirlar.json"
    tts_in.write_text(json.dumps([{"kim": s["kim"], "metin": s["metin"], "stil": s.get("stil", "")} for s in sat],
                                 ensure_ascii=False, indent=2), encoding="utf-8")
    ham = kd / "ham"
    ham.mkdir(parents=True, exist_ok=True)
    for i, s in enumerate(sat, 1):
        raw = kd / f"{i:02d}-{s['kim']}.mp3"
        if (ham / raw.name).exists() and not raw.exists():
            continue  # already generated and processed earlier
    r = subprocess.run([sys.executable, str(ROOT / "scripts/gemini_tts.py"), str(tts_in), vid], capture_output=True, text=True)
    sys.stdout.write("\n".join(l for l in r.stdout.splitlines() if "harcama" in l or "error" in l.lower())[-600:] + "\n")
    if r.returncode != 0:
        sys.exit(f"TTS failed: {r.stdout[-400:]}{r.stderr[-400:]}")

    # 2) audio processing: trim long pauses, speed up (ham/ keeps the untouched voice)
    dur = []
    for i, s in enumerate(sat, 1):
        f = kd / f"{i:02d}-{s['kim']}.mp3"
        h = ham / f.name
        if not h.exists():
            f.replace(h)
        t = s.get("tempo", 1.28)
        af = ("silenceremove=stop_periods=-1:stop_duration=0.45:stop_threshold=-42dB:stop_silence=0.28,"
              f"rubberband=tempo={t}:formant=preserved")
        run("ffmpeg", "-y", "-loglevel", "error", "-i", str(h), "-af", af, str(f))
        dur.append(sure(f))
    F = [math.ceil(d * FPS) for d in dur]
    bosluk = [s.get("bosluk", 8) for s in sat]
    pl = spec["punchline"]
    pi = pl["satir"]
    kahkaha_sonra = spec.get("kahkaha_sonra", True)
    bosluk[pi] = 70 if kahkaha_sonra else bosluk[pi]
    S = [4]
    for i in range(1, n):
        S.append(S[-1] + F[i - 1] + bosluk[i - 1])
    E = [S[i] + F[i] for i in range(n)]
    SON = E[-1] + 25
    LAUGH = E[pi] + 6

    # 3) captions (the punchline line is shown as big text instead)
    caps, ikinci = [], None
    for i, s in enumerate(sat):
        ws = kelimeler(s["metin"], dur[i], sessizlikler(kd / f"{i + 1:02d}-{s['kim']}.mp3"), S[i])
        if i == pi:
            for w, a, b in ws:
                if w.startswith(pl.get("ikinci_kelime", "\0")):
                    ikinci = round(a * FPS / 1000)
            continue
        for w, a, b in ws:
            brk = w[-1] in ".!?,:"
            caps.append('          { text: "%s%s", startMs: %d, endMs: %d, timestampMs: null, confidence: null%s },'
                        % (" " if caps else "", w.replace('"', '\\"'), round(a), round(b), ", pageBreakAfter: true" if brk else ""))
    if ikinci is None:
        ikinci = S[pi] + int(F[pi] * 0.55)

    # 4) walking plan and camera plan
    diger_x = 760 if ana == "derya" else 340
    plan, kadraj, sayac = [], [{"kare": 0, "kadraj": "orta"}], {}
    for i, s in enumerate(sat):
        ton = s.get("ton", "sakin")
        if s["kim"] != ana:  # a role voice: the performer steps aside to play the other person
            x, d_ = s.get("x", diger_x), s.get("d", 0.5)
            ton = "sakin"
        else:
            sec = TON_X.get(ton, [520])
            k = sayac.get(ton, 0)
            sayac[ton] = k + 1
            x, d_ = s.get("x", sec[k % len(sec)]), s.get("d", TON_D.get(ton, 0.6))
        if i == 0:
            plan.append({"kare": 0, "x": s.get("x", 400), "d": d_, "ton": ton, "bekle": F[0] - 4})
        else:
            plan.append({"kare": S[i] - 4 if i == pi else S[i] + 8, "x": x, "d": d_, "ton": ton, "bekle": max(0, F[i] - 12)})
        hedef = s.get("kadraj") or ("yakin" if i in (pi, n - 1) else "orta")
        if hedef != kadraj[-1]["kadraj"]:
            kadraj.append({"kare": S[i] - (6 if i == pi else 0), "kadraj": hedef})
    if kahkaha_sonra:
        plan.append({"kare": LAUGH + 6, "x": 600, "d": 0.5, "ton": "kahkaha", "bekle": 52})
        if kadraj[-1]["kadraj"] == "yakin" and S[pi + 1] - 2 > LAUGH + 60:
            kadraj.append({"kare": LAUGH + 60, "kadraj": "orta"})
    plan.sort(key=lambda p: p["kare"])
    plan[-1].pop("bekle", None)  # the closing line: she stays where she is, facing the audience
    kadraj.sort(key=lambda k: k["kare"])
    if kadraj[-1]["kadraj"] != "yakin":
        kadraj.append({"kare": S[n - 1] - 2, "kadraj": "yakin"})

    def durak(p):
        b = f", bekle: {p['bekle']}" if p.get("bekle") is not None else ""
        return '  { kare: %d, x: %d, d: %s, ton: "%s"%s },' % (p["kare"], p["x"], p["d"], p["ton"], b)

    # 5) on-screen words and sounds
    yazilar, sesler = [], []
    for i, s in enumerate(sat):
        y = s.get("yazi")
        if y:
            fr = S[i] + int(F[i] * y.get("oran", 0.7))
            yazilar.append('        <Sequence name="%s" from={%d} durationInFrames={%d}>\n          <SesYazisi yazi="%s" ust={%d} renk="%s" boyut={%d} surme={%d} />\n        </Sequence>'
                           % (y["metin"], fr, y.get("sure", 40), y["metin"], y.get("ust", 480), y.get("renk", "#E51C0F"), y.get("boyut", 140), y.get("sure", 40)))
            if y.get("ses"):
                sesler.append('        <Audio name="%s" src={staticFile("sfx/%s")} from={%d} volume={%s} />' % (y["metin"], y["ses"], fr - 2, y.get("ses_ses", 0.5)))
    kanca = spec.get("kanca")
    if kanca:  # the hook text that stays on screen in the first seconds (the cover frame is picked from here)
        yazilar.append('        <Sequence name="Kanca yazısı" from={6} durationInFrames={108}>\n          <PunchlineYazisi satir="%s" ust={%d} />\n        </Sequence>'
                       % (kanca, 1150 - 44 * (max(1, math.ceil(len(kanca) / 16)) - 1)))
    ph = pl["yazilar"]
    # the big text wraps at about 16 characters per line: lay both blocks out around y 1230 so they never overlap
    sat1 = max(1, math.ceil(len(ph[0]) / 16))
    sat2 = max(1, math.ceil(len(ph[1]) / 16)) if len(ph) > 1 else 0
    ust1 = 1230 - 44 * (sat1 + sat2)
    ust2 = ust1 + 88 * sat1 + 24
    punch = ['        <Sequence name="Punchline 1" from={%d} durationInFrames={%d}>\n          <PunchlineYazisi satir="%s" ust={%d} />\n        </Sequence>' % (S[pi], S[pi + 1] - S[pi] - 20 if pi + 1 < n else 90, ph[0], ust1)]
    if len(ph) > 1:
        punch.append('        <Sequence name="Punchline 2" from={%d} durationInFrames={%d}>\n          <PunchlineYazisi satir="%s" ust={%d} />\n        </Sequence>' % (ikinci, S[pi + 1] - ikinci - 20 if pi + 1 < n else 90, ph[1], ust2))
    sesler_dosya = []
    for i, s in enumerate(sat):
        v = 0.95 if i in (pi, n - 1) else 0.9
        sesler_dosya.append('        <Audio name="%d" src={staticFile("voice/%s/%02d-%s.mp3")} volume={%s} from={%d} />' % (i + 1, vid, i + 1, s["kim"], v, S[i]))

    kad = "\n".join('  { kare: %d, kadraj: "%s" },' % (k["kare"], k["kadraj"]) for k in kadraj)
    tsx = f'''import {{ Audio }} from "@remotion/media";
import {{ AbsoluteFill, interpolate, Sequence, staticFile, Track, useCurrentFrame }} from "remotion";
import "../fonts";
import {{ AboneHatirlatma }} from "../AboneHatirlatma";
import {{ StandupSahneKisi, kisiDurumu, type Durak }} from "../karakterler/StandupSahneKisi";
import {{ LogoBadge }} from "../LogoBadge";
import {{ ShortsCaptions }} from "../ShortsCaptions";
import {{ StandupSahnesi, type KadrajDurak }} from "../StandupSahnesi";
import {{ PunchlineYazisi{", SesYazisi" if any(x.get("yazi") for x in sat) else ""} }} from "../StandupYazilar";

// {vid}: stand-up Short ({ana}), generated by scripts/standup_video_uret.py from strategy/senaryolar/{vid}-spec.json.
// Voice: Gemini TTS with an acting direction per line (public/voice/{vid}); each <Audio> starts on its line's first word.

const KL = {{ extrapolateLeft: "clamp", extrapolateRight: "clamp" }} as const;

const S = {json.dumps(S)} as const; // start frame of each voice line
const E = {json.dumps(E)} as const; // end frame of each voice line
const SON = {SON};
const LAUGH = {LAUGH}; // the audience laughs after the punchline

// The performer's walk: arrival frame, stage x, depth (0 back .. 1 front), tone, wait before walking on.
const PLAN: readonly Durak[] = [
{chr(10).join(durak(p) for p in plan)}
];

const KADRAJ: readonly KadrajDurak[] = [
{kad}
];

const KONUSUYOR: readonly [number, number][] = S.map((a, i) => [a, E[i]]);

export const {komp}: React.FC = () => {{
  const frame = useCurrentFrame();
  const kahkaha = interpolate(frame, [LAUGH, LAUGH + 10, LAUGH + 50, LAUGH + 90], [0, {1 if kahkaha_sonra else 0}, {0.8 if kahkaha_sonra else 0}, 0], KL);
  const odak = kisiDurumu(frame, PLAN).x;
  return (
    <AbsoluteFill style={{{{ backgroundColor: "#1A0A08" }}}}>
      <StandupSahnesi kadrajPlan={{KADRAJ}} kahkaha={{kahkaha}} odakX={{odak}}>
        <StandupSahneKisi kim="{ana}" plan={{PLAN}} boy={{620}} konusuyor={{KONUSUYOR.some(([a, b]) => frame >= a && frame < b)}} />
      </StandupSahnesi>

      <Track name="Ekran yazıları">
{chr(10).join(yazilar + punch)}
      </Track>

      <Sequence name="Kapanış: beğen, yorum yap, abone ol" from={{S[{n - 1}]}} durationInFrames={{SON - S[{n - 1}]}}>
        <AboneHatirlatma />
      </Sequence>

      <ShortsCaptions
        name="Altyazı"
        durationInFrames={{SON}}
        beklemeMs={{500}}
        birlestirmeMs={{1100}}
        style={{{{ position: "absolute", top: 1340, left: 90, width: 900, fontSize: 66, columnGap: 28, wordSpacing: 10 }}}}
        captions={{[
{chr(10).join(caps)}
        ]}}
      />

      <LogoBadge name="Logo" durationInFrames={{SON}} style={{{{ position: "absolute", top: 100, left: 80 }}}} />

      <Track name="Seslendirme">
{chr(10).join(sesler_dosya)}
      </Track>

      <Track name="Ses efektleri">
        <Audio name="Kulüp uğultusu" src={{staticFile("sfx/salon-ugultu.wav")}} loop volume={{0.1}} />
{chr(10).join(sesler)}
{"        <Audio name=\"Seyirci kahkahası\" src={staticFile(\"sfx/seyirci-kahkaha.wav\")} from={LAUGH + 1} volume={0.7} />" if kahkaha_sonra else ""}
        <Audio name="Beğen" src={{staticFile("sfx/pop.mp3")}} from={{S[{n - 1}]}} volume={{0.3}} />
        <Audio name="Yorum" src={{staticFile("sfx/pop.mp3")}} from={{S[{n - 1}] + 18}} volume={{0.3}} />
        <Audio name="Abone ol" src={{staticFile("sfx/pop.mp3")}} from={{S[{n - 1}] + 40}} volume={{0.35}} />
        <Audio name="Zil" src={{staticFile("sfx/bildirim.wav")}} from={{S[{n - 1}] + 58}} volume={{0.4}} />
      </Track>
    </AbsoluteFill>
  );
}};
'''
    (ROOT / "src/kisacasi/videolar" / f"{komp}.tsx").write_text(tsx, encoding="utf-8")

    # 6) register in Root.tsx (replace the entry if it already exists)
    rp = ROOT / "src/Root.tsx"
    root = rp.read_text(encoding="utf-8")
    kimlik = komp
    imp = f'import {{ {komp} }} from "./kisacasi/videolar/{komp}";\n'
    if imp not in root:
        root = root.replace('import { Video09StandupTabela }', imp + 'import { Video09StandupTabela }', 1)
    blok = (f'        <Composition\n          id="{kimlik}"\n          component={{{komp}}}\n          durationInFrames={{{SON}}}\n'
            f'          fps={{30}}\n          width={{1080}}\n          height={{1920}}\n        />\n')
    root = re.sub(r'        <Composition\n          id="%s"\n.*?        />\n' % re.escape(kimlik), "", root, flags=re.S)
    root = root.replace('        <Composition\n          id="Video09StandupTabela"', blok + '        <Composition\n          id="Video09StandupTabela"', 1)
    rp.write_text(root, encoding="utf-8")
    print(f"{komp}: {n} lines, {SON} frames ({SON / FPS:.1f} s)")

    if render:
        B = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"
        (ROOT / "out").mkdir(exist_ok=True)
        subprocess.run(["npx", "tsc", "--noEmit"], cwd=ROOT, check=True)
        subprocess.run(["npx", "remotion", "render", komp, f"out/{vid}-ham.mp4", f"--browser-executable={B}", "--concurrency=4"],
                       cwd=ROOT, check=True, capture_output=True)
        m = subprocess.run(["bash", "scripts/master_audio.sh", f"out/{vid}-ham.mp4", f"out/{vid}.mp4"], cwd=ROOT, capture_output=True, text=True)
        print(m.stdout.strip()[-200:])
        print(f"out/{vid}.mp4 ready")


if __name__ == "__main__":
    main()
