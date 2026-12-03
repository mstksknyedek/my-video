import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  random,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import "../kisacasi/fonts";
import { BODY_FONT } from "../kisacasi/fonts";
import type { Cekim, KareProje } from "./tipler";

// "Limited animation" player: numbered stills (made in ChatGPT) cut to the voice track, with camera moves,
// effects, mouth flaps from the voice's loudness, film grain, vignette and reference-style subtitles.
// Data: src/kare/projeler/<proje>.ts, written by scripts/kare_proje.py. A missing frame shows a placeholder card.

const KL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const YUM = Easing.bezier(0.45, 0, 0.25, 1);
const GECIS = 6; // frames a dissolve / whip overlaps the previous shot

/* ---------- mouth ---------- */

/** Which mouth to show: loudness picks it, a state is held at least 2 frames so it doesn't flicker. */
const agiz = (zarf: number[] | undefined, i: number): "kapali" | "yari" | "acik" => {
  if (!zarf || i < 0 || i >= zarf.length) return "kapali";
  const sec = (v: number) => (v < 0.18 ? 0 : v < 0.5 ? 1 : 2);
  const k = i - (i % 2); // change only on even frames
  const v = Math.max(zarf[k] ?? 0, zarf[k + 1] ?? 0);
  return (["kapali", "yari", "acik"] as const)[sec(v)];
};

/* ---------- camera ---------- */

const kameraDegeri = (c: Cekim, f: number) => {
  const t = interpolate(f, [0, c.son - c.bas], [0, 1], { ...KL, easing: YUM });
  const k = {
    sabit: { s: [1.02, 1.05], x: [0, 0], y: [0, 0] },
    yaklas: { s: [1.0, 1.16], x: [0, 0], y: [0, 0] },
    uzaklas: { s: [1.16, 1.0], x: [0, 0], y: [0, 0] },
    sola: { s: [1.12, 1.12], x: [3, -3], y: [0, 0] },
    saga: { s: [1.12, 1.12], x: [-3, 3], y: [0, 0] },
    yukari: { s: [1.14, 1.14], x: [0, 0], y: [4, -4] },
    asagi: { s: [1.14, 1.14], x: [0, 0], y: [-4, 4] },
    "hizli-yaklas": { s: [1.0, 1.35], x: [0, 0], y: [0, 0] },
  }[c.kamera] ?? { s: [1.02, 1.05], x: [0, 0], y: [0, 0] };
  const ara = (a: number[]) => a[0] + (a[1] - a[0]) * t;
  let s = ara(k.s);
  let x = ara(k.x);
  let y = ara(k.y);
  if (c.efekt.includes("yumruk")) s += interpolate(f, [0, 3, 10], [0.18, 0.12, 0], KL);
  if (c.efekt.includes("sarsinti")) {
    const g = interpolate(f, [0, 14], [1.6, 0], KL);
    x += (random(`sx${c.bas}-${f}`) - 0.5) * g;
    y += (random(`sy${c.bas}-${f}`) - 0.5) * g;
  }
  if (c.efekt.includes("titreme")) {
    x += Math.sin(f * 1.7) * 0.25;
    y += Math.cos(f * 2.3) * 0.25;
  }
  if (c.efekt.includes("kalp")) s += Math.max(0, Math.sin((f / 30) * Math.PI * 2.4)) * 0.015;
  return { s, x, y };
};

/* ---------- one shot ---------- */

const YerTutucu: React.FC<{ c: Cekim; agizDurumu: string }> = ({ c, agizDurumu }) => (
  <AbsoluteFill
    style={{
      background: "linear-gradient(160deg, #23303A, #121820)",
      color: "#E9E2D2",
      fontFamily: BODY_FONT,
      alignItems: "center",
      justifyContent: "center",
      padding: 90,
      textAlign: "center",
      gap: 30,
    }}
  >
    <div style={{ fontSize: 170, fontWeight: 700, color: "#F2B84B", letterSpacing: 4 }}>{c.etiket.split("/")[0]}</div>
    {c.konusma ? <div style={{ fontSize: 40, opacity: 0.7 }}>ağız: {agizDurumu}</div> : null}
    <div style={{ fontSize: 46, lineHeight: 1.3, maxWidth: 880 }}>{c.aciklama}</div>
    <div style={{ fontSize: 34, opacity: 0.55 }}>görsel bekleniyor · {c.kamera}</div>
  </AbsoluteFill>
);

