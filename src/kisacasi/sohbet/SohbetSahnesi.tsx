import { Audio } from "@remotion/media";
import React from "react";
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BODY_FONT } from "../fonts";

// "Yazıyor..." series: a story told as a chat on the drawn phone in public/brand/sohbet-sahne.webp.
// A story is only data (who wrote what); timing, typing, scrolling, voices and sounds all follow from it.
// Voice files come from scripts/tts.py (public/voice/<klasor>/zamanlama.json); without them the video
// still renders silently with durations estimated from text length, so a script can be previewed first.

/* ------------------------------------------------------------------------------------------ */
/* Data                                                                                       */
/* ------------------------------------------------------------------------------------------ */

export type SohbetSatiri = {
  /** Character key, as in voice/sesler.json. */
  readonly kim: string;
  readonly metin: string;
  /** Acting direction for the voice ("alaycı ve hızlı"); used by scripts/tts.py for Gemini voices. */
  readonly ton?: string;
  /** Extra pause before this message, in seconds (for comic timing). */
  readonly bekle?: number;
  /** Sound reaction that fits the moment (gasp, hit, cash register...), file in public/sfx/. */
  readonly efekt?: Efekt;
  /** Shake the bubble when it lands (shock, anger). */
  readonly sars?: boolean;
};

export type Efekt = {
  readonly dosya: string;
  readonly ses?: number;
  /** Seconds after the bubble lands; negative = before it (a riser building up). */
  readonly gecikme?: number;
};

export type Hikaye = {
  /** Name in the chat header ("Canımın İçi"). */
  readonly kisiAdi: string;
  /** Optional profile picture in public/ (e.g. "brand/avatar-k.png"); otherwise the initial is drawn. */
  readonly kisiFoto?: string;
  /** Which character owns the phone: their messages are on the right. */
  readonly ben: string;
  /** Folder under public/voice/ written by scripts/tts.py. */
  readonly sesKlasoru: string;
  /** Clock time of the first message, "14:38". */
  readonly saat: string;
  readonly satirlar: readonly SohbetSatiri[];
  /** Background sound of the place (market, kitchen...), looped quietly under the whole video. */
  readonly ortam?: Efekt;
  /** Question to the viewer shown at the end, to get comments ("Sizin de böyle bir enişteniz var mı?"). */
  readonly soru?: string;
  /** Soft background melody under every video; defaults to VARSAYILAN_MUZIK, `null` turns it off. */
  readonly muzik?: Efekt | null;
};

// CC0 (reasanka, Freesound 383023), no credit needed. Kept very quiet under the voices.
const VARSAYILAN_MUZIK: Efekt = { dosya: "short-ukulele-loop-01.mp3", ses: 0.07 };

export type SohbetProps = {
  readonly hikaye: Hikaye;
  /** Filled by calculateMetadata: each line's voice file and duration in seconds. */
  readonly sesler?: readonly ({ dosya: string; sure: number; kelimeler?: readonly { baslangic: number }[] } | null)[];
};

/* ------------------------------------------------------------------------------------------ */
/* Timing                                                                                     */
/* ------------------------------------------------------------------------------------------ */

const FPS = 30;
// Pace follows the owner's reference video (22 lines in 51 s): lines follow each other almost
// without a gap, so viewers never wait. Gemini voice files are trimmed at both ends, so a small
// positive gap keeps two voices from overlapping.
const ARA = 0.04; // gap after a voice line ends
const SON_BEKLEME = 0.3; // KURAL-KITABI 6.1: end on the strongest line, only a breath after the voice

// Short "yazıyor..." beat before each bubble; the text itself then fills in word by word with the voice.
const yazmaSuresi = (_metin: string) => 0.2;
// End question card: appears after the last message, held long enough to read and think.
const SORU_GECIKME = 0.5;
const SORU_SURESI = 3.5;
const tahminiSure = (metin: string) => Math.max(1.1, metin.length / 13);

type Zaman = { yazmaBaslar: number; gelir: number; sure: number };

