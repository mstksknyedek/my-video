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

// Son Sefer closing choice, drawn as a comic page (owner's request, 08.12.2026):
// 1) the episode's panels flip over each other like a comic-book intro while Nevzat asks the question,
// 2) the "SON SEFER" title slams in, 3) a two-panel comic page with the choice: AÇ MI? / KARAKOL MU?
// Fonts: Bebas Neue (title, choice lettering, OFL), Special Elite (noir caption boxes, Apache 2.0),
// Bangers (burst, OFL). All carry the Turkish letters.

await Promise.all([
  loadFont({ family: "Bebas Neue", url: staticFile("fonts/BebasNeue-Regular.ttf") }),
  loadFont({ family: "Special Elite", url: staticFile("fonts/SpecialElite-Regular.ttf") }),
  loadFont({ family: "Bangers", url: staticFile("fonts/Bangers-Regular.ttf") }),
]);

export const FINAL_FPS = 30;
export const FINAL_SANIYE = 7.4;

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

// ---------- 1) Flipping panels ----------
const AKIS = ["k01", "k03", "k04", "k05", "k06", "k07", "k08", "k09", "k10", "k11", "k12", "k13", "k02", "k10", "k12"];
const SURELER = [9, 8, 7, 7, 6, 5, 5, 4, 4, 3, 3, 3, 3, 2, 2]; // accelerating, in frames
const BASLAR = SURELER.reduce<number[]>((a, s, i) => [...a, i === 0 ? 0 : a[i - 1] + SURELER[i - 1]], []);
const AKIS_SON = BASLAR[BASLAR.length - 1] + SURELER[SURELER.length - 1];
const BASLIK_BAS = 52; // "SON SEFER" slams while the panels are still flipping
const SAYFA_BAS = 100; // the comic page takes over

const Panel: React.FC<{ ad: string; i: number; yas: number }> = ({ ad, i, yas }) => {
  // yas = frames since this panel arrived. It turns in like a page from one edge, then stays under the next ones.
  const soldan = i % 2 === 0;
  const don = interpolate(yas, [0, 4], [soldan ? -95 : 95, 0], { extrapolateRight: "clamp" });
  const egim = (random(`e${i}`) - 0.5) * 9;
  const dx = (random(`x${i}`) - 0.5) * 70;
  const dy = (random(`y${i}`) - 0.5) * 90;
  const zoom = 1.02 + yas * 0.004;
  return (
    <AbsoluteFill style={{ perspective: 1800 }}>
      <div
        style={{
          position: "absolute",
          left: 90 + dx,
          top: 170 + dy,
          width: 900,
          height: 1580,
          transformOrigin: soldan ? "left center" : "right center",
          transform: `rotate(${egim}deg) rotateY(${don}deg)`,
          background: "white",
          padding: 14,
          border: `7px solid ${MUREKKEP}`,
          boxShadow: "18px 22px 0 rgba(0,0,0,0.55)",
        }}
      >
        <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden", border: `5px solid ${MUREKKEP}` }}>
          <Img src={kare(ad)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }} />
          <Raster />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const PanelAkisi: React.FC = () => {
  const frame = useCurrentFrame();
  // Slow push-in and a slight roll on the whole pile, like the camera rushing through a comic.
  const kam = interpolate(frame, [0, SAYFA_BAS], [1, 1.18]);
  const rol = interpolate(frame, [0, SAYFA_BAS], [-2, 2]);
  // After the list runs out the panels keep coming, fastest, until the page takes over.
  const hepsi: { ad: string; bas: number; i: number }[] = AKIS.map((ad, i) => ({ ad, bas: BASLAR[i], i }));
  for (let b = AKIS_SON, j = 0; b < SAYFA_BAS; b += 2, j++) hepsi.push({ ad: AKIS[j % AKIS.length], bas: b, i: AKIS.length + j });
  const gorunen = hepsi.filter((p) => p.bas <= frame).slice(-4);
  const flas = hepsi.some((p) => frame - p.bas === 0 && p.i % 3 === 2);
  return (
    <AbsoluteFill style={{ background: MUREKKEP, transform: `scale(${kam}) rotate(${rol}deg)` }}>
      {gorunen.map((p) => (
        <Panel key={p.i} ad={p.ad} i={p.i} yas={frame - p.bas} />
      ))}
      {flas ? <AbsoluteFill style={{ background: KIRMIZI, opacity: 0.35, mixBlendMode: "screen" }} /> : null}
    </AbsoluteFill>
  );
};

const Baslik: React.FC = () => {
  const frame = useCurrentFrame();
  const g = spring({ frame, fps: FINAL_FPS, config: { damping: 11, stiffness: 180 } });
  const olcek = interpolate(g, [0, 1], [2.4, 1]);
  const cikis = interpolate(frame, [SAYFA_BAS - BASLIK_BAS - 6, SAYFA_BAS - BASLIK_BAS], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: cikis }}>
      <div
        style={{
          transform: `scale(${olcek}) rotate(-3deg)`,
          background: KIRMIZI,
          border: `8px solid ${MUREKKEP}`,
          boxShadow: `14px 14px 0 ${MUREKKEP}`,
          padding: "6px 44px 0",
          textAlign: "center",
        }}
      >
        <div style={{ fontFamily: "Bebas Neue", fontSize: 250, lineHeight: 0.95, color: "white", letterSpacing: 6 }}>SON SEFER</div>
        <div style={{ fontFamily: "Special Elite", fontSize: 44, color: KAGIT, paddingBottom: 18, letterSpacing: 4 }}>BÖLÜM 1</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 3) The choice page ----------