const Plan: React.FC<{ c: Cekim; proje: KareProje }> = ({ c, proje }) => {
  const f = useCurrentFrame(); // local to the shot (Sequence)
  const { s, x, y } = kameraDegeri(c, f);
  const durum = c.konusma ? agiz(proje.zarflar[c.konusma.dosya], c.bas + f - c.konusma.bas) : "kapali";
  const dosya = c.dosyalar[durum] ?? c.dosyalar.kapali ?? null;
  // dissolve / whip in, over the previous shot
  const giris = c.gecis === "erime" || c.gecis === "savurma" ? interpolate(f, [0, GECIS], [0, 1], KL) : 1;
  const savur = c.gecis === "savurma" ? interpolate(f, [0, GECIS], [18, 0], { ...KL, easing: Easing.out(Easing.cubic) }) : 0;
  const karart = c.gecis === "karartma" ? interpolate(f, [0, 8], [1, 0], KL) : 0;
  return (
    <AbsoluteFill style={{ opacity: giris, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          scale: `${s * (c.zum ?? 1)}`,
          transformOrigin: c.odak ? `${c.odak[0] * 100}% ${c.odak[1] * 100}%` : "50% 50%",
          translate: `${x + savur}% ${y}%`,
          filter: savur ? `blur(${savur * 0.8}px)` : undefined,
        }}
      >
        {dosya ? (
          <Img src={staticFile(dosya)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <YerTutucu c={c} agizDurumu={durum} />
        )}
      </AbsoluteFill>
      {c.efekt.includes("flas") ? (
        <AbsoluteFill style={{ background: "white", opacity: interpolate(f, [0, 2, 9], [0.9, 0.7, 0], KL) }} />
      ) : null}
      {karart ? <AbsoluteFill style={{ background: "black", opacity: karart }} /> : null}
    </AbsoluteFill>
  );
};

/* ---------- film texture ---------- */

const Doku: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.09, mixBlendMode: "overlay" }}>
        <filter id="tanecik">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={f % 60} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#tanecik)" />
      </svg>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.45) 100%)" }} />
    </AbsoluteFill>
  );
};

/* ---------- subtitles (short, one line, yellow, centred low) ---------- */

const Altyazi: React.FC<{ proje: KareProje }> = ({ proje }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = proje.altyazi.find((s) => f >= s.bas && f < s.son + 8);
  if (!a) return null;
  const t = (f - a.bas) / fps;
  return (
    <div
      style={{
        position: "absolute",
        top: 1330,
        left: 80,
        width: 920,
        textAlign: "center",
        fontFamily: BODY_FONT,
        fontWeight: 700,
        fontSize: 58,
        lineHeight: 1.2,
        color: "#FFD84A",
        WebkitTextStroke: "11px #111",
        paintOrder: "stroke fill",
        textShadow: "0 5px 0 rgba(0,0,0,0.35)",
      }}
    >
      {a.kelimeler.map(([k, bas], i) => (
        <span key={i} style={{ color: t >= bas - 0.05 && t < (a.kelimeler[i + 1]?.[1] ?? 99) ? "#FFFFFF" : "#FFD84A" }}>
          {k}
          {i < a.kelimeler.length - 1 ? " " : ""}
        </span>
      ))}
    </div>
  );
};

/* ---------- scene ambience ---------- */

const Ortam: React.FC<{ o: NonNullable<KareProje["ortamlar"]>[number]; proje: KareProje }> = ({ o, proje }) => {
  const sure = o.son - o.bas;
  return (
    <Sequence from={o.bas} durationInFrames={sure} name={`Ortam ${o.dosya.split("/").pop()}`}>
      <Audio
        src={staticFile(o.dosya)}
        loop
        volume={(f) => {
          const abs = o.bas + f;
          const konusma = proje.sesler.some((s) => abs >= s.bas - 4 && abs < s.bas + (proje.zarflar[s.dosya]?.length ?? 0) + 4);
          const kenar = interpolate(f, [0, 10, sure - 10, sure], [0, 1, 1, 0], KL);
          // RULE: ambience never masks speech: quiet under the scene, much quieter while someone talks
          return o.ses * kenar * (konusma ? 0.22 : 0.6);
        }}
      />
    </Sequence>
  );
};

