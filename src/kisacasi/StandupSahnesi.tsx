import { useId } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { HEADLINE_FONT } from "./fonts";
import { MUREKKEP } from "./karakterler/animasyon";

// The one and only KISACASI SAHNE comedy club. Every stand-up video uses this same component, so the wall, the neon
// sign, the red leather armchair, stool, water glass and audience never change. Variety comes only from `kadraj` (camera
// closeness), `spot` (where the spotlight sits), `kahkaha` (audience laughter) and who stands on stage.

export type Kadraj = "genis" | "orta" | "yakin";

/** Floor line (y) the characters' feet rest on. */
export const SAHNE_ZEMIN_Y = 1235;
/** Where the red leather armchair is (x). There is never a mic stand: performers always hold the mic. */
export const KOLTUK_X = 800;
/** Where the stool is (x). */
export const TABURE_X = 235;

type Props = {
  readonly kadraj?: Kadraj;
  /** Audience laughter 0..1 (bobbing, leaning back). */
  readonly kahkaha?: number;
  /** Spotlight centre x (default: centre stage); eased, so changing it makes the light drift. */
  readonly spot?: number;
  readonly children?: React.ReactNode;
};

const KADRAJ: Record<Kadraj, { readonly olcek: number; readonly ox: number; readonly oy: number }> = {
  genis: { olcek: 1, ox: 540, oy: 1100 },
  orta: { olcek: 1.28, ox: 540, oy: 900 },
  yakin: { olcek: 1.62, ox: 540, oy: 760 },
};

const DUVAR = "#7A2E22";
const DUVAR_KOYU = "#5A1F17";
const HARC = "#2E100C";

const Seyirci: React.FC<{ readonly frame: number; readonly kahkaha: number }> = ({ frame, kahkaha }) => {
  // [x, head radius, shoulder width, row (0 = back), phase, tone]
  const kisiler: ReadonlyArray<readonly [number, number, number, 0 | 1, number, "kadin" | "erkek"]> = [
    [40, 54, 190, 0, 0.3, "erkek"],
    [210, 52, 180, 0, 1.4, "kadin"],
    [390, 56, 196, 0, 2.2, "erkek"],
    [560, 52, 182, 0, 0.9, "kadin"],
    [730, 55, 192, 0, 2.9, "erkek"],
    [900, 52, 182, 0, 1.9, "kadin"],
    [1050, 54, 190, 0, 0.6, "erkek"],
    [120, 64, 220, 1, 2.5, "kadin"],
    [320, 66, 230, 1, 0.2, "erkek"],
    [540, 64, 224, 1, 1.7, "kadin"],
    [760, 66, 232, 1, 3.1, "erkek"],
    [960, 64, 222, 1, 1.1, "kadin"],
  ];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      {kisiler.map(([x, r, w, sira, faz, tur]) => {
        const sek = kahkaha * Math.abs(Math.sin(frame * 0.32 + faz * 3)) * 22;
        const egim = -kahkaha * 7 * Math.sin(frame * 0.2 + faz);
        const taban = sira === 0 ? 1690 : 1800;
        const y = taban - sek;
        const renk = sira === 0 ? "#241B3A" : "#120E22";
        return (
          <g key={x} transform={`rotate(${egim} ${x} ${y + 120})`}>
            <path
              d={`M ${x - w / 2} 1920 L ${x - w / 2} ${y + 90} Q ${x - w / 2} ${y + 20} ${x} ${y + 20} Q ${x + w / 2} ${y + 20} ${x + w / 2} ${y + 90} L ${x + w / 2} 1920 Z`}
              fill={renk}
            />
            <circle cx={x} cy={y - r * 0.5} r={r} fill={renk} />
            {tur === "kadin" ? (
              <path
                d={`M ${x - r} ${y - r * 0.4} Q ${x - r - 24} ${y + 70} ${x - r + 8} ${y + 80} L ${x - r + 20} ${y - r * 0.2} Z M ${x + r} ${y - r * 0.4} Q ${x + r + 24} ${y + 70} ${x + r - 8} ${y + 80} L ${x + r - 20} ${y - r * 0.2} Z`}
                fill={renk}
              />
            ) : null}
            {kahkaha > 0.45 ? (
              <ellipse cx={x} cy={y - r * 0.35} rx={r * 0.3} ry={r * 0.18 + kahkaha * 6} fill="#050310" opacity={0.0} />
            ) : null}
          </g>
        );
      })}
    </svg>
  );
};

