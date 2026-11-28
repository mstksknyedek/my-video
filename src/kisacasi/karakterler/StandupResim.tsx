import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { nefes } from "./animasyon";

// Derya and Baris as the owner-approved illustrations (public/standup/*.webp, transparent cut-outs). They are
// single poses, so the life comes from motion only: breathing, a sway from the feet, a nod while talking and
// shaking when laughing. Expression changes and lip-sync need extra drawings (see strategy/bilgi/karakterler.md).

export type StandupKisi = "derya" | "baris";

const RESIMLER: Record<StandupKisi, { readonly dosya: string; readonly en: number; readonly boy: number }> = {
  derya: { dosya: "standup/derya.webp", en: 664, boy: 1521 },
  baris: { dosya: "standup/baris.webp", en: 755, boy: 1519 },
};

type Props = {
  readonly kim: StandupKisi;
  /** Rendered height in px (the width follows the picture). */
  readonly boy: number;
  readonly konusuyor: boolean;
  /** Laughing at the own joke: stronger shake and a lean back. 0..1 (true = 1). */
  readonly kahkaha?: boolean | number;
  /** Pacing on stage (a bouncy walk). Moving across the stage is up to the parent. */
  readonly yuru?: boolean;
  /** 0..1 shrug-like squash (shoulders up, a little lower). */
  readonly omuzSilk?: number;
  readonly yon?: "sag" | "sol";
  /** Energy of the body language 0..1 (tone of the story): scales the nod, sway and walk bounce. Default 0.6. */
  readonly enerji?: number;
};

export const standupResimEni = (kim: StandupKisi, boy: number): number => (boy * RESIMLER[kim].en) / RESIMLER[kim].boy;

export const StandupResimKarakter: React.FC<Props> = ({ kim, boy, konusuyor, kahkaha = false, yuru = false, omuzSilk = 0, yon = "sag", enerji = 0.6 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const r = RESIMLER[kim];
  const sn = frame / fps;
  const kk = typeof kahkaha === "number" ? kahkaha : kahkaha ? 1 : 0;
  const b = nefes(frame, fps);

  const nefesOlcek = 1 + b * 0.006;
  const konus = konusuyor ? 1 : 0;
  const e = 0.4 + enerji * 1.2;
  const baslik = konus * Math.abs(Math.sin(sn * Math.PI * 2 * (1.6 + enerji))) * 5 * e;
  const sallan = konus * Math.sin(sn * Math.PI * 2 * 1.3) * 0.8 * e + (yuru ? Math.sin(frame * (0.22 + 0.12 * enerji)) * 1.6 * e : 0);
  const sarsinti = kk * Math.sin(frame * 1.15);
  const zipla = (yuru ? Math.abs(Math.sin(frame * (0.22 + 0.12 * enerji))) * 14 * e : 0) + kk * Math.abs(sarsinti) * 10 + baslik;
  const aci = sallan + kk * (-2.5 + sarsinti * 1.4);
  const ezil = 1 - omuzSilk * 0.03;
  const en = (boy * r.en) / r.boy;

  return (
    <Img
      src={staticFile(r.dosya)}
      style={{
        display: "block",
        width: en,
        height: boy,
        transformOrigin: "50% 100%",
        transform: `translateY(${-zipla}px) rotate(${aci}deg) scale(${(yon === "sol" ? -1 : 1) * nefesOlcek}, ${nefesOlcek * ezil})`,
      }}
    />
  );
};
