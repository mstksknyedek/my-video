import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/fonts";
import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";

// Son Sefer closing choice card as a comic page (owner's request, 08.12.2026: only the question scene, in this
// typography; the story itself stays as it is). The panels turn in over each other like comic pages.
// Fonts: Bebas Neue (title, choice lettering, OFL), Special Elite (noir caption boxes, Apache 2.0),
// Bangers (burst, OFL). All carry the Turkish letters.

await Promise.all([
  loadFont({ family: "Bebas Neue", url: staticFile("fonts/BebasNeue-Regular.ttf") }),
  loadFont({ family: "Special Elite", url: staticFile("fonts/SpecialElite-Regular.ttf") }),
  loadFont({ family: "Bangers", url: staticFile("fonts/Bangers-Regular.ttf") }),
]);

export const FINAL_FPS = 30;
export const FINAL_SANIYE = 4.6; // same length as the episode's old choice card

const MUREKKEP = "#111014";
const KAGIT = "#EFE6CF";
const SARI = "#F2C200";
const KIRMIZI = "#C8102E";
const kare = (ad: string) => staticFile(`hikaye/son-sefer/b01/${ad}.png`);

// Halftone dots printed over a picture, like cheap comic paper.
const Raster: React.FC<{ opak?: number; boyut?: number }> = ({ opak = 0.28, boyut = 7 }) => (
  <AbsoluteFill
    style={{
      backgroundImage: `radial-gradient(rgba(0,0,0,${opak}) 1.3px, transparent 1.8px)`,
      backgroundSize: `${boyut}px ${boyut}px`,
      mixBlendMode: "multiply",
      pointerEvents: "none",
    }}
  />
);

// ---------- The choice page ----------
type Nokta = [number, number];
const kirp = (p: Nokta[]) => `polygon(${p.map(([x, y]) => `${x}px ${y}px`).join(",")})`;
const P1: Nokta[] = [[48, 330], [1032, 330], [1032, 840], [48, 960]];
const P2: Nokta[] = [[48, 1000], [1032, 880], [1032, 1400], [48, 1400]];

const SecimPaneli: React.FC<{
  koseler: Nokta[]; resim: string; konum: string; yazi: string; ek: string; renk: string; kirmizi?: boolean; gecikme: number; soldan: boolean; yaziKay?: number;
}> = ({ koseler, resim, konum, yazi, ek, renk, kirmizi, gecikme, soldan, yaziKay = 0 }) => {
  const frame = useCurrentFrame() - gecikme;
  const g = spring({ frame, fps: FINAL_FPS, config: { damping: 13, stiffness: 160 } });
  const x = 0;
  const don = interpolate(g, [0, 1], [soldan ? -4 : 4, 0]);
  const sayfa = interpolate(g, [0, 1], [soldan ? -100 : 100, 0]);
  const zoom = interpolate(frame, [0, 120], [1.12, 1.0], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const yaziG = spring({ frame: frame - 7, fps: FINAL_FPS, config: { damping: 9, stiffness: 200 } });
  const ys = Math.min(...koseler.map((k) => k[1]));
  const ya = Math.max(...koseler.map((k) => k[1]));
  return (
    <AbsoluteFill style={{ transformOrigin: soldan ? "0px 50%" : "1080px 50%", transform: `perspective(2200px) rotateY(${sayfa}deg) translateX(${x}px) rotate(${don}deg)`, opacity: frame >= 0 ? 1 : 0 }}>
      <AbsoluteFill style={{ clipPath: kirp(koseler) }}>
        <div style={{ position: "absolute", left: 0, top: ys, width: 1080, height: ya - ys, overflow: "hidden" }}>
          <Img src={kare(resim)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: konum, transform: `scale(${zoom})`, filter: kirmizi ? "grayscale(1) contrast(1.25)" : "contrast(1.1) saturate(1.1)" }} />
          {kirmizi ? <AbsoluteFill style={{ background: KIRMIZI, mixBlendMode: "multiply", opacity: 0.85 }} /> : null}
          <Raster opak={0.32} />
        </div>
      </AbsoluteFill>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <polygon points={koseler.map((k) => k.join(",")).join(" ")} fill="none" stroke={MUREKKEP} strokeWidth={12} strokeLinejoin="round" />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1080,
          top: (ys + ya) / 2 + yaziKay,
          transform: `translateY(-50%) scale(${interpolate(yaziG, [0, 1], [0.3, 1])}) rotate(-4deg)`,
          textAlign: "center",
          fontFamily: "Bebas Neue",
          color: renk,
          WebkitTextStroke: `8px ${MUREKKEP}`,
          paintOrder: "stroke fill",
          textShadow: `12px 12px 0 ${MUREKKEP}`,
          lineHeight: 0.9,
          opacity: yaziG > 0.02 ? 1 : 0,
        }}
      >
        <span style={{ fontSize: yazi.length > 3 ? 220 : 330, letterSpacing: 10 }}>{yazi}</span>
        <span style={{ fontSize: 120, marginLeft: 18 }}>{ek}</span>
      </div>
    </AbsoluteFill>
  );
};

