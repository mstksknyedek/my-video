import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/fonts";
import React from "react";
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { SATIRLAR } from "./sonSeferB01Veri";

// "Hikâye modu" (strategy/hikaye-modu/KURAL-KITABI.md): Son Sefer, Bölüm 1.
// Comic frames with slow camera moves, one-word captions, a lock-screen notification and the closing choice card.
// Fonts: Bangers (captions) and Anton (card), both SIL OFL with Turkish letters (public/fonts/*-OFL.txt).

const CAPTION_FONT = "Bangers";
const CARD_FONT = "Anton";
await Promise.all([
  loadFont({ family: CAPTION_FONT, url: staticFile("fonts/Bangers-Regular.ttf") }),
  loadFont({ family: CARD_FONT, url: staticFile("fonts/Anton-Regular.ttf") }),
]);

export const FPS = 30;
const SARI = "#F2C200";
const KIRMIZI = "#D7263D";
const GECE = "#0E1A2B";

// Pause before each voice line (seconds), so effects have room and never get cut off.
// Indexes follow strategy/hikaye-modu/son-sefer/b01-ses.json.
const ONCE: Record<number, number> = { 0: 0.35, 2: 0.6, 4: 0.8, 5: 0.4, 6: 0.5, 7: 0.6, 8: 1.5, 10: 0.8, 11: 1.0, 12: 0.8, 13: 1.0, 14: 1.0, 15: 0.8, 16: 1.0, 17: 0.9 };
const VARSAYILAN_ARA = 0.45;
const KART_SURE = 4.6;

type Satir = (typeof SATIRLAR)[number] & { bas: number; son: number };

const satirlar: Satir[] = (() => {
  let t = 0;
  return SATIRLAR.map((s, i) => {
    t += ONCE[i] ?? VARSAYILAN_ARA;
    const bas = t;
    t += s.sure;
    return { ...s, bas, son: t };
  });
})();

const SON_SATIR = satirlar[satirlar.length - 1];
const KART_BAS = SON_SATIR.son + 0.35;
export const TOPLAM_SANIYE = KART_BAS + KART_SURE;

// Frames: each starts a little before its first line; k01 starts at 0. k06 starts with the phone ringing.
const ERKEN: Record<string, number> = { k06: 1.65 };
const kareler = (() => {
  const ilk: { ad: string; bas: number }[] = [];
  for (const s of satirlar) {
    if (!ilk.find((k) => k.ad === s.kare)) ilk.push({ ad: s.kare, bas: ilk.length === 0 ? 0 : s.bas - (ERKEN[s.kare] ?? 0.3) });
  }
  return ilk.map((k, i) => ({ ...k, son: i + 1 < ilk.length ? ilk[i + 1].bas : KART_BAS }));
})();

const satirBas = (i: number) => satirlar[i].bas;
const kareBas = (ad: string) => kareler.find((k) => k.ad === ad)!.bas;
const kareSon = (ad: string) => kareler.find((k) => k.ad === ad)!.son;

// Words shown in yellow and a step larger: the story's objects, numbers and the two choices.
const ANAHTAR = ["nevzat", "adımı", "sesi", "çanta", "milyon", "durak", "doksan", "polise", "karakol", "açma", "açayım", "tanıdık", "kaybol", "titredi"];
const anahtarMi = (w: string) => ANAHTAR.some((a) => w.toLocaleLowerCase("tr-TR").startsWith(a));

const f = (s: number) => Math.round(s * FPS);

const Kare: React.FC<{ ad: string; sure: number; i: number }> = ({ ad, sure, i }) => {
  const frame = useCurrentFrame();
  const p = frame / Math.max(1, f(sure));
  const iceri = i % 2 === 0;
  const scale = iceri ? interpolate(p, [0, 1], [1.04, 1.14]) : interpolate(p, [0, 1], [1.14, 1.05]);
  const x = interpolate(p, [0, 1], i % 3 === 0 ? [-14, 14] : i % 3 === 1 ? [12, -12] : [0, 0]);
  const y = interpolate(p, [0, 1], i % 3 === 2 ? [16, -16] : [0, 0]);
  const opacity = interpolate(frame, [0, 6], [i === 0 ? 1 : 0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ opacity, overflow: "hidden" }}>
      <Img
        src={staticFile(`hikaye/son-sefer/b01/${ad}.png`)}
        style={{ width: "100%", height: "100%", objectFit: "cover", transform: `translate(${x}px, ${y}px) scale(${scale})` }}
      />
    </AbsoluteFill>
  );
};

