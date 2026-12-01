import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../kisacasi/fonts";
import { BODY_FONT, HEADLINE_FONT } from "../kisacasi/fonts";
import { PILOT_SESLER } from "./pilotSesler";

// "Son Bir El" pilot, Şenler Kıraathanesi. 1080x1920, 30 fps, 47.5 s.
// Shot plan: seriler/son-bir-el/referans/Çekim planı/Pilot - Kamera ve devamlılık.txt, with a longer phone call
// (Derya: "Annemler yedide geliyor ... iki ekmek al", "Yedi, Serkan. Yedi!") that plants the 7 the punchline pays off.
// Series rules (layout, tile counts, voices, camera): .agents/skills/son-bir-el/SKILL.md.
// Stills: public/son-bir-el/pilot/ (scripts/gorsel.py, prompts in seriler/son-bir-el/istemler/).
// Voices: public/voice/son-bir-el-pilot/ (timings in ./pilotSesler.ts); Derya's lines use the phone-filtered -tel files.
//
// Shots (frame / s): 1 wide, tea glass -> table, phone buzzes 0 / 0 · 2 phone split, Serkan above, Derya below, the
// speaker's half cuts to a new framing on every line 96 / 3.2 · hang-up: busy tone, Derya's half goes dark 852 / 28.4 ·
// 3 back to the wide, phone down, "Son el mi?" / "Son el." 884 / 29.5 · 4 hands only: the red 7 goes right, Cengiz takes
// it 990 / 33 · 5 arc, Fikret whispers to Nihat 1100 / 36.7 · 6 push in on Serkan, "Kim attı?" / "Sen attın oğlum." /
// "Yedi..." 1240 / 41.3 · end 1425 / 47.5.

const BASLAR = [108, 168, 229, 283, 330, 375, 475, 584, 637, 692, 785, 912, 950, 1140, 1268, 1305, 1378];
const KAPANIS = 852; // Derya hangs up
const VS_BAS = 96;
const VS_SON = 884;
const SATIR = PILOT_SESLER.map((s, i) => ({
  ...s,
  bas: BASLAR[i],
  son: BASLAR[i] + Math.ceil(s.sure * 30),
  dosya: s.kim === "derya" ? s.dosya.replace(".mp3", "-tel.mp3") : s.dosya,
}));

export const SON_BIR_EL_PILOT_SURE = 1425;

const KL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const YUMUSAK = Easing.bezier(0.45, 0, 0.25, 1);

const anahtar = (f: number, pts: [number, number][], easing = YUMUSAK) =>
  interpolate(
    f,
    pts.map((p) => p[0]),
    pts.map((p) => p[1]),
    { ...KL, easing },
  );

const P = (dosya: string) => staticFile(`son-bir-el/pilot/${dosya}`);

/* ---------- camera on a still ---------- */

type Kamera = { s: number; fx: number; fy: number; r?: number };

/** A still that covers a W x H box; the camera puts the image point (fx, fy) (0-1) at the box centre at zoom s. */
const Plan: React.FC<{
  src: string;
  kamera: Kamera;
  w?: number;
  h?: number;
  oran: number; // image height / width
  filtre?: string;
}> = ({ src, kamera, w = 1080, h = 1920, oran, filtre }) => {
  const taban = Math.max(w, h / oran);
  const iw = taban * kamera.s;
  const ih = taban * oran * kamera.s;
  const left = Math.min(0, Math.max(w - iw, w / 2 - kamera.fx * iw));
  const top = Math.min(0, Math.max(h - ih, h / 2 - kamera.fy * ih));
  return (
    <AbsoluteFill style={{ overflow: "hidden", width: w, height: h }}>
      <Img
        src={src}
        style={{ position: "absolute", left, top, width: iw, height: ih, rotate: `${kamera.r ?? 0}deg`, filter: filtre }}
      />
    </AbsoluteFill>
  );
};