const zamanla = (h: Hikaye, sesler: SohbetProps["sesler"]): Zaman[] => {
  let t = 0.15;
  return h.satirlar.map((s, i) => {
    t += s.bekle ?? 0;
    const yazmaBaslar = t;
    const gelir = t + yazmaSuresi(s.metin);
    const sure = sesler?.[i]?.sure ?? tahminiSure(s.metin);
    t = gelir + Math.max(0.5, sure + ARA);
    return { yazmaBaslar, gelir, sure };
  });
};

export const sohbetMetadata: CalculateMetadataFunction<SohbetProps> = async ({ props }) => {
  let sesler: SohbetProps["sesler"] = undefined;
  try {
    const r = await fetch(staticFile(`voice/${props.hikaye.sesKlasoru}/zamanlama.json`));
    if (r.ok) {
      const json = (await r.json()) as { dosya: string; sure: number; metin: string; kelimeler?: { baslangic: number }[] }[];
      // Only use a voice file if it still says the same text, so an edited script never plays stale audio.
      sesler = props.hikaye.satirlar.map((s, i) =>
        json[i] && json[i].metin === s.metin
          ? { dosya: json[i].dosya, sure: json[i].sure, kelimeler: json[i].kelimeler }
          : null,
      );
    }
  } catch {
    // No voice yet: silent preview.
  }
  // An avatar not drawn yet falls back to the initial instead of breaking the render.
  let hikaye = props.hikaye;
  if (hikaye.kisiFoto) {
    const ok = await fetch(staticFile(hikaye.kisiFoto)).then((r) => r.ok).catch(() => false);
    if (!ok) hikaye = { ...hikaye, kisiFoto: undefined };
  }
  const z = zamanla(hikaye, sesler);
  const son = z[z.length - 1];
  return {
    durationInFrames: Math.ceil(
      (son.gelir + son.sure + (hikaye.soru ? SORU_GECIKME + SORU_SURESI : SON_BEKLEME)) * FPS,
    ),
    props: { ...props, hikaye, sesler },
  };
};

/* ------------------------------------------------------------------------------------------ */
/* Layout (1080x1920 coordinates measured on the scene image)                                 */
/* ------------------------------------------------------------------------------------------ */

const SOHBET = { x: 118, y: 462, w: 844, h: 1205 };
const BALON_MAX = 640;
const YAZI = 44;
const SATIR = 56;
const DOLGU_X = 30;
const DOLGU_Y = 22;
const SAAT_SATIRI = 34;
const BOSLUK = 22;
const FONT = `700 ${YAZI}px "${BODY_FONT}"`;

let tuval: CanvasRenderingContext2D | null = null;
const genislik = (s: string) => {
  if (!tuval) tuval = document.createElement("canvas").getContext("2d");
  if (!tuval) return s.length * YAZI * 0.55;
  tuval.font = FONT;
  return tuval.measureText(s).width;
};

/** Word-wraps like the browser will, so bubble heights are known before they are drawn. */
const satirSayisi = (metin: string) => {
  const max = BALON_MAX - DOLGU_X * 2;
  let n = 1;
  let satir = "";
  for (const k of metin.split(" ")) {
    const aday = satir ? `${satir} ${k}` : k;
    if (genislik(aday) > max && satir) {
      n++;
      satir = k;
    } else satir = aday;
  }
  return n;
};
const balonYuksekligi = (metin: string) => satirSayisi(metin) * SATIR + DOLGU_Y * 2 + SAAT_SATIRI;

const saatEkle = (saat: string, dk: number) => {
  const [h, m] = saat.split(":").map(Number);
  const top = h * 60 + m + dk;
  return `${String(Math.floor(top / 60) % 24).padStart(2, "0")}:${String(top % 60).padStart(2, "0")}`;
};

/* ------------------------------------------------------------------------------------------ */
/* Pieces                                                                                     */
/* ------------------------------------------------------------------------------------------ */

