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

// "Son Bir El" pilot, Şenler Kıraathanesi. 1080x1920, 30 fps, 25.4 s.
// Shot plan: seriler/son-bir-el/referans/Çekim planı/Pilot - Kamera ve devamlılık.txt.
// Series rules (layout, tile counts, voices, camera): .claude/skills/son-bir-el/SKILL.md.
// Stills: public/son-bir-el/pilot/ (made with scripts/gorsel.py, prompts in seriler/son-bir-el/istemler/).
//
// Shots (frame / s): 1 wide, tea glass -> table, phone buzzes 0 / 0.0 · 2 phone split, Serkan above, Derya
// below, VS in the middle 90 / 3.0 · 3 back to the wide, phone goes down 270 / 9.0 · 4 over Serkan's right
// shoulder, the red 7 goes right and Cengiz takes it 360 / 12.0 · 5 arc round the table, Fikret whispers to
// Nihat 480 / 16.0 · 6 push in on Serkan, "Kim attı?" / "Sen attın oğlum." 630 / 21.0 · cut 762 / 25.4.

export const SON_BIR_EL_PILOT_SURE = 762;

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
        style={{
          position: "absolute",
          left,
          top,
          width: iw,
          height: ih,
          rotate: `${kamera.r ?? 0}deg`,
          filter: filtre,
        }}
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
  const s = anahtar(f, [[0, 1.75], [70, 1.08], [90, 1.06]]);
  const fx = anahtar(f, [[0, 0.16], [70, 0.47], [90, 0.48]]);
  const fy = anahtar(f, [[0, 0.83], [70, 0.52], [90, 0.5]]);
  return <Plan src={P("01-genis.jpg")} oran={DIKEY} kamera={{ s, fx, fy }} filtre={ISIT} />;
};

const Plan3GenisDonus: React.FC = () => {
  const f = useCurrentFrame();
  // a second, slightly lower framing of the room: Serkan puts the phone back on the same side table
  const s = anahtar(f, [[0, 1.22], [90, 1.14]]);
  const fx = anahtar(f, [[0, 0.3], [90, 0.42]]);
  const fy = anahtar(f, [[0, 0.68], [90, 0.6]]);
  return <Plan src={P("01-genis.jpg")} oran={DIKEY} kamera={{ s, fx, fy }} filtre={ISIT} />;
};

const Plan4TasAtis: React.FC = () => {
  const f = useCurrentFrame();
  // one move: from Serkan's hand and the red 7 up to Cengiz's reaching hand
  const s = anahtar(f, [[0, 1.75], [24, 1.65], [90, 1.42], [120, 1.4]]);
  const fx = anahtar(f, [[0, 0.82], [90, 0.8], [120, 0.78]]);
  const fy = anahtar(f, [[0, 0.8], [24, 0.74], [90, 0.55], [120, 0.52]]);
  return <Plan src={P("04-tas-atis.jpg")} oran={DIKEY} kamera={{ s, fx, fy }} />;
};

const Plan5FikretNihat: React.FC = () => {
  const f = useCurrentFrame();
  // a short arc round the table: the camera slides and turns, a chair back whips past in the foreground
  const s = anahtar(f, [[0, 1.36], [34, 1.2], [150, 1.24]]);
  const fx = anahtar(f, [[0, 0.36], [34, 0.55], [150, 0.57]]);
  const fy = anahtar(f, [[0, 0.4], [34, 0.37], [150, 0.37]]);
  const r = anahtar(f, [[0, -2.5], [34, 0], [150, 0.4]]);
  // the reaction: hold, then a small push on the two faces after the line
  const tepki = anahtar(f, [[95, 0], [110, 0.06]]);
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
  const s = anahtar(f, [[0, 1.12], [100, 1.32]]);
  // after "Sen attın oğlum." the camera snaps onto his face as the penny drops
  const vur = anahtar(f, [[107, 0], [113, 0.38]], Easing.out(Easing.cubic));
  const fy = anahtar(f, [[0, 0.42], [100, 0.38], [113, 0.33]]);
  return <Plan src={P("06-serkan-yakin.jpg")} oran={DIKEY} kamera={{ s: s + vur, fx: 0.63, fy }} />;
};

