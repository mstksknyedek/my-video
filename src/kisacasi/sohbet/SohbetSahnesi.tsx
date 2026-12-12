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
  /** Message type (KURAL-KITABI 5.3-5.4): a voice message with its length label, or a message deleted after it is read. */
  readonly tur?: "sesli" | "silindi";
  /** Length shown on a voice message ("4:37"); the joke can be the length, the voice itself stays short. */
  readonly sesliSure?: string;
  /** The phone owner's face in the corner from this message on (KURAL-KITABI 5.5). */
  readonly yuz?: Ifade;
};

/** The five fixed corner faces, drawn by scripts/ifade_uret.py into public/brand/ifade/. */
export type Ifade = "normal" | "saskin" | "bikkin" | "panik" | "sinsi";

/** Opening frame (KURAL-KITABI 4): a lock screen with one notification instead of an empty chat. */
export type Acilis =
  /** The first message arrives as a notification; its voice plays on the lock screen. */
  | { readonly tur: "bildirim"; readonly gonderen: string }
  /** "14 cevapsız arama": the phone buzzes, then the chat opens. */
  | { readonly tur: "cevapsiz"; readonly gonderen: string; readonly sayi: number }
  /** The first message is a voice message ("Sesli mesaj · 3:12"); it plays on the lock screen. */
  | { readonly tur: "sesli"; readonly gonderen: string; readonly sure: string }
  /** A group message: the group's name, then "<writer>: <text>"; the first message plays on the lock screen. */
  | { readonly tur: "grup"; readonly gonderen: string }
  /** The first message lands as a notification, is read aloud, then turns into "Bu mesaj silindi" on the lock screen. */
  | { readonly tur: "silindi"; readonly gonderen: string };

/** Group chat members other than the phone owner: the name and colour shown above their bubbles. */
export type GrupUyesi = { readonly ad: string; readonly renk: string };

/** Openings whose first message is already read aloud on the lock screen. */
const sesliAcilis = (a?: Acilis) => !!a && a.tur !== "cevapsiz";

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
  /** Lock-screen opening; without it the chat opens directly (old videos). */
  readonly acilis?: Acilis;
  /** Group chat (Aile Grubu): voice key -> name and colour above that member's bubbles; header lists the names. */
  readonly grup?: Readonly<Record<string, GrupUyesi>>;
  /** Soft background melody under every video; defaults to VARSAYILAN_MUZIK, `null` turns it off. */
  readonly muzik?: Efekt | null;
};

// CC0 (reasanka, Freesound 383023), no credit needed. Kept very quiet under the voices.
// KURAL-KITABI v2 10.5: channel handle shown as a faint watermark.
const FILIGRAN = "@kısacasıtv";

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
// The lock screen covers the whole frame (and the logo) for at least the first 2 s (KURAL-KITABI 4.4).
const ACILIS_EN_AZ = 2.0;
// A deleted-message opening keeps the lock screen up a little longer so "Bu mesaj silindi" can be read.
const SILINDI_EK = 0.9;

// KURAL-KITABI v2 10.3: every bubble is on screen, fully readable, at least 0.2 s before its voice starts.
const OKUMA_ONCESI = 0.2;

/** gelir: the bubble lands; ses: its voice starts (OKUMA_ONCESI later, except on the lock screen). */
type Zaman = { yazmaBaslar: number; gelir: number; ses: number; sure: number };