const Tikler: React.FC = () => (
  <svg width={34} height={22} viewBox="0 0 34 22" style={{ marginLeft: 8 }}>
    <path d="M2 12 L8 18 L20 4" stroke="#3B9BE8" strokeWidth={3} fill="none" strokeLinecap="round" />
    <path d="M13 17 L14 18 L30 4" stroke="#3B9BE8" strokeWidth={3} fill="none" strokeLinecap="round" />
  </svg>
);

const Balon: React.FC<{
  metin: string;
  ben: boolean;
  saat: string;
  giris: number;
  sarsinti: number;
  /** How many words are spoken so far; the rest keep their space but stay invisible. */
  kelime: number;
}> = ({
  metin,
  ben,
  saat,
  giris,
  sarsinti,
  kelime,
}) => (
  <div
    style={{
      alignSelf: ben ? "flex-end" : "flex-start",
      maxWidth: BALON_MAX,
      background: ben ? "#DFF6C9" : "#FFFFFF",
      borderRadius: 30,
      borderTopRightRadius: ben ? 8 : 30,
      borderTopLeftRadius: ben ? 30 : 8,
      padding: `${DOLGU_Y}px ${DOLGU_X}px`,
      boxShadow: "0 4px 10px rgba(80,60,40,0.16)",
      transform: `translateX(${sarsinti}px) scale(${interpolate(giris, [0, 1], [0.6, 1])})`,
      transformOrigin: ben ? "bottom right" : "bottom left",
      opacity: Math.min(1, giris * 1.5),
    }}
  >
    <div style={{ font: FONT, lineHeight: `${SATIR}px`, color: "#1F1F1F" }}>
      {metin.split(" ").map((k, i) => (
        <span key={i} style={{ opacity: i < kelime ? 1 : 0 }}>
          {i > 0 ? " " : ""}
          {k}
        </span>
      ))}
    </div>
    <div
      style={{
        height: SAAT_SATIRI,
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        font: `700 26px "${BODY_FONT}"`,
        color: "#8A8F87",
      }}
    >
      {saat}
      {ben ? <Tikler /> : null}
    </div>
  </div>
);

