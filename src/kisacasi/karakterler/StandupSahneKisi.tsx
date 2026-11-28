import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SAHNE_ARKA_Y, SAHNE_ON_Y } from "../StandupSahnesi";
import { StandupResimKarakter, standupResimEni, type Poz, type StandupKisi } from "./StandupResim";

// A performer who MOVES around the stage following the story: a plan of stops (frame, x, depth, tone). Between stops
// the performer walks (bouncy walk, faces the way they go, bigger when closer to the audience); at a stop they stand.
// The tone sets the energy of the body language: "sakin" slow and small, "heyecan" big and quick, "vurgu" a firm
// step towards the audience, "punchline" a still hold at the front, "kahkaha" laughing at the own joke.

export type Ton = "sakin" | "heyecan" | "vurgu" | "punchline" | "kahkaha" | "otur";

/** The stool in the club picture (screen x and the y of its feet): "otur" walks here and sits down. */
export const TABURE_X = 955;
export const TABURE_AYAK_Y = 990;

export type Durak = {
  /** Frame the performer ARRIVES at this stop. */
  readonly kare: number;
  /** Stage x (px, 1080 wide; 150..930 stays on the boards). */
  readonly x: number;
  /** Depth 0 (back of the stage, smaller) .. 1 (front edge, bigger). */
  readonly d: number;
  readonly ton: Ton;
  /** Frames the performer stays here before walking on (default 0 = walks straight on). */
  readonly bekle?: number;
  /** Facial expression / pose while here (and while walking towards it). Default: follows the tone. */
  readonly poz?: Poz;
};

const ENERJI: Record<Ton, number> = { sakin: 0.35, heyecan: 1, vurgu: 0.8, punchline: 0.5, kahkaha: 0.9, otur: 0.3 };

export type KisiDurumu = {
  readonly x: number;
  readonly d: number;
  readonly yuruyor: boolean;
  readonly yon: "sag" | "sol";
  readonly ton: Ton;
  readonly enerji: number;
  readonly poz?: Poz;
};

/** Where is the performer at `frame` and what are they doing. Pure function of the frame. */
export const kisiDurumu = (frame: number, plan: readonly Durak[]): KisiDurumu => {
  const ilk = plan[0];
  if (frame <= ilk.kare) return { x: ilk.x, d: ilk.d, yuruyor: false, yon: "sag", ton: ilk.ton, enerji: ENERJI[ilk.ton], poz: ilk.poz };
  let yon: "sag" | "sol" = "sag";
  for (let i = 1; i < plan.length; i++) {
    const a = plan[i - 1];
    const b = plan[i];
    const kalkis = a.kare + (a.bekle ?? 0);
    if (Math.abs(b.x - a.x) > 8) yon = b.x > a.x ? "sag" : "sol";
    if (frame < kalkis) return { x: a.x, d: a.d, yuruyor: false, yon, ton: a.ton, enerji: ENERJI[a.ton], poz: a.poz };
    if (frame < b.kare) {
      const t = interpolate(frame, [kalkis, b.kare], [0, 1], { easing: Easing.inOut(Easing.quad) });
      return {
        x: a.x + (b.x - a.x) * t,
        d: a.d + (b.d - a.d) * t,
        yuruyor: true,
        yon,
        // walking carries the energy of where it is going
        ton: b.ton,
        enerji: ENERJI[b.ton],
        poz: b.ton === "otur" ? undefined : b.poz,
      };
    }
  }
  const son = plan[plan.length - 1];
  return { x: son.x, d: son.d, yuruyor: false, yon, ton: son.ton, enerji: ENERJI[son.ton], poz: son.poz };
};

type Props = {
  readonly kim: StandupKisi;
  readonly plan: readonly Durak[];
  /** Height (px) at the middle depth; closer is bigger, farther smaller. */
  readonly boy: number;
  readonly konusuyor: boolean;
  /** 0..1 shrug amount. */
  readonly omuzSilk?: number;
};

export const StandupSahneKisi: React.FC<Props> = ({ kim, plan, boy, konusuyor, omuzSilk = 0 }) => {
  const frame = useCurrentFrame();
  const o = kisiDurumu(frame, plan);
  const ayakY = SAHNE_ARKA_Y + (SAHNE_ON_Y - SAHNE_ARKA_Y) * o.d;
  const h = boy * (0.9 + 0.2 * o.d);
  const w = standupResimEni(kim, h);
  // pose: the plan's own choice, else follow the tone (sitting on the stool, laughing, ...)
  const oturuyor = o.ton === "otur" && !o.yuruyor;
  const poz: Poz = o.poz ?? (oturuyor ? "oturuyor" : o.ton === "kahkaha" ? "kahkaha" : o.ton === "punchline" ? "ciddi" : "varsayilan");
  return (
    <div style={{ position: "absolute", left: o.x - w / 2, top: ayakY - h, width: w, height: h }}>
      {/* contact shadow so the feet sit on the boards */}
      <div
        style={{
          position: "absolute",
          left: w * 0.1,
          top: h - 16,
          width: w * 0.8,
          height: 34,
          borderRadius: "50%",
          background: "radial-gradient(ellipse at center, rgba(20,6,0,0.55), rgba(20,6,0,0) 70%)",
        }}
      />
      <StandupResimKarakter
        kim={kim}
        boy={h}
        konusuyor={konusuyor}
        yuru={o.yuruyor}
        kahkaha={o.ton === "kahkaha" ? 1 : 0}
        omuzSilk={omuzSilk}
        yon={o.yon}
        enerji={o.yuruyor ? Math.max(o.enerji, 0.5) : o.enerji}
        poz={poz}
      />
    </div>
  );
};
