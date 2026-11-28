import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT } from "./fonts";
import { KIRMIZI, MUREKKEP, SARI } from "./karakterler/animasyon";

// The closing reminder of every stand-up video: LIKE, COMMENT, SUBSCRIBE pills (and the bell) pop in one after the
// other. Put it in a <Sequence> that starts when the performer says the line: frame 0 = the line's first word.
// Icons are drawn here (no emoji fonts needed). Layout: centred, y 1160-1290 above the captions.

const KL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Beğen: React.FC = () => (
  <svg width={52} height={52} viewBox="0 0 52 52">
    <path
      d="M 10 24 L 18 24 L 18 46 L 10 46 Z M 20 24 L 28 8 Q 34 8 33 16 L 32 22 L 44 22 Q 48 24 46 30 L 43 42 Q 42 46 38 46 L 20 46 Z"
      fill="white"
      stroke={MUREKKEP}
      strokeWidth={4}
      strokeLinejoin="round"
    />
  </svg>
);

const Yorum: React.FC = () => (
  <svg width={52} height={52} viewBox="0 0 52 52">
    <path
      d="M 6 10 Q 6 6 10 6 L 42 6 Q 46 6 46 10 L 46 30 Q 46 34 42 34 L 24 34 L 12 46 L 14 34 L 10 34 Q 6 34 6 30 Z"
      fill="white"
      stroke={MUREKKEP}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <path d="M 14 16 L 38 16 M 14 24 L 30 24" stroke={MUREKKEP} strokeWidth={4} strokeLinecap="round" />
  </svg>
);

const Zil: React.FC<{ readonly salla: number }> = ({ salla }) => (
  <svg width={52} height={52} viewBox="0 0 52 52" style={{ transformOrigin: "26px 8px", transform: `rotate(${salla}deg)` }}>
    <path
      d="M 26 6 Q 14 6 14 22 L 14 30 L 8 38 L 44 38 L 38 30 L 38 22 Q 38 6 26 6 Z"
      fill={SARI}
      stroke={MUREKKEP}
      strokeWidth={4}
      strokeLinejoin="round"
    />
    <circle cx={26} cy={44} r={5} fill={SARI} stroke={MUREKKEP} strokeWidth={4} />
  </svg>
);

type Hap = { readonly etiket: string; readonly renk: string; readonly giris: number; readonly ikon: React.ReactNode };

export const AboneHatirlatma: React.FC<{ readonly alt?: string }> = ({ alt }) => {
  const frame = useCurrentFrame();
  // pills pop in on "Beğen", "yorum yap", "abone ol" (frames after the line's first word)
  const salla = Math.sin(frame * 0.9) * 14 * interpolate(frame, [60, 75], [1, 0], KL) * interpolate(frame, [58, 59], [0, 1], KL);
  const haplar: Hap[] = [
    { etiket: "BEĞEN", renk: "#2F66E0", giris: 0, ikon: <Beğen /> },
    { etiket: "YORUM YAP", renk: "#14A56B", giris: 18, ikon: <Yorum /> },
    { etiket: "ABONE OL", renk: KIRMIZI, giris: 40, ikon: <Zil salla={salla} /> },
  ];
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 1170, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
      <div style={{ display: "flex", gap: 16 }}>
        {haplar.map((h) => {
          const t = interpolate(frame, [h.giris, h.giris + 12], [0, 1], { ...KL, easing: Easing.out(Easing.back(2)) });
          return (
            <div
              key={h.etiket}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 22px 10px 14px",
                borderRadius: 999,
                background: h.renk,
                border: `5px solid ${MUREKKEP}`,
                boxShadow: `0 6px 0 ${MUREKKEP}`,
                fontFamily: BODY_FONT,
                fontWeight: 700,
                fontSize: 36,
                color: "white",
                opacity: t,
                transform: `scale(${t}) translateY(${(1 - t) * 30}px)`,
              }}
            >
              {h.ikon}
              {h.etiket}
            </div>
          );
        })}
      </div>
      {alt ? (
        <div
          style={{
            fontFamily: BODY_FONT,
            fontWeight: 700,
            fontSize: 44,
            color: "white",
            WebkitTextStroke: "10px #111111",
            paintOrder: "stroke fill",
            opacity: interpolate(frame, [74, 86], [0, 1], KL),
          }}
        >
          {alt}
        </div>
      ) : null}
    </div>
  );
};
