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

// Video #8 "Poşetin Poşeti" (stand-up, Derya; text strategy/standup/metinler-01.md #1), 1080x1920, 30 fps, 33 s.
// Timed to the real voiceover in public/voice/08-standup-poset (each <Audio> starts on its line's first word).
// Lines (start frames): 1 "Poşetleri hep biriktiririm" 4 · 2 "O gün bugün geldi" 106 · 3 "Bütün poşetleri toplayıp" 158 ·
// 4 "Lan, ben bu evde" 340 · 5 punchline 575 (second sentence 642) · laugh 698 · 6 tag 752 · 7 closing reminder 848.
// Layout: logo y 100-195 (left) · stage and Derya · punchline text y 1230-1420 · reminder pills y 1170 · captions y 1340.

const KL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const SATIR = [4, 106, 158, 340, 575, 752, 848] as const;
const SON = 990;

// Derya's walk: arrival frame, stage x, depth (0 back .. 1 front edge), tone, wait (frames) before walking on.
const DERYA: readonly Durak[] = [
  { kare: 0, x: 430, d: 0.55, ton: "sakin", bekle: 96 },
  { kare: 120, x: 530, d: 0.85, ton: "vurgu", bekle: 20 },
  { kare: 190, x: 650, d: 0.6, ton: "heyecan", bekle: 90 },
  { kare: 335, x: 560, d: 0.9, ton: "heyecan", bekle: 200 },
  { kare: 570, x: 660, d: 1, ton: "punchline", bekle: 125 },
  { kare: 740, x: 720, d: 0.4, ton: "kahkaha", bekle: 80 },
  { kare: 850, x: 540, d: 0.8, ton: "sakin" },
];

const KADRAJ: readonly KadrajDurak[] = [
  { kare: 0, kadraj: "orta" },
  { kare: 500, kadraj: "yakin" },
  { kare: 745, kadraj: "orta" },
  { kare: 846, kadraj: "yakin" },
];