const DIKEY = 2580 / 1440; // the 9:16 stills
// The wide shot came out a touch cooler than the reference room; warm it to match.
const ISIT = "sepia(0.14) saturate(1.12) brightness(1.02)";

/* ---------- shots ---------- */

const Plan1Genis: React.FC = () => {
  const f = useCurrentFrame();
  // glide from the tea glass and phone in the foreground up to the whole table
  const s = anahtar(f, [[0, 1.75], [76, 1.08], [96, 1.06]]);
  const fx = anahtar(f, [[0, 0.16], [76, 0.47], [96, 0.48]]);
  const fy = anahtar(f, [[0, 0.83], [76, 0.52], [96, 0.5]]);
  return <Plan src={P("01-genis.jpg")} oran={DIKEY} kamera={{ s, fx, fy }} filtre={ISIT} />;
};

const Plan3GenisDonus: React.FC = () => {
  const f = useCurrentFrame();
  // Serkan puts the phone back on the same side table, then the camera leans towards Nihat for "Son el mi?"
  const s = anahtar(f, [[0, 1.22], [24, 1.16], [44, 1.5], [70, 1.5], [80, 1.28], [106, 1.24]]);
  const fx = anahtar(f, [[0, 0.3], [24, 0.38], [44, 0.56], [70, 0.56], [80, 0.42], [106, 0.42]]);
  const fy = anahtar(f, [[0, 0.68], [24, 0.6], [44, 0.36], [70, 0.36], [80, 0.6], [106, 0.62]]);
  return <Plan src={P("01-genis.jpg")} oran={DIKEY} kamera={{ s, fx, fy }} filtre={ISIT} />;
};

const Plan4TasAtis: React.FC = () => {
  const f = useCurrentFrame();
  // hands and tiles only (no faces): from Serkan's hand and the red 7 up to Cengiz's reaching hand, one move
  const fy = anahtar(f, [[0, 0.8], [20, 0.78], [80, 0.655], [110, 0.65]]);
  const s = anahtar(f, [[0, 2.35], [80, 2.2], [110, 2.18]]);
  return <Plan src={P("04-tas-atis.jpg")} oran={DIKEY} kamera={{ s, fx: 0.72, fy }} />;
};

const Plan5FikretNihat: React.FC = () => {
  const f = useCurrentFrame();
  // a short arc round the table: the camera slides and turns, a chair back whips past in the foreground
  const s = anahtar(f, [[0, 1.36], [34, 1.2], [140, 1.24]]);
  const fx = anahtar(f, [[0, 0.36], [34, 0.55], [140, 0.57]]);
  const fy = anahtar(f, [[0, 0.4], [34, 0.37], [140, 0.37]]);
  const r = anahtar(f, [[0, -2.5], [34, 0], [140, 0.4]]);
  const tepki = anahtar(f, [[92, 0], [104, 0.06]]);
  const sandalyeX = anahtar(f, [[0, 1250], [26, -700]], Easing.in(Easing.quad));
  return (
    <AbsoluteFill>
      <Plan src={P("05-fikret-nihat.jpg")} oran={DIKEY} kamera={{ s: s + tepki, fx, fy, r }} />
      <div
        style={{
          position: "absolute",
          top: -100,
          left: sandalyeX,
          width: 520,
          height: 2200,
          borderRadius: 60,
          background: "linear-gradient(90deg, #3a1d0e, #6b3a1c 45%, #2d150a)",
          filter: "blur(28px)",
          opacity: 0.95,
        }}
      />
    </AbsoluteFill>
  );
};

const Plan6SerkanYakin: React.FC = () => {
  const f = useCurrentFrame();
  // local frames: "Kim attı?" 28, "Sen attın oğlum." 65, snap 128, "Yedi..." 138
  const s = anahtar(f, [[0, 1.12], [120, 1.34]]);
  const vur = anahtar(f, [[126, 0], [132, 0.4]], Easing.out(Easing.cubic));
  const fy = anahtar(f, [[0, 0.42], [120, 0.38], [132, 0.33]]);
  return <Plan src={P("06-serkan-yakin.jpg")} oran={DIKEY} kamera={{ s: s + vur, fx: 0.63, fy }} />;
};

