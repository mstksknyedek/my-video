import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BODY_FONT } from "./fonts";
import { SARI } from "./karakterler/animasyon";

// Big on-screen texts shared by the stand-up videos. Put them in a <Sequence>: frame 0 = the moment they pop in.
const KL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** A punchline line (large yellow text with a thick outline) that pops in. */
export const PunchlineYazisi: React.FC<{ readonly satir: string; readonly ust: number }> = ({ satir, ust }) => {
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

/** A comic sound word ("TIIIT!") or badge that pops in with a wobble, then fades near its end. */
export const SesYazisi: React.FC<{ readonly yazi: string; readonly ust: number; readonly renk?: string; readonly boyut?: number; readonly surme: number }> = ({
  yazi,
  ust,
  renk = "#E51C0F",
  boyut = 150,
  surme,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, 7], [0, 1], { ...KL, easing: Easing.out(Easing.back(3)) });
  const git = interpolate(frame, [surme - 8, surme], [1, 0], KL);
  const sallan = Math.sin(frame * 1.4) * 4;
  return (
    <div
      style={{
        position: "absolute",
        top: ust,
        left: 40,
        width: 1000,
        textAlign: "center",
        fontFamily: BODY_FONT,
        fontWeight: 700,
        fontSize: boyut,
        color: renk,
        WebkitTextStroke: "16px #111111",
        paintOrder: "stroke fill",
        textShadow: "0 10px 0 rgba(0,0,0,0.3)",
        opacity: t * git,
        transform: `scale(${0.5 + 0.5 * t}) rotate(${sallan - 6}deg)`,
      }}
    >
      {yazi}
    </div>
  );
};