const Sarsinti: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // A short camera jolt on the shock beat (second notification).
  const frame = useCurrentFrame();
  const t0 = f(satirBas(15));
  const d = frame - t0;
  const amp = d >= 0 && d < 12 ? (12 - d) * 1.6 : 0;
  return (
    <AbsoluteFill style={{ transform: `translate(${Math.sin(d * 2.1) * amp}px, ${Math.cos(d * 1.7) * amp}px)` }}>
      {children}
    </AbsoluteFill>
  );
};

const Altyazi: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const s = satirlar.find((x, i) => i > 0 && t >= x.bas && t < x.son + 0.15);
  if (!s) return null;
  const k = s.kelimeler.find((w) => t - s.bas >= w.baslangic && t - s.bas < w.bitis) ?? s.kelimeler[s.kelimeler.length - 1];
  const kBas = s.bas + k.baslangic;
  const pop = spring({ frame: frame - f(kBas), fps: FPS, config: { damping: 12, stiffness: 260 }, durationInFrames: 8 });
  const vurgu = anahtarMi(k.kelime);
  const telefon = s.kim === "hikaye-remzi";
  const gri = s.kim === "hikaye-gri";
  return (
    <div
      style={{
        position: "absolute",
        top: 1180,
        left: 60,
        width: 860,
        textAlign: "center",
        fontFamily: CAPTION_FONT,
        fontSize: vurgu ? 150 : 124,
        letterSpacing: 2,
        color: vurgu ? SARI : telefon ? "#9BE7FF" : gri ? "#C9CED6" : "white",
        WebkitTextStroke: "12px #0a0a0a",
        paintOrder: "stroke fill",
        textShadow: "0 8px 0 rgba(0,0,0,0.55)",
        transform: `scale(${interpolate(pop, [0, 1], [0.7, 1])}) rotate(${vurgu ? -3 : 0}deg)`,
      }}
    >
      {k.kelime.toLocaleUpperCase("tr-TR")}
    </div>
  );
};

const Manset: React.FC = () => {
  // First frame headline (at most 6 words), shown while the narrator says the same line.
  const frame = useCurrentFrame();
  const son = f(satirlar[0].son + 0.3);
  const op = interpolate(frame, [son - 6, son], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const s = { fontFamily: CAPTION_FONT, fontSize: 132, lineHeight: 1.0, WebkitTextStroke: "12px #0a0a0a", paintOrder: "stroke fill" as const, textShadow: "0 8px 0 rgba(0,0,0,0.55)" };
  return (
    <div style={{ position: "absolute", top: 230, left: 60, width: 860, textAlign: "center", opacity: op }}>
      <div style={{ ...s, color: "white" }}>SON YOLCU İNDİ.</div>
      <div style={{ ...s, color: SARI, transform: "rotate(-3deg)", marginTop: 18 }}>ÇANTASI İNMEDİ.</div>
    </div>
  );
};

const Bildirim: React.FC<{ metin: string; ust: number; bas: number }> = ({ metin, ust, bas }) => {
  const frame = useCurrentFrame();
  const g = spring({ frame: frame - f(bas), fps: FPS, config: { damping: 14 } });
  if (frame < f(bas)) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: ust,
        left: 70,
        width: 820,
        padding: "26px 30px",
        borderRadius: 34,
        background: "rgba(20,24,32,0.82)",
        border: "2px solid rgba(255,255,255,0.12)",
        boxShadow: "0 18px 40px rgba(0,0,0,0.5)",
        color: "white",
        fontFamily: "Inter, sans-serif",
        transform: `translateY(${interpolate(g, [0, 1], [-60, 0])}px)`,
        opacity: g,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: "rgba(255,255,255,0.7)" }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: "#3a3f4a" }} />
        <div style={{ fontWeight: 700, color: "white" }}>Bilinmeyen numara</div>
        <div style={{ marginLeft: "auto" }}>şimdi</div>
      </div>
      <div style={{ fontSize: 44, fontWeight: 600, marginTop: 14, lineHeight: 1.2 }}>{metin}</div>
    </div>
  );
};

