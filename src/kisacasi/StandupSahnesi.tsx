import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// The one and only KISACASI SAHNE comedy club (owner-approved concept art, public/standup/sahne.webp). Every
// stand-up video uses this same component. Variety comes only from `kadraj` (camera closeness), `spot`,
// `kahkaha` (the audience band bobs) and who stands on stage. The sign keeps blinking.

export type Kadraj = "genis" | "orta" | "yakin";

// The 1086x1448 picture is scaled to cover 1080x1920 (scale 1.326) and centred (x offset -180).
const OLCEK = 1920 / 1448;
const RESIM_GENISLIK = 1086 * OLCEK;
const RESIM_X = (1080 - RESIM_GENISLIK) / 2;

/** The wooden boards run from y=940 (back) to y=1060 (front edge); feet may stand between these. */
export const SAHNE_ARKA_Y = 952;
export const SAHNE_ON_Y = 1034;
/** Floor line used when a character just stands (middle of the boards). */
export const SAHNE_ZEMIN_Y = 996;
/** Centre of the stage (x). */
export const SAHNE_ORTA_X = 540;
/** Where the audience starts in the picture (source y), the part that bobs when they laugh. */
const SEYIRCI_Y = 782;

/** Camera plan: from `kare` on, the framing eases (about 0.7 s) to `kadraj`. */
export type KadrajDurak = { readonly kare: number; readonly kadraj: Kadraj };

type Props = {
  readonly kadraj?: Kadraj;
  /** Overrides `kadraj`: the camera moves between framings during the video. */
  readonly kadrajPlan?: readonly KadrajDurak[];
  /** Audience laughter 0..1 (the audience band bobs). */
  readonly kahkaha?: number;
  /** Spotlight pool centre x (default centre stage). */
  readonly spot?: number;
  /** x the camera follows on the zoomed framings (a character walking across the stage). */
  readonly odakX?: number;
  readonly children?: React.ReactNode;
};

const KADRAJ: Record<Kadraj, { readonly olcek: number; readonly ox: number; readonly oy: number }> = {
  genis: { olcek: 1, ox: 540, oy: 1000 },
  orta: { olcek: 1.35, ox: 540, oy: 820 },
  yakin: { olcek: 1.85, ox: 540, oy: 660 },
};

export const StandupSahnesi: React.FC<Props> = ({ kadraj = "genis", kadrajPlan, kahkaha = 0, spot = SAHNE_ORTA_X, odakX = SAHNE_ORTA_X, children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // current framing: the last stop in the plan, eased from the one before it
  let k: { olcek: number; ox: number; oy: number } = KADRAJ[kadraj];
  if (kadrajPlan && kadrajPlan.length > 0) {
    let i = 0;
    while (i + 1 < kadrajPlan.length && frame >= kadrajPlan[i + 1].kare) i++;
    const simdi = KADRAJ[kadrajPlan[i].kadraj];
    const onceki = KADRAJ[kadrajPlan[Math.max(0, i - 1)].kadraj];
    const t = i === 0 ? 1 : interpolate(frame, [kadrajPlan[i].kare, kadrajPlan[i].kare + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
    k = { olcek: onceki.olcek + (simdi.olcek - onceki.olcek) * t, ox: 540, oy: onceki.oy + (simdi.oy - onceki.oy) * t };
  }
  const yavas = 1 + 0.04 * interpolate(frame, [0, durationInFrames], [0, 1], { extrapolateRight: "clamp" });
  const olcek = k.olcek * yavas;
  // the zoomed framings drift after the walker (the wide one stays put)
  const takip = k.olcek < 1.05 ? 0 : Math.max(-260, Math.min(260, (odakX - 540) * 0.7));
  const ox = k.ox + takip;

  // constant sign blinking: lit 14 frames, dark 8, lit 6, dark 6 (34-frame loop)
  const nf = frame % 34;
  const acik = nf < 14 || (nf >= 22 && nf < 28);
  const seyirciY = -kahkaha * Math.abs(Math.sin(frame * 0.34)) * 10;
  const spotX = spot + Math.sin(frame / 38) * 14;

  const resim: React.CSSProperties = { position: "absolute", left: RESIM_X, top: 0, width: RESIM_GENISLIK, height: 1920 };
  return (
    <AbsoluteFill style={{ backgroundColor: "#1A0A08", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transformOrigin: "0 0",
          transform: `translate(540px, ${k.oy}px) scale(${olcek}) translate(${-ox}px, ${-k.oy}px)`,
        }}
      >
        <Img src={staticFile("standup/sahne.webp")} style={resim} />

        {/* the sign: glow when lit, dimmed when dark */}
        <div
          style={{
            position: "absolute",
            left: 555 * OLCEK + RESIM_X - 290,
            top: 135 * OLCEK - 95,
            width: 580,
            height: 190,
            borderRadius: 60,
            background: acik
              ? "radial-gradient(ellipse at center, rgba(255,214,120,0.38), rgba(255,214,120,0) 72%)"
              : "rgba(10,4,4,0.5)",
            mixBlendMode: acik ? "screen" : "normal",
          }}
        />

        {/* characters stand on the stage */}
        <AbsoluteFill>{children}</AbsoluteFill>

        {/* spotlight pool on the boards */}
        <div
          style={{
            position: "absolute",
            left: spotX - 380,
            top: SAHNE_ZEMIN_Y - 110,
            width: 760,
            height: 220,
            borderRadius: "50%",
            background: "radial-gradient(ellipse at center, rgba(255,240,190,0.22), rgba(255,240,190,0) 70%)",
            mixBlendMode: "screen",
          }}
        />

        {/* audience band: same picture, drawn again on top so it can bob */}
        <Img
          src={staticFile("standup/sahne.webp")}
          style={{
            ...resim,
            clipPath: `inset(${SEYIRCI_Y * OLCEK}px 0 0 0)`,
            transform: `translateY(${seyirciY}px)`,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
