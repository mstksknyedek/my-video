import { AbsoluteFill, interpolate } from "remotion";
import { useCurrentFrame } from "remotion";
import { StandupResimKarakter, standupResimEni, type StandupKisi } from "./karakterler/StandupResim";
import { SAHNE_ORTA_X, SAHNE_ZEMIN_Y, StandupSahnesi, type Kadraj } from "./StandupSahnesi";

// 8 s (240 frames) preview of the stand-up club with the approved illustrations: Derya walks on, talks, laughs at
// her own joke; then Baris takes over the same stage.
const BOY = 660;
const KENAR = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Kisi: React.FC<{ readonly kim: StandupKisi; readonly x: number; readonly children: React.ReactNode }> = ({ kim, x, children }) => (
  <div style={{ position: "absolute", left: x - standupResimEni(kim, BOY) / 2, top: SAHNE_ZEMIN_Y - BOY }}>{children}</div>
);

export const StandupOnizleme: React.FC = () => {
  const frame = useCurrentFrame();
  const deryaVar = frame < 150;
  const deryaX = interpolate(frame, [0, 40], [-220, SAHNE_ORTA_X - 60], { extrapolateRight: "clamp" });
  const deryaKahkaha = interpolate(frame, [118, 128, 148], [0, 1, 0.5], KENAR);
  const kahkaha = interpolate(frame, [118, 128, 160, 190], [0, 1, 0.8, 0], KENAR);
  const kadraj: Kadraj = frame < 100 ? "genis" : frame < 150 ? "orta" : "yakin";

  return (
    <AbsoluteFill>
      <StandupSahnesi kadraj={kadraj} kahkaha={kahkaha}>
        {deryaVar ? (
          <Kisi kim="derya" x={deryaX}>
            <StandupResimKarakter kim="derya" boy={BOY} konusuyor={frame >= 40 && frame < 118} yuru={frame < 40} kahkaha={deryaKahkaha} />
          </Kisi>
        ) : (
          <Kisi kim="baris" x={SAHNE_ORTA_X}>
            <StandupResimKarakter
              kim="baris"
              boy={BOY}
              konusuyor={frame >= 160 && frame < 205}
              omuzSilk={interpolate(frame, [205, 220], [0, 1], KENAR)}
            />
          </Kisi>
        )}
      </StandupSahnesi>
    </AbsoluteFill>
  );
};