const Arama: React.FC = () => {
  // Remzi calls Nevzat's phone in the dashboard holder (dolmuş drivers use phones, not radios).
  const frame = useCurrentFrame();
  const g = spring({ frame, fps: FPS, config: { damping: 14 } });
  const nabiz = 0.6 + 0.4 * Math.abs(Math.sin(frame / 8));
  return (
    <div
      style={{
        position: "absolute", top: 150, left: 120, width: 720, padding: "22px 30px", borderRadius: 60,
        background: "rgba(20,24,32,0.85)", border: "2px solid rgba(255,255,255,0.12)", color: "white",
        fontFamily: "Inter, sans-serif", display: "flex", alignItems: "center", gap: 22,
        transform: `translateY(${interpolate(g, [0, 1], [-60, 0])}px)`, opacity: g,
      }}
    >
      <div style={{ width: 70, height: 70, borderRadius: 35, background: "#2fbf5b", opacity: nabiz }} />
      <div>
        <div style={{ fontSize: 44, fontWeight: 700 }}>Remzi Abi</div>
        <div style={{ fontSize: 30, color: "rgba(255,255,255,0.7)" }}>Durak · hoparlörde</div>
      </div>
    </div>
  );
};

const SecimKarti: React.FC = () => {
  const frame = useCurrentFrame();
  const a = spring({ frame, fps: FPS, config: { damping: 15 } });
  const b = spring({ frame: frame - 5, fps: FPS, config: { damping: 15 } });
  const alt = interpolate(frame, [14, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const nabiz = 1 + Math.sin(frame / 5) * 0.02;
  return (
    <AbsoluteFill>
      <Img src={staticFile("hikaye/son-sefer/b01/k13.png")} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(6px) brightness(0.35)", transform: "scale(1.1)" }} />
      <div style={{ position: "absolute", top: 210, left: 60, width: 860, textAlign: "center", fontFamily: CARD_FONT, fontSize: 50, letterSpacing: 8, color: "rgba(255,255,255,0.85)" }}>
        SON SEFER · BÖLÜM 1
      </div>
      <div style={{ position: "absolute", top: 330, left: 60, width: 860, height: 900 }}>
        <div
          style={{
            position: "absolute", inset: 0, background: SARI,
            clipPath: "polygon(0 0, 100% 0, 100% 38%, 0 58%)",
            transform: `translateX(${interpolate(a, [0, 1], [-900, 0])}px)`,
          }}
        >
          <div style={{ position: "absolute", top: 70, width: "100%", textAlign: "center", fontFamily: CARD_FONT, fontSize: 230, color: GECE, transform: `scale(${nabiz})` }}>AÇ</div>
        </div>
        <div
          style={{
            position: "absolute", inset: 0, background: KIRMIZI,
            clipPath: "polygon(0 62%, 100% 42%, 100% 100%, 0 100%)",
            transform: `translateX(${interpolate(b, [0, 1], [900, 0])}px)`,
          }}
        >
          <div style={{ position: "absolute", top: 600, width: "100%", textAlign: "center", fontFamily: CARD_FONT, fontSize: 170, color: "white", transform: `scale(${nabiz})` }}>KARAKOL</div>
        </div>
        <div style={{ position: "absolute", top: 395, width: "100%", textAlign: "center", fontFamily: CAPTION_FONT, fontSize: 110, color: "white", WebkitTextStroke: "10px #0a0a0a", paintOrder: "stroke fill", opacity: alt }}>
          MI?
        </div>
      </div>
      <div style={{ position: "absolute", top: 1280, left: 60, width: 860, textAlign: "center", opacity: alt, fontFamily: CARD_FONT, color: "white" }}>
        <div style={{ fontSize: 64, letterSpacing: 4 }}>YORUMLARA YAZ</div>
        <div style={{ fontSize: 46, color: "rgba(255,255,255,0.8)", marginTop: 6 }}>
          <span style={{ color: SARI }}>AÇ</span> ya da <span style={{ color: KIRMIZI }}>KARAKOL</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Ses: React.FC<{ src: string; at: number; v?: number; sure?: number; loop?: boolean }> = ({ src, at, v = 0.6, sure, loop }) => (
  <Sequence from={f(at)} durationInFrames={sure ? f(sure) : undefined} layout="none">
    <Audio src={staticFile(`sfx/hikaye/${src}`)} volume={v} loop={loop} />
  </Sequence>
);

export const SonSeferBolum1: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const ic = ["k01", "k03", "k04", "k05", "k06"];
  return (
    <AbsoluteFill style={{ backgroundColor: GECE }}>
      <Sarsinti>
        {kareler.map((k, i) => (
          <Sequence key={k.ad} from={f(k.bas)} durationInFrames={f(k.son - k.bas) + 6}>
            <Kare ad={k.ad} sure={k.son - k.bas} i={i} />
          </Sequence>
        ))}
      </Sarsinti>
      {/* vignette */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)" }} />
      <Sequence durationInFrames={f(satirlar[0].son + 0.4)}>
        <Manset />
      </Sequence>
      <Sequence from={0} durationInFrames={f(KART_BAS)}>
        <Altyazi />
      </Sequence>
      <Sequence from={f(satirBas(8) - 1.4)} durationInFrames={f(satirlar[8].son - satirBas(8) + 1.6)}>
        <Arama />
      </Sequence>
      <Sequence from={f(satirBas(14) - 0.5)} durationInFrames={f(kareSon("k12") - satirBas(14) + 0.5)}>
        <Bildirim metin="Çantayı açma. Sabaha kadar sende kalsın." ust={150} bas={0} />
        <Bildirim metin="Polise gidersen 1999'u herkes öğrenir." ust={420} bas={satirBas(15) - satirBas(14)} />
      </Sequence>
      <Sequence from={f(KART_BAS)}>
        <SecimKarti />
      </Sequence>

      {/* Voice */}
      {satirlar.map((s) => (
        <Sequence key={s.dosya} from={f(s.bas)} layout="none">
          <Audio src={staticFile(s.dosya)} volume={s.kim === "hikaye-remzi" ? 0.85 : 1} />
        </Sequence>
      ))}

      {/* Ambience: rain all through (quieter inside), wipers while driving, a drone once the bag is found. */}
      <Ses src="yagmur.mp3" at={0} v={0.13} loop sure={durationInFrames / FPS} />
      {ic.map((ad) => (
        <Ses key={ad} src="silecek.mp3" at={kareBas(ad)} v={0.09} loop sure={kareSon(ad) - kareBas(ad)} />
      ))}
      <Ses src="silecek.mp3" at={kareBas("k13")} v={0.09} loop sure={KART_BAS - kareBas("k13")} />
      <Ses src="yagmur.mp3" at={kareBas("k02")} v={0.12} loop sure={kareSon("k02") - kareBas("k02")} />
      <Ses src="yagmur.mp3" at={kareBas("k07")} v={0.12} loop sure={kareSon("k07") - kareBas("k07")} />
      <Ses src="yagmur.mp3" at={kareBas("k09")} v={0.14} loop sure={kareSon("k09") - kareBas("k09")} />
      <Ses src="gerilim-drone.wav" at={kareBas("k08")} v={0.22} loop sure={KART_BAS - kareBas("k08") + 1} />

      {/* Effects: every small action has its sound, placed so it finishes before the shot changes. */}
      <Ses src="arac-gecis.wav" at={kareBas("k02") + 0.2} v={0.35} />
      <Ses src="kapi-carpma.wav" at={satirlar[2].son + 0.1} v={0.4} />
      <Ses src="para-hisirti.wav" at={satirBas(4) - 0.7} v={0.55} />
      <Ses src="telefon-zil.wav" at={satirBas(8) - 1.55} v={0.4} />
      <Ses src="kapi-carpma.wav" at={satirBas(10) - 0.7} v={0.35} />
      <Ses src="adim-su.wav" at={satirBas(10) + 0.4} v={0.3} />
      <Ses src="adim-su.wav" at={satirBas(10) + 1.1} v={0.25} />
      <Ses src="adim-su.wav" at={satirBas(10) + 1.8} v={0.2} />
      <Ses src="adim-su.wav" at={satirBas(12) - 0.6} v={0.4} />
      <Ses src="adim-su.wav" at={satirBas(12) + 1.4} v={0.3} />
      <Ses src="lamba.mp3" at={kareBas("k09")} v={0.12} sure={kareSon("k09") - kareBas("k09")} loop />
      <Ses src="titresim.mp3" at={satirBas(13) - 0.95} v={0.6} />
      <Ses src="titresim.mp3" at={satirlar[13].son + 0.05} v={0.5} />
      <Ses src="bildirim.wav" at={satirBas(14) - 0.5} v={0.45} />
      <Ses src="bildirim.wav" at={satirBas(15) - 0.5} v={0.45} />
      <Ses src="vurgu-boom.wav" at={satirlar[15].son + 0.05} v={0.5} />
      <Ses src="kart-vurus.wav" at={KART_BAS} v={0.5} />
    </AbsoluteFill>
  );
};
