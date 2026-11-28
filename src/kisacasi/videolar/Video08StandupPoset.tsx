import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, interpolate, Sequence, staticFile, Track, useCurrentFrame } from "remotion";
import "../fonts";
import { BODY_FONT } from "../fonts";
import { AboneHatirlatma } from "../AboneHatirlatma";
import { MUREKKEP, SARI } from "../karakterler/animasyon";
import { StandupSahneKisi, kisiDurumu, type Durak } from "../karakterler/StandupSahneKisi";
import { LogoBadge } from "../LogoBadge";
import { ShortsCaptions } from "../ShortsCaptions";
import { StandupSahnesi, type KadrajDurak } from "../StandupSahnesi";

// Video #8 "Poşetin Poşeti" (stand-up, Derya; text strategy/standup/metinler-01.md #1), 1080x1920, 30 fps, about 44 s (Gemini TTS voice with acting directions).
// Timed to the real voiceover in public/voice/08-standup-poset (each <Audio> starts on its line's first word).
// Lines (start frames): 1 "Poşetleri hep biriktiririm" 4 · 2 "O gün bugün geldi" 106 · 3 "Bütün poşetleri toplayıp" 158 ·
// 4 "Lan, ben bu evde" 340 · 5 punchline 575 (second sentence 642) · laugh 698 · 6 tag 752 · 7 closing reminder 848.
// Layout: logo y 100-195 (left) · stage and Derya · punchline text y 1230-1420 · reminder pills y 1170 · captions y 1340.

const KL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const SATIR = [4, 130, 201, 474, 761, 1001, 1153] as const;
const SON = 1335;
const PUNCH2 = 832; // the second punchline sentence starts here
const LAUGH = 943; // Derya laughs at her own joke (and the audience)

// Derya's walk: arrival frame, stage x, depth (0 back .. 1 front edge), tone, wait (frames) before walking on.
const DERYA: readonly Durak[] = [
  { kare: 0, x: 430, d: 0.55, ton: "sakin", bekle: 112 },
  { kare: 124, x: 530, d: 0.85, ton: "vurgu", bekle: 57 },
  { kare: 241, x: 650, d: 0.6, ton: "heyecan", bekle: 133 },
  { kare: 529, x: 560, d: 0.9, ton: "heyecan", bekle: 167 },
  { kare: 753, x: 660, d: 1, ton: "punchline", bekle: 184 },
  { kare: 951, x: 720, d: 0.4, ton: "kahkaha", bekle: 36 },
  { kare: 995, x: 700, d: 0.5, ton: "sakin", bekle: 144 },
  { kare: 1165, x: 540, d: 0.8, ton: "sakin" },
];

const KADRAJ: readonly KadrajDurak[] = [
  { kare: 0, kadraj: "orta" },
  { kare: 681, kadraj: "yakin" },
  { kare: 1003, kadraj: "orta" },
  { kare: 1151, kadraj: "yakin" },
];

// frames in which Derya's mouth moves (the voice lines)
const KONUSUYOR: readonly [number, number][] = [
  [4, 120],
  [130, 191],
  [201, 464],
  [474, 751],
  [761, 937],
  [1001, 1139],
  [1153, 1313],
];

const Poset: React.FC<{ readonly en: number; readonly ic?: boolean }> = ({ en, ic = false }) => {
  const h = en * 1.15;
  return (
    <svg width={en} height={h} viewBox="0 0 100 115" style={{ overflow: "visible" }}>
      <path d="M 30 22 Q 30 -2 42 4 M 70 22 Q 70 -2 58 4" stroke={MUREKKEP} strokeWidth={4} fill="none" strokeLinecap="round" />
      <path
        d="M 22 20 L 78 20 Q 92 30 94 62 Q 96 100 88 110 L 12 110 Q 4 100 6 62 Q 8 30 22 20 Z"
        fill="rgba(250,250,245,0.82)"
        stroke={MUREKKEP}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path d="M 24 40 Q 30 70 22 96 M 76 36 Q 70 66 78 92" stroke="rgba(120,120,120,0.35)" strokeWidth={3} fill="none" />
      {ic ? (
        <g>
          {[
            [30, 62, 0.36],
            [60, 70, 0.34],
            [44, 86, 0.3],
          ].map(([x, y, s]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
              <path d="M 10 10 Q 10 -6 20 -2 M 50 10 Q 50 -6 40 -2" stroke={MUREKKEP} strokeWidth={6} fill="none" strokeLinecap="round" />
              <path d="M 4 10 L 56 10 Q 66 30 64 60 L -2 60 Q -4 30 4 10 Z" fill="rgba(250,250,245,0.95)" stroke={MUREKKEP} strokeWidth={6} />
            </g>
          ))}
        </g>
      ) : null}
    </svg>
  );
};