const zamanla = (h: Hikaye, sesler: SohbetProps["sesler"]): Zaman[] => {
  let t = h.acilis?.tur === "cevapsiz" ? ACILIS_EN_AZ : 0.15;
  return h.satirlar.map((s, i) => {
    if (i === 0 && sesliAcilis(h.acilis)) {
      // First message is read aloud on the lock screen, right after the notification sound.
      const sure = sesler?.[0]?.sure ?? tahminiSure(s.metin);
      t = Math.max(ACILIS_EN_AZ, 0.35 + sure + 0.15) + (h.acilis?.tur === "silindi" ? SILINDI_EK : 0);
      return { yazmaBaslar: 0, gelir: 0.35, ses: 0.35, sure };
    }
    t += s.bekle ?? 0;
    const yazmaBaslar = t;
    const gelir = t + yazmaSuresi(s.metin);
    const ses = gelir + OKUMA_ONCESI;
    const sure = sesler?.[i]?.sure ?? tahminiSure(s.metin);
    t = ses + Math.max(0.5, sure + ARA);
    return { yazmaBaslar, gelir, ses, sure };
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
      (son.ses + son.sure + (hikaye.soru ? SORU_GECIKME + SORU_SURESI : SON_BEKLEME)) * FPS,
    ),
    props: { ...props, hikaye, sesler },
  };
};

/* ------------------------------------------------------------------------------------------ */
/* Layout (1080x1920 coordinates measured on the scene image)                                 */
/* ------------------------------------------------------------------------------------------ */

const SOHBET = { x: 118, y: 462, w: 844, h: 1205 };
// KURAL-KITABI v2 10.2: big text (at least 60 px on the 1080 px frame), at most 3 lines per bubble,
// at most 5 bubbles on screen at once.
const BALON_MAX = 770;
const YAZI = 60;
const SATIR = 74;
const EN_FAZLA_BALON = 5;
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
const SESLI_SATIRI = 84;
const AD_SATIRI = 40;
const balonYuksekligi = (h: Hikaye, s: SohbetSatiri) =>
  satirSayisi(s.metin) * SATIR + DOLGU_Y * 2 + SAAT_SATIRI + (s.tur === "sesli" ? SESLI_SATIRI : 0) +
  (h.grup?.[s.kim] ? AD_SATIRI : 0);