// frames in which Derya's mouth moves (the voice lines)
const KONUSUYOR: readonly [number, number][] = [
  [4, 99],
  [106, 151],
  [158, 332],
  [340, 553],
  [575, 695],
  [752, 835],
  [848, 966],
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
  const dev = pop(575);
  return (
    <AbsoluteFill>
      {frame >= 158 && frame < 575 ? (
        <>
          <div style={{ position: "absolute", left: 270, top: 925, scale: String(pop(158)) }}>
            <Poset en={70} />
          </div>
          <div style={{ position: "absolute", left: 335, top: 940, scale: String(pop(340)), opacity: frame >= 340 ? 1 : 0 }}>
            <Poset en={64} />
          </div>
          <div style={{ position: "absolute", left: 392, top: 920, scale: String(pop(360)), opacity: frame >= 360 ? 1 : 0 }}>
            <Poset en={74} />
          </div>
        </>
      ) : null}
      {frame >= 575 ? (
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
  const kahkaha = interpolate(frame, [698, 708, 745, 790], [0, 1, 0.8, 0], KL);
  const odak = kisiDurumu(frame, DERYA).x;
  return (
    <AbsoluteFill style={{ backgroundColor: "#1A0A08" }}>
      <StandupSahnesi kadrajPlan={KADRAJ} kahkaha={kahkaha} odakX={odak}>
        <Posetler />
        <StandupSahneKisi kim="derya" plan={DERYA} boy={620} konusuyor={KONUSUYOR.some(([a, b]) => frame >= a && frame < b)} />
      </StandupSahnesi>

      <Track name="Ekran yazıları">
        <Sequence name="Punchline 1" from={575} durationInFrames={748 - 575}>
          <PunchlineYazisi satir="POŞET İÇİN POŞET ARADIM." ust={1090} />
        </Sequence>
        <Sequence name="Punchline 2" from={642} durationInFrames={748 - 642}>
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
          { text: "Poşetleri", startMs: 133, endMs: 755, timestampMs: null, confidence: null },
          { text: " hep", startMs: 755, endMs: 1003, timestampMs: null, confidence: null },
          { text: " biriktiririm,", startMs: 1003, endMs: 1811, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " bir", startMs: 1811, endMs: 2059, timestampMs: null, confidence: null },
          { text: " gün", startMs: 2059, endMs: 2307, timestampMs: null, confidence: null },
          { text: " lazım", startMs: 2307, endMs: 2680, timestampMs: null, confidence: null },
          { text: " olur", startMs: 2680, endMs: 2991, timestampMs: null, confidence: null },
          { text: " diye.", startMs: 2991, endMs: 3301, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " O", startMs: 3533, endMs: 3699, timestampMs: null, confidence: null },
          { text: " gün", startMs: 3699, endMs: 4029, timestampMs: null, confidence: null },
          { text: " bugün", startMs: 4029, endMs: 4525, timestampMs: null, confidence: null },
          { text: " geldi.", startMs: 4525, endMs: 5021, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Bütün", startMs: 5267, endMs: 5569, timestampMs: null, confidence: null },
          { text: " poşetleri", startMs: 5569, endMs: 6072, timestampMs: null, confidence: null },
          { text: " toplayıp", startMs: 6072, endMs: 6526, timestampMs: null, confidence: null },
          { text: " tek", startMs: 6526, endMs: 6727, timestampMs: null, confidence: null },
          { text: " yere", startMs: 6727, endMs: 6979, timestampMs: null, confidence: null },
          { text: " koyacağım,", startMs: 6979, endMs: 7482, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " düzenli", startMs: 7482, endMs: 7885, timestampMs: null, confidence: null },
          { text: " insan", startMs: 7885, endMs: 8187, timestampMs: null, confidence: null },
          { text: " olacağım.", startMs: 8187, endMs: 8641, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Tek", startMs: 8995, endMs: 9260, timestampMs: null, confidence: null },
          { text: " eksik,", startMs: 9260, endMs: 9658, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " onları", startMs: 9658, endMs: 10122, timestampMs: null, confidence: null },
          { text: " koyacak", startMs: 10122, endMs: 10653, timestampMs: null, confidence: null },
          { text: " poşet.", startMs: 10653, endMs: 11051, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Lan,", startMs: 11333, endMs: 11557, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " ben", startMs: 11557, endMs: 11780, timestampMs: null, confidence: null },
          { text: " bu", startMs: 11780, endMs: 11947, timestampMs: null, confidence: null },
          { text: " evde", startMs: 11947, endMs: 12226, timestampMs: null, confidence: null },
          { text: " ne", startMs: 12226, endMs: 12394, timestampMs: null, confidence: null },
          { text: " kadar", startMs: 12394, endMs: 12729, timestampMs: null, confidence: null },
          { text: " poşet", startMs: 12729, endMs: 13064, timestampMs: null, confidence: null },
          { text: " biriktirmişim!", startMs: 13064, endMs: 13845, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Çekmeceyi", startMs: 13845, endMs: 14403, timestampMs: null, confidence: null },
          { text: " açtım,", startMs: 14403, endMs: 14738, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " balkona", startMs: 14738, endMs: 15185, timestampMs: null, confidence: null },
          { text: " baktım,", startMs: 15185, endMs: 15575, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " dolabın", startMs: 15575, endMs: 16022, timestampMs: null, confidence: null },
          { text: " üstüne", startMs: 16022, endMs: 16413, timestampMs: null, confidence: null },
          { text: " çıktım.", startMs: 16413, endMs: 16803, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Yarım", startMs: 17290, endMs: 17673, timestampMs: null, confidence: null },
          { text: " saat", startMs: 17673, endMs: 17991, timestampMs: null, confidence: null },
          { text: " aradım.", startMs: 17991, endMs: 18437, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Bir", startMs: 25067, endMs: 25373, timestampMs: null, confidence: null },
          { text: " poşet", startMs: 25373, endMs: 25833, timestampMs: null, confidence: null },
          { text: " açtım,", startMs: 25833, endMs: 26293, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " içinden", startMs: 26293, endMs: 26907, timestampMs: null, confidence: null },
          { text: " poşet", startMs: 26907, endMs: 27367, timestampMs: null, confidence: null },
          { text: " çıktı.", startMs: 27367, endMs: 27827, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Beğen,", startMs: 28267, endMs: 28762, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " yorum", startMs: 28962, endMs: 29382, timestampMs: null, confidence: null },
          { text: " yap,", startMs: 29382, endMs: 29663, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " abone", startMs: 29663, endMs: 30083, timestampMs: null, confidence: null },
          { text: " ol.", startMs: 30083, endMs: 30294, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Bir", startMs: 30766, endMs: 31015, timestampMs: null, confidence: null },
          { text: " gün", startMs: 31015, endMs: 31265, timestampMs: null, confidence: null },
          { text: " lazım", startMs: 31265, endMs: 31640, timestampMs: null, confidence: null },
          { text: " olur.", startMs: 31640, endMs: 31952, timestampMs: null, confidence: null, pageBreakAfter: true },
        ]}
      />

      <LogoBadge name="Logo" durationInFrames={SON} style={{ position: "absolute", top: 100, left: 80 }} />

      <Track name="Seslendirme">
        <Audio name="1 Poşetleri hep biriktiririm" src={staticFile("voice/08-standup-poset/01-derya.mp3")} volume={0.9} from={SATIR[0]} />
        <Audio name="2 O gün bugün geldi" src={staticFile("voice/08-standup-poset/02-derya.mp3")} volume={0.9} from={SATIR[1]} />
        <Audio name="3 Bütün poşetleri toplayıp" src={staticFile("voice/08-standup-poset/03-derya.mp3")} volume={0.9} from={SATIR[2]} />
        <Audio name="4 Lan, ben bu evde" src={staticFile("voice/08-standup-poset/04-derya.mp3")} volume={0.9} from={SATIR[3]} />
        <Audio name="5 Punchline" src={staticFile("voice/08-standup-poset/05-derya.mp3")} volume={0.95} from={SATIR[4]} />
        <Audio name="6 Tag" src={staticFile("voice/08-standup-poset/06-derya.mp3")} volume={0.9} from={SATIR[5]} />
        <Audio name="7 Kapanış" src={staticFile("voice/08-standup-poset/07-derya.mp3")} volume={0.95} from={SATIR[6]} />
      </Track>

      <Track name="Ses efektleri">
        <Audio name="Kulüp uğultusu" src={staticFile("sfx/salon-ugultu.wav")} loop volume={0.1} />
        <Audio name="İlk poşet" src={staticFile("sfx/pop.mp3")} from={158} volume={0.3} />
        <Audio name="Poşetler çoğalıyor" src={staticFile("sfx/pop.mp3")} from={340} volume={0.3} />
        <Audio name="Dev poşet belirir" src={staticFile("sfx/pop.mp3")} from={575} volume={0.45} />
        <Audio name="Seyirci kahkahası" src={staticFile("sfx/seyirci-kahkaha.wav")} from={699} volume={0.7} />
        <Audio name="Beğen" src={staticFile("sfx/pop.mp3")} from={SATIR[6]} volume={0.3} />
        <Audio name="Yorum" src={staticFile("sfx/pop.mp3")} from={SATIR[6] + 18} volume={0.3} />
        <Audio name="Abone ol" src={staticFile("sfx/pop.mp3")} from={SATIR[6] + 40} volume={0.35} />
        <Audio name="Zil" src={staticFile("sfx/bildirim.wav")} from={SATIR[6] + 58} volume={0.4} />
      </Track>
    </AbsoluteFill>
  );
};
