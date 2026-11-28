import { Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { agizAcikligi, nefes } from "./animasyon";
import ekPozlar from "./pozlar.json";

// Derya and Baris as the owner-approved illustrations (public/standup/*.webp, transparent cut-outs). They are
// single poses, so the life comes from motion only: breathing, a sway from the feet, a nod while talking and
// shaking when laughing. Expression changes and lip-sync need extra drawings (see strategy/bilgi/karakterler.md).

export type StandupKisi = "derya" | "baris";

/**
 * Poses a performer can strike. Only "varsayilan" exists today; every other pose falls back to it until its picture
 * is added to POZLAR (same canvas size and feet position as the default, transparent background; see
 * strategy/gorevler/standup-poz-listesi.md).
 */
export type Poz =
  | "varsayilan"
  | "agiz-kapali"
  | "agiz-acik"
  | "kahkaha"
  | "saskin"
  | "sinirli"
  | "ciddi"
  | "omuz-silk"
  | "dusunen"
  | "oturuyor"
  | "oturuyor-gulen";

type Resim = { readonly dosya: string; readonly en: number; readonly boy: number };

const VARSAYILAN: Record<StandupKisi, Resim> = {
  derya: { dosya: "standup/derya.webp", en: 664, boy: 1521 },
  baris: { dosya: "standup/baris.webp", en: 755, boy: 1519 },
};

// Extra poses are listed in pozlar.json by scripts/poz_ekle.py; they are cropped to the default picture's canvas, so
// they share its size and feet position.
const POZLAR = (kim: StandupKisi): Partial<Record<Poz, Resim>> & { readonly varsayilan: Resim } => {
  const ek = ekPozlar[kim] as Partial<Record<Poz, string>>;
  const out: Partial<Record<Poz, Resim>> = { varsayilan: VARSAYILAN[kim] };
  for (const [poz, dosya] of Object.entries(ek)) out[poz as Poz] = { ...VARSAYILAN[kim], dosya };
  return { ...out, varsayilan: VARSAYILAN[kim] };
};

const pozBul = (kim: StandupKisi, poz: Poz): Resim => POZLAR(kim)[poz] ?? VARSAYILAN[kim];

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
  /** Facial expression / body pose to show (falls back to the default picture when the drawing is missing). */
  readonly poz?: Poz;
};

/** Width at a given height: all poses of a performer share one canvas, so the default picture decides. */
export const standupResimEni = (kim: StandupKisi, boy: number): number => (boy * VARSAYILAN[kim].en) / VARSAYILAN[kim].boy;

export const StandupResimKarakter: React.FC<Props> = ({ kim, boy, konusuyor, kahkaha = false, yuru = false, omuzSilk = 0, yon = "sag", enerji = 0.6, poz = "varsayilan" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // lip-sync: while talking, swap between the mouth-shut and mouth-open drawings when both exist
  const agizAcik = konusuyor && agizAcikligi(frame, fps, true) > 0.4;
  const secilen: Poz = poz === "varsayilan" && konusuyor && POZLAR(kim)["agiz-acik"] ? (agizAcik ? "agiz-acik" : "agiz-kapali") : poz;
  const r = pozBul(kim, secilen);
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
  const en = standupResimEni(kim, boy);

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