/* ---------- music ---------- */

const Muzik: React.FC<{ m: NonNullable<KareProje["muzik"]>; proje: KareProje }> = ({ m, proje }) => {
  const bas = m.bas ?? 0;
  const sure = (m.son ?? proje.sure) - bas;
  return (
    <Sequence from={bas} durationInFrames={sure} name="Müzik">
      <Audio
        src={staticFile(m.dosya)}
        trimBefore={Math.round((m.baslangic ?? 0) * proje.fps)}
        loop
        volume={(f) => {
          const abs = bas + f;
          const konusma = proje.sesler.some((s) => abs >= s.bas - 6 && abs < s.bas + (proje.zarflar[s.dosya]?.length ?? 0) + 6);
          const kenar = interpolate(f, [0, 24, sure - 18, sure], [0, 1, 1, 0], KL);
          return m.ses * kenar * (konusma ? 0.55 : 1);
        }}
      />
    </Sequence>
  );
};

/* ---------- closing card: the question for the comments, inside the central safe zone ---------- */

const SonKart: React.FC<{ k: NonNullable<KareProje["sonKart"]> }> = ({ k }) => {
  const f = useCurrentFrame();
  const gir = (gecikme: number) =>
    interpolate(f - gecikme, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const yazi: React.CSSProperties = {
    fontFamily: BODY_FONT,
    color: "white",
    textAlign: "center",
    WebkitTextStroke: "10px black",
    paintOrder: "stroke fill",
    textShadow: "0 6px 24px rgba(0,0,0,0.7)",
  };
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 90px" }}>
      <AbsoluteFill style={{ background: "linear-gradient(transparent 25%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.55) 62%, transparent 80%)", opacity: gir(0) }} />
      <div style={{ ...yazi, fontSize: 44, letterSpacing: 4, opacity: gir(0), marginBottom: 36, color: "#f3d98b" }}>{k.baslik}</div>
      <div style={{ ...yazi, fontSize: 82, lineHeight: 1.15, opacity: gir(12), transform: `translateY(${(1 - gir(12)) * 30}px)` }}>
        {k.soru}
      </div>
    </AbsoluteFill>
  );
};

/* ---------- the film ---------- */

export const KareVideo: React.FC<{ proje: KareProje }> = ({ proje }) => (
  <AbsoluteFill style={{ backgroundColor: "black" }}>
    {proje.cekimler.map((c, i) => {
      const bindirme = c.gecis === "erime" || c.gecis === "savurma" ? GECIS : 0;
      const bas = Math.max(0, c.bas - (i > 0 ? bindirme : 0));
      return (
        <Sequence key={i} name={`${i + 1} · ${c.etiket}`} from={bas} durationInFrames={c.son - bas}>
          <Plan c={{ ...c, bas }} proje={proje} />
        </Sequence>
      );
    })}
    <Doku />
    <Altyazi proje={proje} />
    {proje.sonKart ? (
      <Sequence name="Son kart" from={proje.sonKart.bas}>
        <SonKart k={proje.sonKart} />
      </Sequence>
    ) : null}
    {proje.sesler.map((s, i) => (
      <Audio key={`v${i}`} name={`Ses ${i + 1}`} src={staticFile(s.dosya)} from={s.bas} volume={s.ses} />
    ))}
    {proje.sfx.map((s, i) => (
      <Audio key={`s${i}`} name={`Efekt ${i + 1}`} src={staticFile(s.dosya)} from={s.bas} volume={s.ses} />
    ))}
    {(proje.ortamlar ?? []).map((o, i) => (
      <Ortam key={`o${i}`} o={o} proje={proje} />
    ))}
    {proje.muzik ? <Muzik m={proje.muzik} proje={proje} /> : null}
  </AbsoluteFill>
);