/** Bags on the stage: one when she starts collecting, three while she searches, one huge bag full of bags at the punchline. */
const Posetler: React.FC = () => {
  const frame = useCurrentFrame();
  const pop = (s: number) => interpolate(frame, [s, s + 10], [0, 1], { ...KL, easing: Easing.out(Easing.back(2)) });
  const dev = pop(SATIR[4]);
  return (
    <AbsoluteFill>
      {frame >= SATIR[2] && frame < SATIR[4] ? (
        <>
          <div style={{ position: "absolute", left: 270, top: 925, scale: String(pop(SATIR[2])) }}>
            <Poset en={70} />
          </div>
          <div style={{ position: "absolute", left: 335, top: 940, scale: String(pop(SATIR[3])), opacity: frame >= SATIR[3] ? 1 : 0 }}>
            <Poset en={64} />
          </div>
          <div style={{ position: "absolute", left: 392, top: 920, scale: String(pop(SATIR[3] + 20)), opacity: frame >= SATIR[3] + 20 ? 1 : 0 }}>
            <Poset en={74} />
          </div>
        </>
      ) : null}
      {frame >= SATIR[4] ? (
        <div style={{ position: "absolute", left: 300, top: 735, scale: String(dev), transformOrigin: "50% 100%" }}>
          <Poset en={280} ic />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

const PunchlineYazisi: React.FC<{ readonly satir: string; readonly ust: number }> = ({ satir, ust }) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, 8], [0, 1], { ...KL, easing: Easing.out(Easing.back(2.2)) });
  return (
    <div
      style={{
        position: "absolute",
        top: ust,
        left: 60,
        width: 960,
        textAlign: "center",
        fontFamily: BODY_FONT,
        fontWeight: 700,
        fontSize: 78,
        lineHeight: 1.05,
        color: SARI,
        WebkitTextStroke: "14px #111111",
        paintOrder: "stroke fill",
        textShadow: "0 8px 0 rgba(0,0,0,0.3)",
        opacity: t,
        transform: `scale(${0.7 + 0.3 * t})`,
      }}
    >
      {satir}
    </div>
  );
};

export const Video08StandupPoset: React.FC = () => {
  const frame = useCurrentFrame();
  const kahkaha = interpolate(frame, [LAUGH, LAUGH + 10, LAUGH + 50, LAUGH + 90], [0, 1, 0.8, 0], KL);
  const odak = kisiDurumu(frame, DERYA).x;
  return (
    <AbsoluteFill style={{ backgroundColor: "#1A0A08" }}>
      <StandupSahnesi kadrajPlan={KADRAJ} kahkaha={kahkaha} odakX={odak}>
        <Posetler />
        <StandupSahneKisi kim="derya" plan={DERYA} boy={620} konusuyor={KONUSUYOR.some(([a, b]) => frame >= a && frame < b)} />
      </StandupSahnesi>

      <Track name="Ekran yazıları">
        <Sequence name="Punchline 1" from={SATIR[4]} durationInFrames={SATIR[5] - SATIR[4]}>
          <PunchlineYazisi satir="POŞET İÇİN POŞET ARADIM." ust={1090} />
        </Sequence>
        <Sequence name="Punchline 2" from={PUNCH2} durationInFrames={SATIR[5] - PUNCH2}>
          <PunchlineYazisi satir="HEPSİ POŞETİN İÇİNDEYDİ." ust={1260} />
        </Sequence>
      </Track>

      <Sequence name="Kapanış: beğen, yorum yap, abone ol" from={SATIR[6]} durationInFrames={SON - SATIR[6]}>
        <AboneHatirlatma />
      </Sequence>

      <ShortsCaptions
        name="Altyazı"
        durationInFrames={SON}
        beklemeMs={500}
        birlestirmeMs={1100}
        style={{ position: "absolute", top: 1340, left: 90, width: 900, fontSize: 66, columnGap: 28, wordSpacing: 10 }}
        captions={[
          { text: "Poşetleri", startMs: 133, endMs: 746, timestampMs: null, confidence: null },
          { text: " hep", startMs: 746, endMs: 1182, timestampMs: null, confidence: null },
          { text: " biriktiririm,", startMs: 1182, endMs: 2341, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " bir", startMs: 2341, endMs: 2586, timestampMs: null, confidence: null },
          { text: " gün", startMs: 2586, endMs: 2831, timestampMs: null, confidence: null },
          { text: " lazım", startMs: 2831, endMs: 3198, timestampMs: null, confidence: null },
          { text: " olur", startMs: 3198, endMs: 3504, timestampMs: null, confidence: null },
          { text: " diye.", startMs: 3504, endMs: 3997, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " O", startMs: 4333, endMs: 4534, timestampMs: null, confidence: null },
          { text: " gün", startMs: 4534, endMs: 4935, timestampMs: null, confidence: null },
          { text: " bugün", startMs: 4935, endMs: 5537, timestampMs: null, confidence: null },
          { text: " geldi.", startMs: 5537, endMs: 6349, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Bütün", startMs: 6700, endMs: 7154, timestampMs: null, confidence: null },
          { text: " poşetleri", startMs: 7154, endMs: 7912, timestampMs: null, confidence: null },
          { text: " toplayıp", startMs: 7912, endMs: 8594, timestampMs: null, confidence: null },
          { text: " tek", startMs: 8594, endMs: 8897, timestampMs: null, confidence: null },
          { text: " yere", startMs: 8897, endMs: 9275, timestampMs: null, confidence: null },
          { text: " koyacağım,", startMs: 9275, endMs: 10226, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " düzenli", startMs: 10226, endMs: 10832, timestampMs: null, confidence: null },
          { text: " insan", startMs: 10832, endMs: 11287, timestampMs: null, confidence: null },
          { text: " olacağım.", startMs: 11287, endMs: 12466, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Tek", startMs: 12466, endMs: 12769, timestampMs: null, confidence: null },
          { text: " eksik,", startMs: 12769, endMs: 13576, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " onları", startMs: 13576, endMs: 14106, timestampMs: null, confidence: null },
          { text: " koyacak", startMs: 14106, endMs: 14712, timestampMs: null, confidence: null },
          { text: " poşet.", startMs: 14712, endMs: 15436, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Lan,", startMs: 15800, endMs: 16072, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " ben", startMs: 16072, endMs: 16343, timestampMs: null, confidence: null },
          { text: " bu", startMs: 16343, endMs: 17205, timestampMs: null, confidence: null },
          { text: " evde", startMs: 17205, endMs: 17544, timestampMs: null, confidence: null },
          { text: " ne", startMs: 17544, endMs: 17748, timestampMs: null, confidence: null },
          { text: " kadar", startMs: 17748, endMs: 18155, timestampMs: null, confidence: null },
          { text: " poşet", startMs: 18155, endMs: 18563, timestampMs: null, confidence: null },
          { text: " biriktirmişim!", startMs: 18563, endMs: 20038, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Çekmeceyi", startMs: 20038, endMs: 20717, timestampMs: null, confidence: null },
          { text: " açtım,", startMs: 20717, endMs: 21124, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " balkona", startMs: 21124, endMs: 21667, timestampMs: null, confidence: null },
          { text: " baktım,", startMs: 21667, endMs: 22142, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " dolabın", startMs: 22142, endMs: 22685, timestampMs: null, confidence: null },
          { text: " üstüne", startMs: 22685, endMs: 23161, timestampMs: null, confidence: null },
          { text: " çıktım.", startMs: 23161, endMs: 23636, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Yarım", startMs: 23636, endMs: 24043, timestampMs: null, confidence: null },
          { text: " saat", startMs: 24043, endMs: 24383, timestampMs: null, confidence: null },
          { text: " aradım.", startMs: 24383, endMs: 25016, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Bir", startMs: 33367, endMs: 33787, timestampMs: null, confidence: null },
          { text: " poşet", startMs: 33787, endMs: 34418, timestampMs: null, confidence: null },
          { text: " açtım,", startMs: 34418, endMs: 35256, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " içinden", startMs: 35256, endMs: 36451, timestampMs: null, confidence: null },
          { text: " poşet", startMs: 36451, endMs: 37082, timestampMs: null, confidence: null },
          { text: " çıktı.", startMs: 37082, endMs: 37951, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Beğen,", startMs: 38433, endMs: 38861, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " yorum", startMs: 38861, endMs: 39521, timestampMs: null, confidence: null },
          { text: " yap,", startMs: 39521, endMs: 39806, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " abone", startMs: 39806, endMs: 40441, timestampMs: null, confidence: null },
          { text: " ol.", startMs: 40441, endMs: 40655, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Bir", startMs: 40655, endMs: 42305, timestampMs: null, confidence: null },
          { text: " gün", startMs: 42305, endMs: 42590, timestampMs: null, confidence: null },
          { text: " lazım", startMs: 42590, endMs: 43018, timestampMs: null, confidence: null },
          { text: " olur.", startMs: 43018, endMs: 43737, timestampMs: null, confidence: null, pageBreakAfter: true },
        ]}
      />

      <LogoBadge name="Logo" durationInFrames={SON} style={{ position: "absolute", top: 100, left: 80 }} />

      <Track name="Seslendirme">
        <Audio name="1 Poşetleri hep biriktiririm" src={staticFile("voice/08-gemini-deneme/01-derya.mp3")} volume={0.9} from={SATIR[0]} />
        <Audio name="2 O gün bugün geldi" src={staticFile("voice/08-gemini-deneme/02-derya.mp3")} volume={0.9} from={SATIR[1]} />
        <Audio name="3 Bütün poşetleri toplayıp" src={staticFile("voice/08-gemini-deneme/03-derya.mp3")} volume={0.9} from={SATIR[2]} />
        <Audio name="4 Lan, ben bu evde" src={staticFile("voice/08-gemini-deneme/04-derya.mp3")} volume={0.9} from={SATIR[3]} />
        <Audio name="5 Punchline" src={staticFile("voice/08-gemini-deneme/05-derya.mp3")} volume={0.95} from={SATIR[4]} />
        <Audio name="6 Tag" src={staticFile("voice/08-gemini-deneme/06-derya.mp3")} volume={0.9} from={SATIR[5]} />
        <Audio name="7 Kapanış" src={staticFile("voice/08-gemini-deneme/07-derya.mp3")} volume={0.95} from={SATIR[6]} />
      </Track>

      <Track name="Ses efektleri">
        <Audio name="Kulüp uğultusu" src={staticFile("sfx/salon-ugultu.wav")} loop volume={0.1} />
        <Audio name="İlk poşet" src={staticFile("sfx/pop.mp3")} from={SATIR[2]} volume={0.3} />
        <Audio name="Poşetler çoğalıyor" src={staticFile("sfx/pop.mp3")} from={SATIR[3]} volume={0.3} />
        <Audio name="Dev poşet belirir" src={staticFile("sfx/pop.mp3")} from={SATIR[4]} volume={0.45} />
        <Audio name="Seyirci kahkahası" src={staticFile("sfx/seyirci-kahkaha.wav")} from={LAUGH + 1} volume={0.7} />
        <Audio name="Beğen" src={staticFile("sfx/pop.mp3")} from={SATIR[6]} volume={0.3} />
        <Audio name="Yorum" src={staticFile("sfx/pop.mp3")} from={SATIR[6] + 18} volume={0.3} />
        <Audio name="Abone ol" src={staticFile("sfx/pop.mp3")} from={SATIR[6] + 40} volume={0.35} />
        <Audio name="Zil" src={staticFile("sfx/bildirim.wav")} from={SATIR[6] + 58} volume={0.4} />
      </Track>
    </AbsoluteFill>
  );
};