export const StandupSahnesi: React.FC<Props> = ({ kadraj = "genis", kahkaha = 0, spot = 540, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const kimlik = useId().replace(/[^a-zA-Z0-9]/g, "");
  const k = KADRAJ[kadraj];
  const yavas = 1 + 0.04 * interpolate(frame, [0, durationInFrames], [0, 1], { extrapolateRight: "clamp" });
  const olcek = k.olcek * yavas;
  const spotX = spot + Math.sin(frame / 38) * 14;
  // constant blinking: lit 14 frames, dark 8, lit 6, dark 6 (34-frame loop)
  const nf = frame % 34;
  const neonAcik = nf < 14 || (nf >= 22 && nf < 28);
  const neon = neonAcik ? 1 : 0.28;

  return (
    <AbsoluteFill style={{ backgroundColor: "#1A0A08", overflow: "hidden" }}>
      <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(${k.ox}px, ${k.oy}px) scale(${olcek}) translate(${-k.ox}px, ${-k.oy}px)` }}>
        {/* wall, floor, stage props */}
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <pattern id={`tugla${kimlik}`} width={120} height={64} patternUnits="userSpaceOnUse">
              <rect width={120} height={64} fill={HARC} />
              <rect x={3} y={3} width={54} height={26} rx={3} fill={DUVAR} />
              <rect x={63} y={3} width={54} height={26} rx={3} fill="#852F23" />
              <rect x={-27} y={35} width={54} height={26} rx={3} fill="#8A3326" />
              <rect x={33} y={35} width={54} height={26} rx={3} fill={DUVAR} />
              <rect x={93} y={35} width={54} height={26} rx={3} fill={DUVAR_KOYU} />
            </pattern>
            <radialGradient id={`vinyet${kimlik}`} cx="50%" cy="46%" r="75%">
              <stop offset="0.35" stopColor="#000" stopOpacity={0} />
              <stop offset="1" stopColor="#000" stopOpacity={0.7} />
            </radialGradient>
            <filter id={`parilti${kimlik}`} x="-30%" y="-60%" width="160%" height="220%">
              <feGaussianBlur stdDeviation={12} result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id={`zemin${kimlik}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#4A2A1C" />
              <stop offset="1" stopColor="#2A150E" />
            </linearGradient>
          </defs>
          <rect width={1080} height={SAHNE_ZEMIN_Y} fill={`url(#tugla${kimlik})`} />
          {/* baseboard + stage floor */}
          <rect y={SAHNE_ZEMIN_Y - 36} width={1080} height={36} fill="#2A150E" stroke={MUREKKEP} strokeWidth={6} />
          <rect y={SAHNE_ZEMIN_Y} width={1080} height={700} fill={`url(#zemin${kimlik})`} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={i * 216} y1={SAHNE_ZEMIN_Y} x2={540 + (i - 2.5) * 420} y2={1700} stroke="#1E0E08" strokeWidth={5} opacity={0.6} />
          ))}
          <rect y={SAHNE_ZEMIN_Y - 3} width={1080} height={8} fill={MUREKKEP} />

          {/* neon sign */}
          <g transform="translate(540 214)" opacity={neon}>
            <rect x={-360} y={-92} width={720} height={184} rx={40} fill="#1A0D12" stroke="#3A1F2A" strokeWidth={8} />
            <g filter={neonAcik ? `url(#parilti${kimlik})` : undefined}>
              <rect x={-336} y={-68} width={672} height={136} rx={30} fill="none" stroke="#FF3B7A" strokeWidth={7} />
              <text x={0} y={-6} textAnchor="middle" fontFamily={HEADLINE_FONT} fontWeight={700} fontSize={92} fill="#FFE27A" stroke="#FFD13B" strokeWidth={2}>
                KISACASI
              </text>
              <text x={0} y={52} textAnchor="middle" fontFamily={HEADLINE_FONT} fontWeight={700} fontSize={46} letterSpacing={18} fill="#FF7FB0" stroke="#FF3B7A" strokeWidth={1}>
                SAHNE
              </text>
            </g>
            <line x1={-200} y1={-92} x2={-200} y2={-190} stroke="#111" strokeWidth={6} />
            <line x1={200} y1={-92} x2={200} y2={-190} stroke="#111" strokeWidth={6} />
          </g>

          {/* red leather armchair (a joke prop): back, arms, seat cushion, stubby legs */}
          <g stroke={MUREKKEP} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
            <rect x={KOLTUK_X - 78} y={SAHNE_ZEMIN_Y - 22} width={22} height={34} rx={6} fill="#2A150E" />
            <rect x={KOLTUK_X + 56} y={SAHNE_ZEMIN_Y - 22} width={22} height={34} rx={6} fill="#2A150E" />
            <rect x={KOLTUK_X - 100} y={930} width={200} height={230} rx={70} fill="#B3130A" />
            <path d={`M ${KOLTUK_X - 70} 960 Q ${KOLTUK_X} 940 ${KOLTUK_X + 70} 960`} stroke="#E8574A" strokeWidth={8} fill="none" opacity={0.7} />
            <circle cx={KOLTUK_X - 40} cy={1010} r={7} fill="#6E0B05" />
            <circle cx={KOLTUK_X + 40} cy={1010} r={7} fill="#6E0B05" />
            <circle cx={KOLTUK_X} cy={1050} r={7} fill="#6E0B05" />
            <rect x={KOLTUK_X - 152} y={1040} width={64} height={170} rx={30} fill="#CC1A10" />
            <rect x={KOLTUK_X + 88} y={1040} width={64} height={170} rx={30} fill="#CC1A10" />
            <rect x={KOLTUK_X - 110} y={1110} width={220} height={96} rx={34} fill="#DB2A1E" />
            <path d={`M ${KOLTUK_X - 84} 1128 Q ${KOLTUK_X - 20} 1116 ${KOLTUK_X + 40} 1124`} stroke="#FF8B7E" strokeWidth={7} fill="none" opacity={0.7} />
          </g>

          {/* stool + water glass */}
          <g stroke={MUREKKEP} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round">
            <line x1={TABURE_X - 52} y1={1075} x2={TABURE_X - 76} y2={SAHNE_ZEMIN_Y + 12} stroke="#6B4A2E" strokeWidth={12} />
            <line x1={TABURE_X + 52} y1={1075} x2={TABURE_X + 76} y2={SAHNE_ZEMIN_Y + 12} stroke="#6B4A2E" strokeWidth={12} />
            <line x1={TABURE_X - 62} y1={1170} x2={TABURE_X + 62} y2={1170} stroke="#6B4A2E" strokeWidth={9} />
            <rect x={TABURE_X - 82} y={1042} width={164} height={36} rx={16} fill="#8A5A34" />
            <path d={`M ${TABURE_X - 14} 960 L ${TABURE_X - 20} 1040 L ${TABURE_X + 20} 1040 L ${TABURE_X + 14} 960 Z`} fill="#BFE3F2" fillOpacity={0.75} />
            <path d={`M ${TABURE_X - 17} 1002 L ${TABURE_X - 19.5} 1040 L ${TABURE_X + 19.5} 1040 L ${TABURE_X + 17} 1002 Z`} fill="#7FC4E3" stroke="none" />
          </g>
        </svg>

        {/* the characters */}
        <AbsoluteFill>{children}</AbsoluteFill>

        {/* spotlight cone + darkening around it */}
        <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id={`koni${kimlik}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFF4C8" stopOpacity={0.5} />
              <stop offset="1" stopColor="#FFF4C8" stopOpacity={0.06} />
            </linearGradient>
            <radialGradient id={`leke${kimlik}`} cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#FFF0B0" stopOpacity={0.32} />
              <stop offset="1" stopColor="#FFF0B0" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect width={1080} height={1920} fill={`url(#vinyet${kimlik})`} />
          <polygon points={`${spotX - 40} 0 ${spotX + 40} 0 ${spotX + 380} ${SAHNE_ZEMIN_Y} ${spotX - 380} ${SAHNE_ZEMIN_Y}`} fill={`url(#koni${kimlik})`} />
          <ellipse cx={spotX} cy={SAHNE_ZEMIN_Y + 6} rx={420} ry={70} fill={`url(#leke${kimlik})`} />
        </svg>

        {/* audience in the foreground */}
        <Seyirci frame={frame} kahkaha={kahkaha} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