/* ---------- shot 2: the phone split ---------- */

// framings the speaker's half cuts between, one per line (medium, close, closer)
const KADRAJ = {
  serkan: [
    { s: 1.08, fx: 0.42, fy: 0.42 },
    { s: 1.4, fx: 0.47, fy: 0.36 },
    { s: 1.22, fx: 0.4, fy: 0.4 },
  ],
  derya: [
    { s: 1.08, fx: 0.55, fy: 0.4 },
    { s: 1.42, fx: 0.55, fy: 0.33 },
    { s: 1.22, fx: 0.6, fy: 0.38 },
  ],
} as const;

const Plan2Telefon: React.FC = () => {
  const yerel = useCurrentFrame();
  const f = yerel + VS_BAS; // absolute frame
  const { fps } = useVideoConfig();
  const gir = spring({ frame: yerel, fps, config: { damping: 18, stiffness: 160 } });
  const telSatirlari = SATIR.filter((s) => s.bas < KAPANIS);
  const konusan = telSatirlari.find((k) => f >= k.bas - 4 && f < k.son + 6)?.kim;
  // each half holds the framing of its owner's latest line, so every line is a cut
  const kadraj = (kim: "serkan" | "derya") => {
    const onceki = telSatirlari.filter((s) => s.kim === kim && s.bas - 4 <= f);
    const k = KADRAJ[kim][onceki.length % 3];
    const son = onceki[onceki.length - 1];
    const drift = son ? interpolate(f - son.bas, [0, 90], [0, 0.04], KL) : interpolate(yerel, [0, 90], [0, 0.04], KL);
    return { s: k.s + drift, fx: k.fx, fy: k.fy };
  };
  const yari = (kim: "serkan" | "derya") => {
    const aktif = konusan === kim;
    const sessiz = konusan !== undefined && !aktif;
    return {
      filter: `brightness(${sessiz ? 0.82 : 1})`,
      scale: aktif ? `${1 + 0.006 * Math.sin(f * 1.3)}` : "1",
    };
  };
  // hang-up: Derya's half goes dark, Serkan lowers the phone a little
  const kapan = interpolate(f, [KAPANIS, KAPANIS + 10], [0, 1], KL);
  const indir = interpolate(f, [KAPANIS + 4, VS_SON], [0, 60], { ...KL, easing: Easing.in(Easing.quad) });
  const vsOlcek = spring({ frame: yerel - 6, fps, config: { damping: 9, stiffness: 220 } });
  return (
    <AbsoluteFill style={{ backgroundColor: "#2b0f17" }}>
      <div style={{ position: "absolute", top: -960 * (1 - gir), left: 0, width: 1080, height: 954, overflow: "hidden", ...yari("serkan") }}>
        <div style={{ position: "absolute", inset: 0, translate: `0px ${indir}px` }}>
          <Plan src={P("02a-serkan-telefon.jpg")} oran={1} w={1080} h={1014} kamera={kadraj("serkan")} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 966 + 960 * (1 - gir), left: 0, width: 1080, height: 954, overflow: "hidden", ...yari("derya") }}>
        <div style={{ position: "absolute", inset: 0, filter: `grayscale(${kapan}) brightness(${1 - 0.7 * kapan})` }}>
          <Plan src={P("02b-derya-telefon.jpg")} oran={1} w={1080} h={954} kamera={kadraj("derya")} />
        </div>
        <div
          style={{
            position: "absolute",
            top: 420,
            width: 1080,
            textAlign: "center",
            opacity: kapan,
            fontFamily: BODY_FONT,
            fontSize: 46,
            color: "#f3e6d0",
          }}
        >
          <span style={{ background: "rgba(0,0,0,0.55)", padding: "10px 30px", borderRadius: 999 }}>Arama sonlandı</span>
        </div>
      </div>
      {/* divider and VS badge appear and leave together */}
      <div style={{ position: "absolute", top: 954, left: 540 - 540 * gir, width: 1080 * gir, height: 12, background: "#5a1a2a" }} />
      <div
        style={{
          position: "absolute",
          top: 960 - 62,
          left: 540 - 90,
          width: 180,
          height: 124,
          borderRadius: 34,
          background: "#5a1a2a",
          border: "7px solid #f3e6d0",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#f3e6d0",
          fontFamily: HEADLINE_FONT,
          fontSize: 74,
          letterSpacing: 2,
          scale: `${vsOlcek}`,
          boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        }}
      >
        VS
      </div>
    </AbsoluteFill>
  );
};

