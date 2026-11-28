import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Baris } from "./karakterler/Baris";
import { Derya } from "./karakterler/Derya";
import type { StandupIfade } from "./karakterler/StandupParcalar";
import { SAHNE_ZEMIN_Y, StandupSahnesi, type Kadraj } from "./StandupSahnesi";

// 8 s (240 frames) preview of the stand-up club: Derya walks on, takes the mic, talks, waits deadpan, laughs;
// then Baris has a dry moment on the same stage.
const BOY = 540; // character width in px (height = 900)
const yukseklik = (BOY * 1000) / 600;

const sinirla = (v: number) => Math.max(0, Math.min(1, v));

export const StandupOnizleme: React.FC = () => {
  const frame = useCurrentFrame();
  const deryaVar = frame < 150;

  // Derya: enter 0-40 (pacing), talk 40-95, deadpan wait 95-120 (mic held low), laugh 120-150
  let deryaIfade: StandupIfade = "kendinden-emin";
  if (frame >= 95 && frame < 120) deryaIfade = "ciddi";
  if (frame >= 120) deryaIfade = "kahkaha";
  const deryaYuru = frame < 40;
  const deryaX = interpolate(frame, [0, 40], [-620, 270], { extrapolateRight: "clamp" });
  const deryaKonusuyor = frame >= 40 && frame < 95;

  // Baris: 150-240
  let barisIfade: StandupIfade = "ciddi";
  if (frame >= 205) barisIfade = "saskin";
  const barisKonusuyor = frame >= 160 && frame < 190;
  const barisSilk = interpolate(frame, [190, 205], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const kahkaha = sinirla(interpolate(frame, [118, 128, 160, 185], [0, 1, 0.8, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const kadraj: Kadraj = frame < 100 ? "genis" : frame < 150 ? "orta" : "yakin";
  const spot = deryaVar ? 540 : 540;

  const kon = (x: number) => ({ position: "absolute" as const, left: x, top: SAHNE_ZEMIN_Y + 8 - yukseklik });
  return (
    <AbsoluteFill>
      <StandupSahnesi kadraj={kadraj} kahkaha={kahkaha} spot={spot}>
        {deryaVar ? (
          <div style={kon(deryaX)}>
            <Derya
              size={BOY}
              ifade={deryaIfade}
              konusuyor={deryaKonusuyor}
              mikrofon={frame >= 40 && frame < 105 ? "agizda" : "elde"}
              yuru={deryaYuru}
              omuzSilk={0}
              kirpmaGecikmesi={0}
            />
          </div>
        ) : (
          <div style={kon(270)}>
            <Baris
              size={BOY}
              ifade={barisIfade}
              konusuyor={barisKonusuyor}
              mikrofon="elde"
              omuzSilk={barisSilk}
              kirpmaGecikmesi={11}
            />
          </div>
        )}
      </StandupSahnesi>
    </AbsoluteFill>
  );
};