/* ---------- shot 2: the phone split ---------- */

const KONUSMA: { kim: "derya" | "serkan"; bas: number; son: number }[] = [
  { kim: "derya", bas: 15, son: 43 },
  { kim: "serkan", bas: 60, son: 101 },
  { kim: "derya", bas: 120, son: 164 },
];

const Plan2Telefon: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const gir = spring({ frame: f, fps, config: { damping: 18, stiffness: 160 } });
  const konusan = KONUSMA.find((k) => f >= k.bas - 4 && f < k.son + 6)?.kim;
  const yari = (kim: "derya" | "serkan") => {
    const aktif = konusan === kim;
    const sessiz = konusan !== undefined && !aktif;
    return {
      filter: `brightness(${sessiz ? 0.8 : 1})`,
      scale: aktif ? `${1 + 0.006 * Math.sin(f * 1.3)}` : "1",
    };
  };
  const s = anahtar(f, [[0, 1.08], [180, 1.18]], Easing.linear);
  const vsOlcek = spring({ frame: f - 6, fps, config: { damping: 9, stiffness: 220 } });
  return (
    <AbsoluteFill style={{ backgroundColor: "#2b0f17" }}>
      <div style={{ position: "absolute", top: -960 * (1 - gir), left: 0, width: 1080, height: 954, overflow: "hidden", ...yari("serkan") }}>
        <Plan src={P("02a-serkan-telefon.jpg")} oran={1} w={1080} h={954} kamera={{ s, fx: 0.42, fy: 0.42 }} />
      </div>
      <div style={{ position: "absolute", top: 966 + 960 * (1 - gir), left: 0, width: 1080, height: 954, overflow: "hidden", ...yari("derya") }}>
        <Plan src={P("02b-derya-telefon.jpg")} oran={1} w={1080} h={954} kamera={{ s, fx: 0.55, fy: 0.4 }} />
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

type Satir = {
  kim: string;
  renk: string;
  bas: number; // frame the audio starts
  kelimeler: [string, number, number][]; // word, start s, end s
  ekranDisi?: boolean;
  y: number;
};

const SATIRLAR: Satir[] = [
  { kim: "Derya", renk: "#E7A6C4", bas: 105, kelimeler: [["Çıktın", 0, 0.638], ["mı?", 0.638, 0.912]], y: 1500 },
  { kim: "Serkan", renk: "#F2C14E", bas: 150, kelimeler: [["Montum", 0, 0.627], ["üstümde.", 0.627, 1.344]], y: 640 },
  { kim: "Derya", renk: "#E7A6C4", bas: 210, kelimeler: [["Onu", 0, 0.443], ["sormadım.", 0.443, 1.44]], y: 1500 },
  { kim: "Fikret", renk: "#B9D98C", bas: 525, kelimeler: [["Salak,", 0, 0.601], ["okeyi", 0.601, 1.203], ["attı.", 1.203, 1.704]], y: 1440 },
  { kim: "Serkan", renk: "#F2C14E", bas: 662, kelimeler: [["Kim", 0, 0.363], ["attı?", 0.363, 0.816]], y: 1440 },
  { kim: "Fikret", renk: "#B9D98C", bas: 700, kelimeler: [["Sen", 0, 0.3], ["attın", 0.3, 0.75], ["oğlum.", 0.75, 1.2]], ekranDisi: true, y: 1440 },
];

const Altyazi: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const satir = SATIRLAR.find((s) => {
    const son = s.bas + Math.ceil(s.kelimeler[s.kelimeler.length - 1][2] * fps);
    return f >= s.bas && f < son + 14;
  });
  if (!satir) return null;
  const t = (f - satir.bas) / fps;
  const gir = interpolate(f - satir.bas, [0, 5], [0, 1], KL);
  return (
    <div
      style={{
        position: "absolute",
        top: satir.y,
        left: 90,
        width: 900,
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
          background: satir.renk,
          padding: "4px 22px",
          borderRadius: 999,
          marginBottom: 10,
        }}
      >
        {satir.kim}
        {satir.ekranDisi ? " (kadraj dışı)" : ""}
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: 40,
          fontFamily: BODY_FONT,
          fontSize: 82,
          lineHeight: 1.1,
          WebkitTextStroke: "13px #111111",
          paintOrder: "stroke fill",
          textShadow: "0 8px 0 rgba(0,0,0,0.25)",
          fontStyle: satir.ekranDisi ? "italic" : "normal",
        }}
      >
        {satir.kelimeler.map(([k, a, b]) => {
          const aktif = t >= a && t < b;
          return (
            <span
              key={k + a}
              style={{
                color: aktif ? "#F7C600" : "white",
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
  const o = interpolate(f, [4, 14, 72, 86], [0, 1, 1, 0], KL);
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
  // the room murmur ducks while the phone call is on screen
  const ambiyans = interpolate(f, [86, 100, 262, 276], [0.32, 0.14, 0.14, 0.32], KL);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Sequence name="1 Geniş: çaydan masaya" durationInFrames={90}>
        <Plan1Genis />
      </Sequence>
      <Sequence name="2 Telefon VS" from={90} durationInFrames={180}>
        <Plan2Telefon />
      </Sequence>
      <Sequence name="3 Geniş: telefon iner" from={270} durationInFrames={90}>
        <Plan3GenisDonus />
      </Sequence>
      <Sequence name="4 Kırmızı 7 sağa gider" from={360} durationInFrames={120}>
        <Plan4TasAtis />
      </Sequence>
      <Sequence name="5 Fikret ve Nihat" from={480} durationInFrames={150}>
        <Plan5FikretNihat />
      </Sequence>
      <Sequence name="6 Serkan yakın" from={630} durationInFrames={SON_BIR_EL_PILOT_SURE - 630}>
        <Plan6SerkanYakin />
      </Sequence>

      <Sequence name="Seri başlığı" durationInFrames={90}>
        <SeriBasligi />
      </Sequence>
      <Altyazi />

      {/* voices */}
      <Audio name="Derya: Çıktın mı?" src={staticFile("voice/son-bir-el-pilot/01-derya-tel.mp3")} from={105} volume={0.95} />
      <Audio name="Serkan: Montum üstümde." src={staticFile("voice/son-bir-el-pilot/02-serkan.mp3")} from={150} volume={0.9} />
      <Audio name="Derya: Onu sormadım." src={staticFile("voice/son-bir-el-pilot/03-derya-tel.mp3")} from={210} volume={0.95} />
      <Audio name="Fikret: Salak, okeyi attı." src={staticFile("voice/son-bir-el-pilot/04-fikret.mp3")} from={525} volume={0.8} />
      <Audio name="Serkan: Kim attı?" src={staticFile("voice/son-bir-el-pilot/05-serkan.mp3")} from={662} volume={0.9} />
      <Audio name="Fikret: Sen attın oğlum." src={staticFile("voice/son-bir-el-pilot/06-fikret.mp3")} from={700} volume={0.9} />

      {/* room and effects */}
      <Audio name="Kahvehane uğultusu" src={staticFile("sfx/kahvehane-ambiyans.wav")} volume={ambiyans} loop />
      <Audio name="Telefon titrer" src={staticFile("sfx/telefon-titresim.wav")} from={14} volume={0.5} />
      <Audio name="Ekran ikiye bölünür" src={staticFile("sfx/soft-whoosh.wav")} from={88} volume={0.45} />
      <Audio name="VS" src={staticFile("sfx/pop.mp3")} from={96} volume={0.3} />
      <Audio name="Telefon kapanır" src={staticFile("sfx/pop.mp3")} from={268} volume={0.3} />
      <Audio name="Telefon yanlığa" src={staticFile("sfx/okey-tas.wav")} from={300} volume={0.35} />
      <Audio name="Kırmızı 7 masaya" src={staticFile("sfx/okey-tas.wav")} from={372} volume={0.8} />
      <Audio name="Cengiz ıstakaya alır" src={staticFile("sfx/okey-tas.wav")} from={452} volume={0.45} />
      <Audio name="Kamera yayı" src={staticFile("sfx/soft-whoosh.wav")} from={480} volume={0.35} />
      <Audio name="Kuruş düşer" src={staticFile("sfx/hit.mp3")} from={737} durationInFrames={14} volume={0.3} />
    </AbsoluteFill>
  );
};