// Jagged comic burst in the gutter between the panels.
const Patlama: React.FC<{ gecikme: number }> = ({ gecikme }) => {
  const frame = useCurrentFrame() - gecikme;
  const g = spring({ frame, fps: FINAL_FPS, config: { damping: 8, stiffness: 220 } });
  const nefes = 1 + Math.sin(Math.max(0, frame) / 5) * 0.025;
  const n = 18;
  const noktalar = Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? 1 : 0.68 + random(`p${i}`) * 0.1;
    return `${Math.cos(a) * 300 * r},${Math.sin(a) * 175 * r}`;
  }).join(" ");
  return (
    <div style={{ position: "absolute", left: 540, top: 935, transform: `translate(-50%,-50%) scale(${g * nefes}) rotate(-6deg)` }}>
      <svg width={640} height={380} viewBox="-320 -190 640 380" style={{ display: "block", overflow: "visible" }}>
        <polygon points={noktalar} fill={MUREKKEP} transform="translate(12,12)" />
        <polygon points={noktalar} fill={SARI} stroke={MUREKKEP} strokeWidth={9} strokeLinejoin="round" />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Bangers", fontSize: 88, color: MUREKKEP, letterSpacing: 2, textAlign: "center", lineHeight: 0.9 }}>
        SEN KARAR<br />VER!
      </div>
    </div>
  );
};

// Noir caption box, typed out letter by letter.
const AltKutu: React.FC<{ metin: React.ReactNode; duz: string; gecikme: number; top: number; egim: number; boyut: number }> = ({ metin, duz, gecikme, top, egim, boyut }) => {
  const frame = useCurrentFrame() - gecikme;
  const g = spring({ frame, fps: FINAL_FPS, config: { damping: 14 } });
  const harf = Math.floor(interpolate(frame, [2, 2 + duz.length * 0.9], [0, duz.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 150,
        top,
        transform: `rotate(${egim}deg) scale(${g})`,
        transformOrigin: "left center",
        background: SARI,
        border: `6px solid ${MUREKKEP}`,
        boxShadow: `9px 9px 0 ${MUREKKEP}`,
        padding: "16px 26px",
        fontFamily: "Special Elite",
        fontSize: boyut,
        color: MUREKKEP,
        lineHeight: 1.15,
      }}
    >
      <span style={{ visibility: "hidden" }}>{metin}</span>
      <span style={{ position: "absolute", left: 26, top: 16, right: 26 }}>{duz.slice(0, harf)}</span>
    </div>
  );
};

const SecimSayfasi: React.FC = () => {
  const frame = useCurrentFrame();
  const g = spring({ frame, fps: FINAL_FPS, config: { damping: 16 } });
  const kam = interpolate(frame, [0, 110], [1.0, 1.035]);
  return (
    <AbsoluteFill style={{ background: KAGIT, transform: `scale(${interpolate(g, [0, 1], [1.25, 1]) * kam})` }}>
      <Raster opak={0.1} boyut={9} />
      <div style={{ position: "absolute", top: 82, left: 70, fontFamily: "Bebas Neue", fontSize: 54, letterSpacing: 8, color: KIRMIZI, opacity: interpolate(frame, [0, 6], [0, 1], { extrapolateRight: "clamp" }) }}>SON SEFER · BÖLÜM 1</div>
      <AltKutu metin="O gece Nevzat ne yapmalı?" duz="O gece Nevzat ne yapmalı?" gecikme={2} top={150} egim={-1.5} boyut={60} />
      <SecimPaneli koseler={P1} resim="k10" konum="50% 62%" yazi="AÇ" ek="MI?" renk={SARI} gecikme={0} soldan yaziKay={-70} />
      <SecimPaneli koseler={P2} resim="k12" konum="50% 26%" yazi="KARAKOL" ek="MU?" renk="white" kirmizi gecikme={5} soldan={false} yaziKay={95} />
      <Patlama gecikme={14} />
      <AltKutu metin="Yorumlara yaz. Çok yazılan olur." duz="Yorumlara yaz. Çok yazılan olur." gecikme={22} top={1430} egim={1.2} boyut={52} />
      {/* White flash covers the empty page while the panels slam in. */}
      <AbsoluteFill style={{ background: "white", opacity: interpolate(frame, [0, 7], [1, 0], { extrapolateRight: "clamp" }) }} />
    </AbsoluteFill>
  );
};

const f = (s: number) => Math.round(s * FINAL_FPS);
const Ses: React.FC<{ src: string; at: number; v?: number; sure?: number; loop?: boolean }> = ({ src, at, v = 0.6, sure, loop }) => (
  <Sequence from={at} durationInFrames={sure} layout="none">
    <Audio src={staticFile(src)} volume={v} loop={loop} />
  </Sequence>
);

export const SonSeferFinal: React.FC<{ yagmur?: boolean }> = ({ yagmur = true }) => {
  const toplam = f(FINAL_SANIYE);
  return (
    <AbsoluteFill style={{ background: MUREKKEP }}>
      <SecimSayfasi />
      {yagmur ? <Ses src="sfx/hikaye/yagmur.mp3" at={0} v={0.12} sure={toplam} loop /> : null}
      <Ses src="sfx/hikaye/vurgu-boom.wav" at={0} v={0.5} />
      <Ses src="sfx/hikaye/sayfa-cevir.wav" at={0} v={0.45} sure={14} />
      <Ses src="sfx/hikaye/kitap-kapan.wav" at={6} v={0.55} />
      <Ses src="sfx/hikaye/sayfa-cevir.wav" at={5} v={0.45} sure={14} />
      <Ses src="sfx/hikaye/kitap-kapan.wav" at={11} v={0.55} />
      <Ses src="sfx/hikaye/kart-vurus.wav" at={14} v={0.5} />
    </AbsoluteFill>
  );
};