type Nokta = [number, number];
const kirp = (p: Nokta[]) => `polygon(${p.map(([x, y]) => `${x}px ${y}px`).join(",")})`;
const P1: Nokta[] = [[48, 330], [1032, 330], [1032, 840], [48, 960]];
const P2: Nokta[] = [[48, 1000], [1032, 880], [1032, 1400], [48, 1400]];

const SecimPaneli: React.FC<{
  koseler: Nokta[]; resim: string; konum: string; yazi: string; ek: string; renk: string; kirmizi?: boolean; gecikme: number; soldan: boolean; yaziKay?: number;
}> = ({ koseler, resim, konum, yazi, ek, renk, kirmizi, gecikme, soldan, yaziKay = 0 }) => {
  const frame = useCurrentFrame() - gecikme;
  const g = spring({ frame, fps: FINAL_FPS, config: { damping: 13, stiffness: 160 } });
  const x = interpolate(g, [0, 1], [soldan ? -1150 : 1150, 0]);
  const don = interpolate(g, [0, 1], [soldan ? -8 : 8, 0]);
  const zoom = interpolate(frame, [0, 120], [1.12, 1.0], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const yaziG = spring({ frame: frame - 7, fps: FINAL_FPS, config: { damping: 9, stiffness: 200 } });
  const ys = Math.min(...koseler.map((k) => k[1]));
  const ya = Math.max(...koseler.map((k) => k[1]));
  return (
    <AbsoluteFill style={{ transform: `translateX(${x}px) rotate(${don}deg)` }}>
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

export const SonSeferFinal: React.FC = () => {
  const toplam = f(FINAL_SANIYE);
  const sesli = BASLAR.filter((_, i) => i < 10 && i % 2 === 0);
  return (
    <AbsoluteFill style={{ background: MUREKKEP }}>
      <Sequence durationInFrames={SAYFA_BAS} layout="none">
        <PanelAkisi />
      </Sequence>
      <Sequence from={BASLIK_BAS} durationInFrames={SAYFA_BAS - BASLIK_BAS} layout="none">
        <Baslik />
      </Sequence>
      <Sequence from={SAYFA_BAS} layout="none">
        <SecimSayfasi />
      </Sequence>

      {/* Nevzat's closing question over the flipping panels (the same take as the episode). */}
      <Ses src="voice/son-sefer-b01/18-hikaye-nevzat.wav" at={8} v={1} />
      <Ses src="sfx/hikaye/yagmur.mp3" at={0} v={0.12} sure={toplam} loop />
      <Ses src="sfx/hikaye/gerilim-drone.wav" at={0} v={0.25} sure={SAYFA_BAS + 10} />
      {sesli.map((b) => (
        <Ses key={b} src="sfx/hikaye/sayfa-cevir.wav" at={b} v={0.35} sure={12} />
      ))}
      <Ses src="sfx/hikaye/whoosh-agir.wav" at={BASLIK_BAS - 8} v={0.45} />
      <Ses src="sfx/hikaye/kitap-kapan.wav" at={BASLIK_BAS} v={0.7} />
      <Ses src="sfx/hikaye/vurgu-boom.wav" at={SAYFA_BAS} v={0.55} />
      <Ses src="sfx/hikaye/kitap-kapan.wav" at={SAYFA_BAS + 6} v={0.5} />
      <Ses src="sfx/hikaye/kitap-kapan.wav" at={SAYFA_BAS + 12} v={0.5} />
      <Ses src="sfx/hikaye/kart-vurus.wav" at={SAYFA_BAS + 18} v={0.5} />
    </AbsoluteFill>
  );
};