/** When the lock screen lifts (0 = no lock screen). */
const acilisSonu = (h: Hikaye, z: Zaman[]) =>
  !h.acilis
    ? 0
    : !sesliAcilis(h.acilis)
      ? ACILIS_EN_AZ
      : Math.max(ACILIS_EN_AZ, z[0].gelir + z[0].sure + 0.15) + (h.acilis.tur === "silindi" ? SILINDI_EK : 0);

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
  tur?: SohbetSatiri["tur"];
  sesliSure?: string;
  /** 0..1 how much of the voice message has played. */
  ilerleme: number;
  /** The message has been deleted (tur "silindi"). */
  silindi: boolean;
  /** Group chat: who wrote it. */
  uye?: GrupUyesi;
}> = ({
  metin,
  ben,
  saat,
  giris,
  sarsinti,
  kelime,
  tur,
  sesliSure,
  ilerleme,
  silindi,
  uye,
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
    {uye ? (
      <div style={{ height: AD_SATIRI, font: `800 32px "${BODY_FONT}"`, color: uye.renk, whiteSpace: "nowrap" }}>{uye.ad}</div>
    ) : null}
    {tur === "sesli" ? <SesliMesaj ben={ben} sure={sesliSure ?? "0:12"} ilerleme={ilerleme} /> : null}
    {silindi ? (
      // Replaces the text in place: one line, so the bubble keeps its height and never overlaps the name.
      <div
        style={{
          height: SATIR,
          display: "flex",
          alignItems: "center",
          gap: 12,
          whiteSpace: "nowrap",
          font: `italic 600 ${YAZI}px "${BODY_FONT}"`,
          color: "#8A8F87",
        }}
      >
        <svg width={38} height={38} viewBox="0 0 40 40">
          <circle cx={20} cy={20} r={16} stroke="#8A8F87" strokeWidth={4} fill="none" />
          <path d="M9 31 L31 9" stroke="#8A8F87" strokeWidth={4} />
        </svg>
        Bu mesaj silindi
      </div>
    ) : (
      <div style={{ font: FONT, lineHeight: `${SATIR}px`, color: "#1F1F1F" }}>
        {metin.split(" ").map((k, i) => (
          <span key={i} style={{ opacity: i < kelime ? 1 : 0 }}>
            {i > 0 ? " " : ""}
            {k}
          </span>
        ))}
      </div>
    )}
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
  const yukseklik = hikaye.satirlar.map((s) => balonYuksekligi(hikaye, s));
  const kilitSonu = acilisSonu(hikaye, z);
  const altlar: number[] = [];
  yukseklik.reduce((y, h, i) => ((altlar[i] = y + BOSLUK + h), altlar[i]), 0);
  // Keep the newest bubble in view and push everything older than the last EN_FAZLA_BALON above the top.
  const kaydirma = (i: number) =>
    Math.max(0, altlar[i] + BOSLUK - SOHBET.h, i >= EN_FAZLA_BALON ? altlar[i - EN_FAZLA_BALON] + BOSLUK / 2 : 0);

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
            // Long fixed names ("Ev Sahibi Kemal Bey") shrink to fit instead of being cut off.
            font: `700 ${Math.min(46, Math.floor(380 / Math.max(1, genislik(hikaye.kisiAdi) / YAZI)))}px "${BODY_FONT}"`,
            color: "#1F1F1F",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {hikaye.kisiAdi}
        </div>
        <div style={{ font: `700 28px "${BODY_FONT}"`, color: karsiYaziyor ? "#1FA855" : "#8A8F87", marginTop: 2 }}>
          {karsiYaziyor
            ? `${hikaye.grup?.[hikaye.satirlar[yazan].kim]?.ad.replace(" ❤️", "").concat(" ") ?? ""}yazıyor${nokta}`
            : hikaye.grup
              ? [...new Set(Object.values(hikaye.grup).map((u) => u.ad.replace(" ❤️", "")))].concat("Sen").join(", ")
              : "çevrimiçi"}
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
                kelime={Infinity}
                tur={s.tur}
                sesliSure={s.sesliSure}
                ilerleme={Math.min(1, Math.max(0, (t - z[i].ses) / Math.max(0.1, z[i].sure)))}
                silindi={s.tur === "silindi" && t >= z[i].ses + z[i].sure + 0.5}
                uye={hikaye.grup?.[s.kim]}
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
        <SoruKarti soru={hikaye.soru} baslar={z[z.length - 1].ses + z[z.length - 1].sure + SORU_GECIKME} />
      ) : null}
      <EtkilesimCubugu
        soruBaslar={hikaye.soru ? z[z.length - 1].ses + z[z.length - 1].sure + SORU_GECIKME : null}
      />

      {/* Phone owner's reaction in the corner (KURAL-KITABI 5.5) */}
      {hikaye.acilis ? <KoseYuz hikaye={hikaye} z={z} /> : null}

      {/* Lock-screen opening, over everything for the first seconds (KURAL-KITABI 4) */}
      {hikaye.acilis && t < kilitSonu + 0.4 ? (
        <KilitEkrani hikaye={hikaye} sonu={kilitSonu} />
      ) : null}

      {/* KURAL-KITABI v2 10.5: faint channel watermark in the middle of the screen */}
      <div
        style={{
          position: "absolute",
          top: 900,
          width: 1080,
          textAlign: "center",
          font: `800 72px "${BODY_FONT}"`,
          color: "#000000",
          opacity: 0.17,
          pointerEvents: "none",
        }}
      >
        {FILIGRAN}
      </div>

      {/* Sound */}
      {hikaye.acilis ? (
        <Audio
          name="Açılış"
          src={staticFile(hikaye.acilis.tur === "cevapsiz" ? "sfx/titresim.wav" : "sfx/bildirim.wav")}
          volume={hikaye.acilis.tur === "cevapsiz" ? 0.6 : 0.3}
        />
      ) : null}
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
        <Sequence from={Math.round((z[z.length - 1].ses + z[z.length - 1].sure + SORU_GECIKME) * fps)}>
          <Audio name="Soru" src={staticFile("sfx/pop.mp3")} volume={0.35} />
        </Sequence>
      ) : null}
      {hikaye.satirlar.map((s, i) => {
        const ses = sesler?.[i];
        const ben = s.kim === hikaye.ben;
        return (
          <React.Fragment key={i}>
            {i === 0 && sesliAcilis(hikaye.acilis) ? null : (
            <Sequence from={Math.round(z[i].gelir * fps)} durationInFrames={fps}>
              <Audio
                name={`${i + 1} ${ben ? "gönder" : "bildirim"}`}
                src={staticFile(ben ? "sfx/pop.mp3" : "sfx/bildirim.wav")}
                volume={ben ? 0.25 : 0.18}
              />
            </Sequence>
            )}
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
              <Sequence from={Math.round(z[i].ses * fps)}>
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

/* ------------------------------------------------------------------------------------------ */
/* Rulebook pieces: voice message, corner face, lock screen                                   */
/* ------------------------------------------------------------------------------------------ */

const SesliMesaj: React.FC<{ ben: boolean; sure: string; ilerleme: number }> = ({ ben, sure, ilerleme }) => {
  const frame = useCurrentFrame();
  const cubuklar = 26;
  const renk = ben ? "#1FA855" : "#3B9BE8";
  return (
    <div style={{ height: SESLI_SATIRI, display: "flex", alignItems: "center", gap: 16 }}>
      <svg width={56} height={56} viewBox="0 0 56 56">
        <circle cx={28} cy={28} r={28} fill={renk} />
        {ilerleme > 0 && ilerleme < 1 ? (
          <g fill="#fff">
            <rect x={19} y={16} width={6} height={24} rx={2} />
            <rect x={31} y={16} width={6} height={24} rx={2} />
          </g>
        ) : (
          <path d="M22 15 L41 28 L22 41 Z" fill="#fff" />
        )}
      </svg>
      <div style={{ display: "flex", alignItems: "center", gap: 5, height: 50 }}>
        {Array.from({ length: cubuklar }, (_, i) => {
          const calan = i / cubuklar < ilerleme;
          const h = 10 + Math.abs(Math.sin(i * 1.7) * 30) + (calan && ilerleme < 1 ? Math.abs(Math.sin(frame * 0.5 + i)) * 8 : 0);
          return <div key={i} style={{ width: 6, height: h, borderRadius: 3, background: calan ? renk : "#B8BDB5" }} />;
        })}
      </div>
      <div style={{ font: `800 30px "${BODY_FONT}"`, color: "#5A5F57", whiteSpace: "nowrap" }}>{sure}</div>
    </div>
  );
};

const KoseYuz: React.FC<{ hikaye: Hikaye; z: Zaman[] }> = ({ hikaye, z }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  let ifade: Ifade = "normal";
  let degisti = 0;
  hikaye.satirlar.forEach((s, i) => {
    if (s.yuz && t >= z[i].gelir + 0.3 && s.yuz !== ifade) {
      ifade = s.yuz;
      degisti = z[i].gelir + 0.3;
    }
  });
  const pop = spring({ frame: frame - degisti * fps, fps, config: { damping: 9, stiffness: 160 } });
  return (
    <div
      style={{
        position: "absolute",
        right: 22,
        top: 40,
        width: 210,
        height: 210,
        borderRadius: 105,
        overflow: "hidden",
        border: "7px solid #FFFFFF",
        boxShadow: "0 6px 18px rgba(60,30,10,0.35)",
        background: "#FBF1DD",
        transform: `scale(${degisti ? interpolate(pop, [0, 1], [0.8, 1]) : 1}) rotate(${Math.sin(frame / 20) * 2}deg)`,
      }}
    >
      <Img src={staticFile(`brand/ifade/${ifade}.png`)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
};

const KilitEkrani: React.FC<{ hikaye: Hikaye; sonu: number }> = ({ hikaye, sonu }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const a = hikaye.acilis!;
  // Unlock: the whole lock screen slides up and away.
  const kalk = interpolate(t, [sonu, sonu + 0.35], [0, -1920], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  // The phone buzzes twice for missed calls; a message notification just lands.
  const titre =
    a.tur === "cevapsiz" && (t % 1.0 < 0.35) ? Math.sin(frame * 2.6) * 9 : 0;
  const cevapsiz = a.tur === "cevapsiz";
  return (
    <AbsoluteFill style={{ transform: `translateY(${kalk}px)` }}>
      <Img
        src={staticFile("brand/sohbet-sahne.webp")}
        style={{ width: 1080, height: 1920, filter: "blur(28px) brightness(0.4)", transform: "scale(1.35)", transformOrigin: "50% 100%" }}
      />
      <div style={{ position: "absolute", top: 250, width: 1080, textAlign: "center", color: "#fff" }}>
        <div style={{ font: `800 190px/1 "${BODY_FONT}"`, letterSpacing: -4 }}>{hikaye.saat}</div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 720,
          width: 960,
          borderRadius: 48,
          background: "rgba(255,255,255,0.96)",
          padding: "40px 44px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
          transform: `translateX(${titre}px)`,
          display: "flex",
          gap: 34,
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 150,
            height: 150,
            borderRadius: 75,
            overflow: "hidden",
            flexShrink: 0,
            background: "#E51C0F",
            position: "relative",
          }}
        >
          {hikaye.kisiFoto ? (
            <Img src={staticFile(hikaye.kisiFoto)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          ) : null}
        </div>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, font: `700 32px "${BODY_FONT}"`, color: "#6B6F68" }}>
            <span
              style={{
                width: 38,
                height: 38,
                borderRadius: 10,
                background: cevapsiz ? "#E51C0F" : "#1FA855",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width={24} height={24} viewBox="0 0 24 24">
                {cevapsiz ? (
                  <path
                    d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"
                    fill="#fff"
                  />
                ) : (
                  <path d="M4 4h16v12H7l-3 3z" fill="#fff" />
                )}
              </svg>
            </span>
            {cevapsiz ? "TELEFON · şimdi" : "MESAJ · şimdi"}
          </div>
          <div style={{ font: `800 58px/1.15 "${BODY_FONT}"`, color: "#1F1F1F", marginTop: 10 }}>{a.gonderen}</div>
          <div style={{ font: `800 68px/1.15 "${BODY_FONT}"`, color: cevapsiz ? "#E51C0F" : "#1F1F1F", marginTop: 8 }}>
            {a.tur === "cevapsiz" ? (
              `${a.sayi} cevapsız arama`
            ) : a.tur === "sesli" ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 16 }}>
                <svg width={56} height={56} viewBox="0 0 24 24">
                  <rect x={8} y={2} width={8} height={13} rx={4} fill="#1FA855" />
                  <path d="M5 11a7 7 0 0 0 14 0M12 18v4" stroke="#1FA855" strokeWidth={2.4} fill="none" strokeLinecap="round" />
                </svg>
                Sesli mesaj · {a.sure}
              </span>
            ) : a.tur === "silindi" && t >= sonu - SILINDI_EK ? (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 16, fontStyle: "italic", color: "#8A8F87", fontWeight: 600 }}>
                <svg width={56} height={56} viewBox="0 0 40 40">
                  <circle cx={20} cy={20} r={16} stroke="#8A8F87" strokeWidth={4} fill="none" />
                  <path d="M9 31 L31 9" stroke="#8A8F87" strokeWidth={4} />
                </svg>
                Bu mesaj silindi
              </span>
            ) : a.tur === "grup" ? (
              `${hikaye.grup?.[hikaye.satirlar[0].kim]?.ad ?? ""}: ${hikaye.satirlar[0].metin}`
            ) : (
              hikaye.satirlar[0].metin
            )}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
