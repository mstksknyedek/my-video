import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { kisiDurumu, StandupSahneKisi, type Durak } from "./karakterler/StandupSahneKisi";
import { StandupSahnesi, type Kadraj } from "./StandupSahnesi";

// 8 s (240 frames) preview of the club: Derya walks on, paces calmly, gets excited and strides to the front, holds
// for the punchline, then steps back laughing at her own joke; then Baris paces slowly and shrugs at the front.
const KENAR = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const DERYA: readonly Durak[] = [
  { kare: 0, x: -200, d: 0.4, ton: "sakin" },
  { kare: 40, x: 300, d: 0.4, ton: "sakin", bekle: 6 },
  { kare: 78, x: 640, d: 0.55, ton: "sakin" },
  { kare: 98, x: 470, d: 0.95, ton: "heyecan", bekle: 4 },
  { kare: 116, x: 480, d: 1, ton: "punchline", bekle: 8 },
  { kare: 140, x: 560, d: 0.3, ton: "kahkaha" },
];
const BARIS: readonly Durak[] = [
  { kare: 165, x: 700, d: 0.45, ton: "sakin", bekle: 8 },
  { kare: 197, x: 360, d: 0.5, ton: "sakin", bekle: 4 },
  { kare: 222, x: 520, d: 0.95, ton: "punchline" },
];

export const StandupOnizleme: React.FC = () => {
  const frame = useCurrentFrame();
  const deryaVar = frame < 165;
  const plan = deryaVar ? DERYA : BARIS;
  const odak = kisiDurumu(frame, plan).x;
  const kahkaha = interpolate(frame, [140, 150, 170, 190], [0, 1, 0.8, 0], KENAR);
  const kadraj: Kadraj = frame < 76 ? "genis" : "orta";

  return (
    <AbsoluteFill>
      <StandupSahnesi kadraj={kadraj} kahkaha={kahkaha} odakX={odak}>
        {deryaVar ? (
          <StandupSahneKisi kim="derya" plan={DERYA} boy={620} konusuyor={frame >= 40 && frame < 165} />
        ) : (
          <StandupSahneKisi
            kim="baris"
            plan={BARIS}
            boy={620}
            konusuyor={frame >= 175 && frame < 232}
            omuzSilk={interpolate(frame, [228, 238], [0, 1], KENAR)}
          />
        )}
      </StandupSahnesi>
    </AbsoluteFill>
  );
};