const Profil: React.FC<{ ad: string; foto?: string }> = ({ ad, foto }) => (
  <div
    style={{
      position: "absolute",
      left: 228,
      top: 334,
      width: 120,
      height: 120,
      borderRadius: 60,
      overflow: "hidden",
      background: "#E51C0F",
      border: "4px solid #fff",
      boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      font: `700 60px "${BODY_FONT}"`,
    }}
  >
    {foto ? (
      <Img src={staticFile(foto)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    ) : (
      ad.charAt(0).toLocaleUpperCase("tr")
    )}
  </div>
);

/* ------------------------------------------------------------------------------------------ */
/* Composition                                                                                */
/* ------------------------------------------------------------------------------------------ */

export const SohbetSahnesi: React.FC<SohbetProps> = ({ hikaye, sesler }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const t = frame / fps;
  const z = zamanla(hikaye, sesler);
  const muzik = hikaye.muzik === undefined ? VARSAYILAN_MUZIK : hikaye.muzik;

  // Bubble positions and the scroll needed to keep the newest one in view.
  const yukseklik = hikaye.satirlar.map((s) => balonYuksekligi(s.metin));
  const altlar: number[] = [];
  yukseklik.reduce((y, h, i) => ((altlar[i] = y + BOSLUK + h), altlar[i]), 0);
  const kaydirma = (i: number) => Math.max(0, altlar[i] + BOSLUK - SOHBET.h);

  let gorunen = -1;
  z.forEach((zi, i) => {
    if (t >= zi.gelir) gorunen = i;
  });
  let kayma = 0;
  if (gorunen >= 0) {
    const once = gorunen > 0 ? kaydirma(gorunen - 1) : 0;
    const p = spring({ frame: frame - z[gorunen].gelir * fps, fps, config: { damping: 200 }, durationInFrames: 12 });
    kayma = interpolate(p, [0, 1], [once, kaydirma(gorunen)]);
  }

  // Words spoken so far in line i: from the voice's word timings, else spread over the estimated duration.
  const soylenen = (i: number) => {
    const kelimeler = hikaye.satirlar[i].metin.split(" ");
    const gecen = t - z[i].gelir;
    const zaman = sesler?.[i]?.kelimeler;
    if (zaman && zaman.length === kelimeler.length) return zaman.filter((k) => k.baslangic <= gecen).length;
    const agirlik = kelimeler.map((k) => k.length + 1);
    const toplam = agirlik.reduce((a, b) => a + b, 0);
    let birikim = 0;
    return agirlik.filter((a) => {
      const bas = (birikim / toplam) * z[i].sure;
      birikim += a;
      return bas <= gecen;
    }).length;
  };

  // Who is typing right now?
  const yazan = z.findIndex((zi) => t >= zi.yazmaBaslar && t < zi.gelir);
  const karsiYaziyor = yazan >= 0 && hikaye.satirlar[yazan].kim !== hikaye.ben;
  const benYaziyor = false;
  let yazilan = "";
  if (benYaziyor) {
    const m = hikaye.satirlar[yazan].metin;
    const oran = (t - z[yazan].yazmaBaslar) / (z[yazan].gelir - z[yazan].yazmaBaslar);
    yazilan = m.slice(0, Math.ceil(m.length * Math.min(1, oran * 1.15)));
  }
  const nokta = ".".repeat(1 + (Math.floor(frame / 8) % 3));

  return (
    <AbsoluteFill style={{ background: "#F2B48A" }}>
      <Img src={staticFile("brand/sohbet-sahne.webp")} style={{ width: 1080, height: 1920 }} />

      {/* Header: picture, name, status */}
      <Profil ad={hikaye.kisiAdi} foto={hikaye.kisiFoto} />
      <div style={{ position: "absolute", left: 370, top: 340, width: 380 }}>
        <div
          style={{
            font: `700 46px "${BODY_FONT}"`,
            color: "#1F1F1F",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {hikaye.kisiAdi}
        </div>
        <div style={{ font: `700 28px "${BODY_FONT}"`, color: karsiYaziyor ? "#1FA855" : "#8A8F87", marginTop: 2 }}>
          {karsiYaziyor ? `yazıyor${nokta}` : "çevrimiçi"}
        </div>
      </div>

      {/* Chat */}
      <div
        style={{
          position: "absolute",
          left: SOHBET.x,
          top: SOHBET.y,
          width: SOHBET.w,
          height: SOHBET.h,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: BOSLUK,
            padding: `${BOSLUK}px 26px 0`,
            transform: `translateY(${-kayma}px)`,
          }}
        >
          {hikaye.satirlar.map((s, i) =>
            i <= gorunen ? (
              <Balon
                key={i}
                metin={s.metin}
                ben={s.kim === hikaye.ben}
                saat={saatEkle(hikaye.saat, Math.floor(z[i].gelir / 12))}
                giris={spring({ frame: frame - z[i].gelir * fps, fps, config: { damping: 14, stiffness: 180 } })}
                kelime={soylenen(i)}
                sarsinti={
                  s.sars
                    ? Math.sin((frame - z[i].gelir * fps) * 2.2) *
                      interpolate(frame - z[i].gelir * fps, [0, 14], [18, 0], { extrapolateRight: "clamp" })
                    : 0
                }
              />
            ) : null,
          )}
        </div>
      </div>

      {/* Input box: covers the drawn "Mesaj" placeholder while the owner types */}
      {benYaziyor ? (
        <div
          style={{
            position: "absolute",
            left: 262,
            top: 1712,
            width: 352,
            height: 68,
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            overflow: "hidden",
            whiteSpace: "nowrap",
            font: `700 40px "${BODY_FONT}"`,
            color: "#1F1F1F",
          }}
        >
          {yazilan}
          <span style={{ opacity: frame % 16 < 8 ? 1 : 0, color: "#1FA855" }}>|</span>
        </div>
      ) : null}

      {/* End question to the viewer, then the always-moving like / comment / subscribe row */}
      {hikaye.soru ? (
        <SoruKarti soru={hikaye.soru} baslar={z[z.length - 1].gelir + z[z.length - 1].sure + SORU_GECIKME} />
      ) : null}
      <EtkilesimCubugu
        soruBaslar={hikaye.soru ? z[z.length - 1].gelir + z[z.length - 1].sure + SORU_GECIKME : null}
      />

      {/* Sound */}
      {hikaye.ortam ? (
        <Audio name="Ortam" src={staticFile(`sfx/${hikaye.ortam.dosya}`)} volume={hikaye.ortam.ses ?? 0.12} loop />
      ) : null}
      {muzik ? (
        <Audio
          name="Müzik"
          src={staticFile(`sfx/${muzik.dosya}`)}
          loop
          volume={(f) =>
            (muzik.ses ?? 0.07) *
            interpolate(f, [0, 10, durationInFrames - 25, durationInFrames], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      ) : null}
      {hikaye.soru ? (
        <Sequence from={Math.round((z[z.length - 1].gelir + z[z.length - 1].sure + SORU_GECIKME) * fps)}>
          <Audio name="Soru" src={staticFile("sfx/pop.mp3")} volume={0.35} />
        </Sequence>
      ) : null}
      {hikaye.satirlar.map((s, i) => {
        const ses = sesler?.[i];
        const ben = s.kim === hikaye.ben;
        return (
          <React.Fragment key={i}>
            <Sequence from={Math.round(z[i].gelir * fps)} durationInFrames={fps}>
              <Audio
                name={`${i + 1} ${ben ? "gönder" : "bildirim"}`}
                src={staticFile(ben ? "sfx/pop.mp3" : "sfx/bildirim.wav")}
                volume={ben ? 0.25 : 0.18}
              />
            </Sequence>
            {s.efekt ? (
              <Sequence from={Math.max(0, Math.round((z[i].gelir + (s.efekt.gecikme ?? 0)) * fps))}>
                <Audio
                  name={`${i + 1} tepki: ${s.efekt.dosya}`}
                  src={staticFile(`sfx/${s.efekt.dosya}`)}
                  volume={s.efekt.ses ?? 0.5}
                />
              </Sequence>
            ) : null}
            {ses ? (
              <Sequence from={Math.round(z[i].gelir * fps)}>
                <Audio name={`${i + 1} ${s.kim}: ${s.metin.slice(0, 20)}`} src={staticFile(ses.dosya)} volume={0.95} />
              </Sequence>
            ) : null}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------------------------------ */
/* Engagement: end question and the like / comment / subscribe row                            */
/* ------------------------------------------------------------------------------------------ */

const KIRMIZI = "#E51C0F";

const SoruKarti: React.FC<{ soru: string; baslar: number }> = ({ soru, baslar }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = frame - baslar * fps;
  if (f < 0) return null;
  const giris = spring({ frame: f, fps, config: { damping: 12, stiffness: 160 } });
  const ok = Math.sin(f * 0.25) * 8; // the arrow keeps pointing down at the comments
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.45)", opacity: interpolate(f, [0, 8], [0, 1], { extrapolateRight: "clamp" }) }} />
      <div
        style={{
          position: "absolute",
          left: 100,
          width: 880,
          top: 700,
          padding: "44px 48px 40px",
          borderRadius: 40,
          background: "#FFFFFF",
          boxShadow: "0 18px 50px rgba(0,0,0,0.35)",
          textAlign: "center",
          transform: `scale(${interpolate(giris, [0, 1], [0.5, 1])})`,
          opacity: interpolate(f, [0, 5], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            padding: "10px 26px",
            borderRadius: 999,
            background: KIRMIZI,
            color: "#FFFFFF",
            font: `800 34px "${BODY_FONT}"`,
            letterSpacing: 1,
          }}
        >
          <YorumIkonu boy={38} renk="#FFFFFF" /> SİZE SORUYORUZ
        </div>
        <div style={{ marginTop: 28, font: `800 58px/1.2 "${BODY_FONT}"`, color: "#1F1F1F" }}>{soru}</div>
        <div style={{ marginTop: 26, font: `700 38px "${BODY_FONT}"`, color: "#5B5F58" }}>
          Yorumlara yazın{" "}
          <span style={{ display: "inline-block", transform: `translateY(${ok}px)`, color: KIRMIZI }}>↓</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const BegenIkonu: React.FC<{ boy: number; renk: string }> = ({ boy, renk }) => (
  <svg width={boy} height={boy} viewBox="0 0 24 24" fill={renk}>
    <path d="M2 21h4V9H2v12zm20-11a2 2 0 0 0-2-2h-6.3l1-4.6v-.3c0-.4-.2-.8-.4-1.1L13.2 1 6.6 7.6c-.4.4-.6.9-.6 1.4V19a2 2 0 0 0 2 2h9c.8 0 1.5-.5 1.8-1.2l3-7.1c.1-.2.2-.5.2-.7v-2z" />
  </svg>
);

const YorumIkonu: React.FC<{ boy: number; renk: string }> = ({ boy, renk }) => (
  <svg width={boy} height={boy} viewBox="0 0 24 24" fill={renk}>
    <path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 1-2zm3 6v2h10V9H7zm0 4v2h7v-2H7z" />
  </svg>
);

const ZilIkonu: React.FC<{ boy: number; renk: string }> = ({ boy, renk }) => (
  <svg width={boy} height={boy} viewBox="0 0 24 24" fill={renk}>
    <path d="M12 22a2.5 2.5 0 0 0 2.5-2.5h-5A2.5 2.5 0 0 0 12 22zm7-6V11c0-3.3-2.2-6-5.3-6.7V3.5a1.7 1.7 0 0 0-3.4 0v.8C7.2 5 5 7.7 5 11v5l-2 2v1h18v-1l-2-2z" />
  </svg>
);

/** Small row at the very bottom that never stops moving: each button bobs in turn and the
 *  subscribe pill gives a "press" every 2.5 s. During the end question the comment button grows. */
const EtkilesimCubugu: React.FC<{ soruBaslar: number | null }> = ({ soruBaslar }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const giris = spring({ frame: frame - 6, fps, config: { damping: 14 } });
  const zipla = (faz: number) => Math.sin(frame * 0.14 - faz) * 7;
  const bas = frame % Math.round(fps * 2.5);
  const basma = interpolate(bas, [0, 5, 10, 16], [1, 0.88, 1.08, 1], { extrapolateRight: "clamp" });
  const soruF = soruBaslar === null ? -1 : frame - soruBaslar * fps;
  const yorumBuyu =
    soruF < 0 ? 1 : 1 + 0.35 * spring({ frame: soruF, fps, config: { damping: 10 } }) + 0.06 * Math.sin(soruF * 0.3);
  const yuvarlak = (icerik: React.ReactNode, faz: number, olcek = 1, vurgu = false) => (
    <div
      style={{
        width: 84,
        height: 84,
        borderRadius: 42,
        background: vurgu ? KIRMIZI : "rgba(255,255,255,0.95)",
        boxShadow: "0 6px 16px rgba(0,0,0,0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `translateY(${zipla(faz)}px) scale(${olcek})`,
      }}
    >
      {icerik}
    </div>
  );
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 1808,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: 26,
        opacity: giris,
        transform: `translateY(${interpolate(giris, [0, 1], [60, 0])}px)`,
      }}
    >
      {yuvarlak(<BegenIkonu boy={46} renk="#1F1F1F" />, 0)}
      {yuvarlak(<YorumIkonu boy={46} renk={soruF >= 0 ? "#FFFFFF" : "#1F1F1F"} />, 0.9, yorumBuyu, soruF >= 0)}
      <div
        style={{
          height: 84,
          padding: "0 30px",
          borderRadius: 42,
          background: KIRMIZI,
          boxShadow: "0 6px 16px rgba(0,0,0,0.35)",
          display: "flex",
          alignItems: "center",
          gap: 12,
          color: "#FFFFFF",
          font: `800 36px "${BODY_FONT}"`,
          transform: `translateY(${zipla(1.8)}px) scale(${basma})`,
        }}
      >
        <ZilIkonu boy={38} renk="#FFFFFF" />
        ABONE OL
      </div>
    </div>
  );
};