/* ---------- dialogue captions ---------- */

const RENK: Record<string, string> = { serkan: "#F2C14E", derya: "#E7A6C4", fikret: "#B9D98C", nihat: "#9CC3F0" };
const AD: Record<string, string> = { serkan: "Serkan", derya: "Derya", fikret: "Fikret", nihat: "Nihat" };
const EKRAN_DISI = new Set([15]); // "Sen attın oğlum." comes from off screen

const Altyazi: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const i = SATIR.findIndex((s) => f >= s.bas && f < s.son + 14);
  if (i < 0) return null;
  const satir = SATIR[i];
  const telefonda = satir.bas < KAPANIS;
  // in the split, a line sits in its speaker's half; elsewhere above the Shorts UI
  const y = telefonda ? (satir.kim === "serkan" ? 600 : 1420) : 1440;
  const ekranDisi = EKRAN_DISI.has(i);
  const t = (f - satir.bas) / fps;
  const gir = interpolate(f - satir.bas, [0, 5], [0, 1], KL);
  return (
    <div
      style={{
        position: "absolute",
        top: y,
        left: 70,
        width: 940,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: gir,
        translate: `0px ${(1 - gir) * 16}px`,
      }}
    >
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 38,
          color: "#1b1b1b",
          background: RENK[satir.kim],
          padding: "4px 22px",
          borderRadius: 999,
          marginBottom: 10,
        }}
      >
        {AD[satir.kim]}
        {ekranDisi ? " (kadraj dışı)" : ""}
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: 34,
          fontFamily: BODY_FONT,
          fontSize: satir.kelimeler.length > 4 ? 68 : 80,
          lineHeight: 1.12,
          WebkitTextStroke: "13px #111111",
          paintOrder: "stroke fill",
          textShadow: "0 8px 0 rgba(0,0,0,0.25)",
          fontStyle: ekranDisi ? "italic" : "normal",
        }}
      >
        {satir.kelimeler.map(([k, a, b]) => {
          const aktif = t >= a && t < b;
          const yedi = k.toLocaleLowerCase("tr").startsWith("yedi");
          return (
            <span
              key={k + a}
              style={{
                color: aktif ? "#F7C600" : yedi ? "#FF6B5B" : "white",
                scale: aktif ? "1.1" : "1",
                translate: aktif ? "0px -5px" : "0px 0px",
                display: "inline-block",
              }}
            >
              {k}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/* ---------- series title ---------- */

const SeriBasligi: React.FC = () => {
  const f = useCurrentFrame();
  const o = interpolate(f, [4, 14, 78, 92], [0, 1, 1, 0], KL);
  return (
    <div
      style={{
        position: "absolute",
        top: 150,
        left: 0,
        width: 1080,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        opacity: o,
        translate: `0px ${(1 - o) * -20}px`,
      }}
    >
      <div
        style={{
          fontFamily: HEADLINE_FONT,
          fontSize: 120,
          color: "#f6ead4",
          WebkitTextStroke: "12px #3b1520",
          paintOrder: "stroke fill",
          letterSpacing: 3,
          textShadow: "0 10px 0 rgba(0,0,0,0.3)",
        }}
      >
        SON BİR EL
      </div>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontSize: 40,
          color: "#f6ead4",
          background: "rgba(59,21,32,0.85)",
          padding: "6px 26px",
          borderRadius: 999,
          marginTop: 6,
        }}
      >
        Şenler Kıraathanesi
      </div>
    </div>
  );
};

/* ---------- the film ---------- */

export const SonBirElPilot: React.FC = () => {
  const f = useCurrentFrame();
  // the room is always alive; it drops a little while someone speaks so every line is clear
  const konusma = SATIR.some((s) => f >= s.bas - 3 && f < s.son + 3);
  const ambiyans = (konusma ? 0.62 : 1) * interpolate(f, [SON_BIR_EL_PILOT_SURE - 20, SON_BIR_EL_PILOT_SURE], [1, 0], KL);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Sequence name="1 Geniş: çaydan masaya" durationInFrames={VS_BAS}>
        <Plan1Genis />
      </Sequence>
      <Sequence name="2 Telefon VS + kapanış" from={VS_BAS} durationInFrames={VS_SON - VS_BAS}>
        <Plan2Telefon />
      </Sequence>
      <Sequence name="3 Geniş: telefon iner, son el" from={VS_SON} durationInFrames={990 - VS_SON}>
        <Plan3GenisDonus />
      </Sequence>
      <Sequence name="4 Kırmızı 7 sağa gider" from={990} durationInFrames={110}>
        <Plan4TasAtis />
      </Sequence>
      <Sequence name="5 Fikret ve Nihat" from={1100} durationInFrames={140}>
        <Plan5FikretNihat />
      </Sequence>
      <Sequence name="6 Serkan yakın" from={1240} durationInFrames={SON_BIR_EL_PILOT_SURE - 1240}>
        <Plan6SerkanYakin />
      </Sequence>

      <Sequence name="Seri başlığı" durationInFrames={VS_BAS}>
        <SeriBasligi />
      </Sequence>
      <Altyazi />

      {SATIR.map((s, i) => (
        <Audio
          key={s.dosya}
          name={`${String(i + 1).padStart(2, "0")} ${AD[s.kim]}: ${s.kelimeler.map((k) => k[0]).join(" ")}`}
          src={staticFile(s.dosya)}
          from={s.bas}
          volume={s.kim === "derya" ? 0.95 : s.kim === "fikret" && i === 13 ? 0.8 : 0.92}
        />
      ))}

      <Audio name="Kahvehane (canlı)" src={staticFile("sfx/kahvehane-canli.wav")} volume={ambiyans} />
      <Audio name="Telefon titrer" src={staticFile("sfx/telefon-titresim.wav")} from={14} volume={0.55} />
      <Audio name="Telefon titrer 2" src={staticFile("sfx/telefon-titresim.wav")} from={56} volume={0.55} />
      <Audio name="Ekran ikiye bölünür" src={staticFile("sfx/soft-whoosh.wav")} from={VS_BAS - 2} volume={0.45} />
      <Audio name="VS" src={staticFile("sfx/pop.mp3")} from={VS_BAS + 6} volume={0.3} />
      <Audio name="Derya kapatır" src={staticFile("sfx/telefon-kapandi.wav")} from={KAPANIS} volume={0.6} />
      <Audio name="Bölme kapanır" src={staticFile("sfx/pop.mp3")} from={VS_SON - 2} volume={0.3} />
      <Audio name="Telefon yanlığa" src={staticFile("sfx/okey-tas.wav")} from={VS_SON + 18} volume={0.45} />
      <Audio name="Kırmızı 7 masaya" src={staticFile("sfx/okey-tas.wav")} from={1002} volume={0.85} />
      <Audio name="Cengiz ıstakaya alır" src={staticFile("sfx/okey-tas.wav")} from={1078} volume={0.5} />
      <Audio name="Kamera yayı" src={staticFile("sfx/soft-whoosh.wav")} from={1100} volume={0.35} />
      <Audio name="Kuruş düşer" src={staticFile("sfx/hit.mp3")} from={1366} durationInFrames={14} volume={0.3} />
    </AbsoluteFill>
  );
};
