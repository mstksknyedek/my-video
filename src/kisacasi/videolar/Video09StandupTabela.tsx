import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, interpolate, Sequence, staticFile, Track, useCurrentFrame } from "remotion";
import "../fonts";
import { AboneHatirlatma } from "../AboneHatirlatma";
import { MUREKKEP } from "../karakterler/animasyon";
import { StandupSahneKisi, kisiDurumu, type Durak } from "../karakterler/StandupSahneKisi";
import { LogoBadge } from "../LogoBadge";
import { ShortsCaptions } from "../ShortsCaptions";
import { StandupSahnesi, type KadrajDurak } from "../StandupSahnesi";
import { PunchlineYazisi, SesYazisi } from "../StandupYazilar";

// Video #9 "Tabelanın Arkası" (stand-up, Derya; text strategy/standup/metinler-06-trafik-derya.md #2), 1080x1920, 30 fps.
// Voice: Gemini TTS with an acting direction per line (public/voice/09-standup-tabela, sped up 1.1-1.28x, long pauses
// trimmed); each <Audio> starts on its line's first word. Layout: logo y 100-195 · stage and Derya · texts y 1090-1330 ·
// reminder pills y 1170 · captions y 1340.

const KL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// start frame of each of the 13 voice lines
const S = [4, 172, 343, 514, 654, 843, 905, 974, 1073, 1404, 1527, 1694, 1910] as const;
const E = [166, 337, 508, 646, 835, 902, 971, 1065, 1396, 1513, 1624, 1898, 2042] as const; // end frame of each line
const SON = 2067;
const LAUGH = 1630; // the audience laughs after the punchline
const PUNCH2 = 1567; // "Sadece bakmamıştım"
const TIIT = 294; // "Tıııt!" (car horn)
const TABELA = 1234; // "Kırmızı tabela. Girilmez."

// Derya's walk: arrival frame, stage x, depth (0 back .. 1 front), tone, wait before walking on.
const DERYA: readonly Durak[] = [
  { kare: 0, x: 380, d: 0.55, ton: "sakin", bekle: 162 },
  { kare: 188, x: 560, d: 0.9, ton: "heyecan", bekle: 149 },
  { kare: 353, x: 520, d: 0.45, ton: "sakin", bekle: 155 },
  { kare: 524, x: 700, d: 0.95, ton: "heyecan", bekle: 112 },
  { kare: 668, x: 540, d: 0.8, ton: "heyecan", bekle: 167 },
  { kare: 847, x: 520, d: 0.7, ton: "sakin", bekle: 59 },
  { kare: 911, x: 760, d: 0.5, ton: "sakin", bekle: 60 },
  { kare: 978, x: 430, d: 1, ton: "vurgu", bekle: 87 },
  { kare: 1103, x: 650, d: 0.6, ton: "sakin", bekle: 243 },
  { kare: 1408, x: 560, d: 0.85, ton: "heyecan", bekle: 105 },
  { kare: 1523, x: 540, d: 1, ton: "punchline", bekle: 99 },
  { kare: 1636, x: 600, d: 0.5, ton: "kahkaha", bekle: 52 },
  { kare: 1700, x: 620, d: 0.55, ton: "sakin", bekle: 194 },
  { kare: 1920, x: 540, d: 0.8, ton: "sakin" },
];

const KADRAJ: readonly KadrajDurak[] = [
  { kare: 0, kadraj: "orta" },
  { kare: 514, kadraj: "yakin" },
  { kare: 843, kadraj: "orta" },
  { kare: 974, kadraj: "yakin" },
  { kare: 1404, kadraj: "orta" },
  { kare: 1521, kadraj: "yakin" },
  { kare: 1690, kadraj: "orta" },
  { kare: 1908, kadraj: "yakin" },
];

// frames in which Derya's mouth moves (the voice lines)
const KONUSUYOR: readonly [number, number][] = S.map((a, i) => [a, E[i]]);

/** The red "no entry" sign on a pole, standing on the stage right (appears at "Kırmızı tabela. Girilmez."). */
const Tabela: React.FC = () => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [TABELA, TABELA + 10], [0, 1], { ...KL, easing: Easing.out(Easing.back(2.4)) });
  const git = interpolate(frame, [E[10] + 40, E[10] + 52], [1, 0], KL);
  if (frame < TABELA) return null;
  return (
    <div style={{ position: "absolute", left: 676, top: 700, scale: String(t), opacity: git, transformOrigin: "50% 100%" }}>
      <svg width={150} height={300} viewBox="0 0 150 300">
        <rect x={68} y={120} width={14} height={176} fill="#9AA0AA" stroke={MUREKKEP} strokeWidth={5} />
        <circle cx={75} cy={70} r={62} fill="#D7191C" stroke={MUREKKEP} strokeWidth={6} />
        <circle cx={75} cy={70} r={52} fill="none" stroke="white" strokeWidth={5} />
        <rect x={34} y={58} width={82} height={24} rx={4} fill="white" />
      </svg>
    </div>
  );
};

export const Video09StandupTabela: React.FC = () => {
  const frame = useCurrentFrame();
  const kahkaha = interpolate(frame, [LAUGH, LAUGH + 10, LAUGH + 50, LAUGH + 90], [0, 1, 0.8, 0], KL);
  const odak = kisiDurumu(frame, DERYA).x;
  return (
    <AbsoluteFill style={{ backgroundColor: "#1A0A08" }}>
      <StandupSahnesi kadrajPlan={KADRAJ} kahkaha={kahkaha} odakX={odak}>
        <Tabela />
        <StandupSahneKisi kim="derya" plan={DERYA} boy={620} konusuyor={KONUSUYOR.some(([a, b]) => frame >= a && frame < b)} />
      </StandupSahnesi>

      <Track name="Ekran yazıları">
        <Sequence name="Kanca yazısı" from={6} durationInFrames={108}>
          <PunchlineYazisi satir="6 DAKİKA" ust={1150} />
        </Sequence>
        <Sequence name="TIIIT!" from={TIIT} durationInFrames={40}>
          <SesYazisi yazi="TIIIT!" ust={480} surme={40} />
        </Sequence>
        <Sequence name="6 DAKİKA" from={S[4]} durationInFrames={E[5] - S[4]}>
          <SesYazisi yazi="6 DAKİKA!" ust={480} renk="#F7C600" boyut={120} surme={E[5] - S[4]} />
        </Sequence>
        <Sequence name="Punchline 1" from={S[10]} durationInFrames={S[11] - S[10] - 20}>
          <PunchlineYazisi satir="ALTI DAKİKA HAKLIYDIM." ust={1090} />
        </Sequence>
        <Sequence name="Punchline 2" from={PUNCH2} durationInFrames={S[11] - PUNCH2 - 20}>
          <PunchlineYazisi satir="SADECE BAKMAMIŞTIM." ust={1260} />
        </Sequence>
      </Track>

      <Sequence name="Kapanış: beğen, yorum yap, abone ol" from={S[12]} durationInFrames={SON - S[12]}>
        <AboneHatirlatma />
      </Sequence>

      <ShortsCaptions
        name="Altyazı"
        durationInFrames={SON}
        beklemeMs={500}
        birlestirmeMs={1100}
        style={{ position: "absolute", top: 1340, left: 90, width: 900, fontSize: 66, columnGap: 28, wordSpacing: 10 }}
        captions={[
          { text: "Geçen", startMs: 133, endMs: 506, timestampMs: null, confidence: null },
          { text: " hafta", startMs: 506, endMs: 879, timestampMs: null, confidence: null },
          { text: " Kadıköy'de", startMs: 879, endMs: 1849, timestampMs: null, confidence: null },
          { text: " bir", startMs: 1849, endMs: 2098, timestampMs: null, confidence: null },
          { text: " sokak.", startMs: 2098, endMs: 2471, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Araba", startMs: 2471, endMs: 2844, timestampMs: null, confidence: null },
          { text: " sığıyor,", startMs: 2844, endMs: 3522, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " ama", startMs: 3522, endMs: 3770, timestampMs: null, confidence: null },
          { text: " sadece", startMs: 3770, endMs: 4206, timestampMs: null, confidence: null },
          { text: " iyi", startMs: 4206, endMs: 4454, timestampMs: null, confidence: null },
          { text: " niyetle.", startMs: 4454, endMs: 5509, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Karşıdan", startMs: 5733, endMs: 6478, timestampMs: null, confidence: null },
          { text: " bir", startMs: 6478, endMs: 6809, timestampMs: null, confidence: null },
          { text: " abi", startMs: 6809, endMs: 7324, timestampMs: null, confidence: null },
          { text: " geldi.", startMs: 7324, endMs: 7820, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Arabası", startMs: 7820, endMs: 8120, timestampMs: null, confidence: null },
          { text: " siyah,", startMs: 8120, endMs: 8317, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " kocaman.", startMs: 8317, endMs: 9177, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Burun", startMs: 9177, endMs: 9673, timestampMs: null, confidence: null },
          { text: " buruna!", startMs: 9673, endMs: 10709, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Tıııt!", startMs: 10709, endMs: 11205, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Ben", startMs: 11433, endMs: 11616, timestampMs: null, confidence: null },
          { text: " durdum.", startMs: 11616, endMs: 11935, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " O", startMs: 11935, endMs: 12026, timestampMs: null, confidence: null },
          { text: " durdu.", startMs: 12026, endMs: 12586, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Camı", startMs: 12586, endMs: 13206, timestampMs: null, confidence: null },
          { text: " açmadım,", startMs: 13206, endMs: 13570, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " o", startMs: 13570, endMs: 13966, timestampMs: null, confidence: null },
          { text: " da", startMs: 13966, endMs: 14102, timestampMs: null, confidence: null },
          { text: " açmadı.", startMs: 14102, endMs: 14852, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Direksiyona", startMs: 14852, endMs: 15399, timestampMs: null, confidence: null },
          { text: " yapışmışız,", startMs: 15399, endMs: 16314, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " göz", startMs: 16314, endMs: 16496, timestampMs: null, confidence: null },
          { text: " göze.", startMs: 16496, endMs: 16905, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Ulan", startMs: 17133, endMs: 17416, timestampMs: null, confidence: null },
          { text: " geri", startMs: 17416, endMs: 17699, timestampMs: null, confidence: null },
          { text: " git!", startMs: 17699, endMs: 17925, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Geri", startMs: 17925, endMs: 18395, timestampMs: null, confidence: null },
          { text: " git", startMs: 18395, endMs: 18621, timestampMs: null, confidence: null },
          { text: " lan!", startMs: 18621, endMs: 18847, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Gitmeyecek.", startMs: 18847, endMs: 20053, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Biliyorum.", startMs: 20053, endMs: 21525, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Altı", startMs: 21800, endMs: 22199, timestampMs: null, confidence: null },
          { text: " dakika.", startMs: 22199, endMs: 22758, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Altı!", startMs: 22758, endMs: 23157, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Arkadaki", startMs: 23157, endMs: 23875, timestampMs: null, confidence: null },
          { text: " motorcu", startMs: 23875, endMs: 24713, timestampMs: null, confidence: null },
          { text: " ayağını", startMs: 24713, endMs: 25352, timestampMs: null, confidence: null },
          { text: " yere", startMs: 25352, endMs: 25751, timestampMs: null, confidence: null },
          { text: " koydu,", startMs: 25751, endMs: 26230, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " çay", startMs: 26230, endMs: 26985, timestampMs: null, confidence: null },
          { text: " söyledi.", startMs: 26985, endMs: 27824, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Sonunda", startMs: 28100, endMs: 28578, timestampMs: null, confidence: null },
          { text: " abi", startMs: 28578, endMs: 28817, timestampMs: null, confidence: null },
          { text: " camı", startMs: 28817, endMs: 29352, timestampMs: null, confidence: null },
          { text: " indirdi.", startMs: 29352, endMs: 30044, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Kardeşim,", startMs: 30167, endMs: 31264, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " burası", startMs: 31264, endMs: 31642, timestampMs: null, confidence: null },
          { text: " tek", startMs: 31642, endMs: 31858, timestampMs: null, confidence: null },
          { text: " yön!", startMs: 31858, endMs: 32351, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Evet", startMs: 32467, endMs: 32782, timestampMs: null, confidence: null },
          { text: " abi,", startMs: 32782, endMs: 33034, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " ben", startMs: 33034, endMs: 33286, timestampMs: null, confidence: null },
          { text: " de", startMs: 33286, endMs: 33475, timestampMs: null, confidence: null },
          { text: " diyorum,", startMs: 33475, endMs: 33979, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " SEN", startMs: 33979, endMs: 34231, timestampMs: null, confidence: null },
          { text: " ters", startMs: 34231, endMs: 34546, timestampMs: null, confidence: null },
          { text: " geliyorsun!", startMs: 34546, endMs: 35491, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Abi", startMs: 35767, endMs: 36056, timestampMs: null, confidence: null },
          { text: " sakin", startMs: 36056, endMs: 36768, timestampMs: null, confidence: null },
          { text: " sakin", startMs: 36768, endMs: 37202, timestampMs: null, confidence: null },
          { text: " parmağını", startMs: 37202, endMs: 38244, timestampMs: null, confidence: null },
          { text: " kaldırdı,", startMs: 38244, endMs: 38895, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " arkamı", startMs: 38895, endMs: 39939, timestampMs: null, confidence: null },
          { text: " gösterdi.", startMs: 39939, endMs: 40591, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Döndüm.", startMs: 40591, endMs: 42404, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Kırmızı", startMs: 42404, endMs: 42983, timestampMs: null, confidence: null },
          { text: " tabela.", startMs: 42983, endMs: 44137, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Girilmez.", startMs: 44137, endMs: 45430, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Tam", startMs: 45430, endMs: 45720, timestampMs: null, confidence: null },
          { text: " üstümde.", startMs: 45720, endMs: 46519, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Altı", startMs: 46800, endMs: 47103, timestampMs: null, confidence: null },
          { text: " dakikadır", startMs: 47103, endMs: 47709, timestampMs: null, confidence: null },
          { text: " haklıydım,", startMs: 47709, endMs: 48315, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " ulan,", startMs: 48315, endMs: 48827, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " tabelaya", startMs: 48827, endMs: 49373, timestampMs: null, confidence: null },
          { text: " hiç", startMs: 49373, endMs: 49615, timestampMs: null, confidence: null },
          { text: " bakmadan!", startMs: 49615, endMs: 50424, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Geri", startMs: 56467, endMs: 56737, timestampMs: null, confidence: null },
          { text: " geri", startMs: 56737, endMs: 57267, timestampMs: null, confidence: null },
          { text: " çıktım,", startMs: 57267, endMs: 57645, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " abi", startMs: 57645, endMs: 57861, timestampMs: null, confidence: null },
          { text: " selam", startMs: 57861, endMs: 58384, timestampMs: null, confidence: null },
          { text: " verdi,", startMs: 58384, endMs: 58708, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " ben", startMs: 58708, endMs: 58924, timestampMs: null, confidence: null },
          { text: " de", startMs: 58924, endMs: 59086, timestampMs: null, confidence: null },
          { text: " verdim.", startMs: 59086, endMs: 59669, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Yirmi", startMs: 59669, endMs: 59993, timestampMs: null, confidence: null },
          { text: " metre", startMs: 59993, endMs: 60766, timestampMs: null, confidence: null },
          { text: " geri", startMs: 60766, endMs: 61036, timestampMs: null, confidence: null },
          { text: " vites,", startMs: 61036, endMs: 61360, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " sağ", startMs: 61360, endMs: 61576, timestampMs: null, confidence: null },
          { text: " ol", startMs: 61576, endMs: 62120, timestampMs: null, confidence: null },
          { text: " demeyi", startMs: 62120, endMs: 62498, timestampMs: null, confidence: null },
          { text: " unutmadım.", startMs: 62498, endMs: 63235, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Beğen,", startMs: 63667, endMs: 64048, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " yorum", startMs: 64048, endMs: 64429, timestampMs: null, confidence: null },
          { text: " yap,", startMs: 64429, endMs: 64683, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " abone", startMs: 64683, endMs: 65064, timestampMs: null, confidence: null },
          { text: " ol.", startMs: 65064, endMs: 65255, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " Önce", startMs: 65255, endMs: 65573, timestampMs: null, confidence: null },
          { text: " tabelaya", startMs: 65573, endMs: 66593, timestampMs: null, confidence: null },
          { text: " bak,", startMs: 66593, endMs: 66847, timestampMs: null, confidence: null, pageBreakAfter: true },
          { text: " sonra", startMs: 66847, endMs: 67228, timestampMs: null, confidence: null },
          { text: " sinirlen.", startMs: 67228, endMs: 67800, timestampMs: null, confidence: null, pageBreakAfter: true },
        ]}
      />

      <LogoBadge name="Logo" durationInFrames={SON} style={{ position: "absolute", top: 100, left: 80 }} />

      <Track name="Seslendirme">
        <Audio name="1 Geçen hafta Kadıköy'de" src={staticFile("voice/09-standup-tabela/01-derya.mp3")} volume={0.9} from={S[0]} />
        <Audio name="2 Karşıdan bir abi" src={staticFile("voice/09-standup-tabela/02-derya.mp3")} volume={0.9} from={S[1]} />
        <Audio name="3 Ben durdum" src={staticFile("voice/09-standup-tabela/03-derya.mp3")} volume={0.9} from={S[2]} />
        <Audio name="4 Ulan geri git" src={staticFile("voice/09-standup-tabela/04-derya.mp3")} volume={0.9} from={S[3]} />
        <Audio name="5 Altı dakika" src={staticFile("voice/09-standup-tabela/05-derya.mp3")} volume={0.9} from={S[4]} />
        <Audio name="6 Sonunda abi camı indirdi" src={staticFile("voice/09-standup-tabela/06-derya.mp3")} volume={0.9} from={S[5]} />
        <Audio name="7 Abi: Kardeşim" src={staticFile("voice/09-standup-tabela/07-derya-erkek.mp3")} volume={0.9} from={S[6]} />
        <Audio name="8 Evet abi" src={staticFile("voice/09-standup-tabela/08-derya.mp3")} volume={0.9} from={S[7]} />
        <Audio name="9 Abi sakin sakin" src={staticFile("voice/09-standup-tabela/09-derya.mp3")} volume={0.9} from={S[8]} />
        <Audio name="10 Altı dakikadır haklıydım" src={staticFile("voice/09-standup-tabela/10-derya.mp3")} volume={0.9} from={S[9]} />
        <Audio name="11 Punchline" src={staticFile("voice/09-standup-tabela/11-derya.mp3")} volume={0.95} from={S[10]} />
        <Audio name="12 Tag" src={staticFile("voice/09-standup-tabela/12-derya.mp3")} volume={0.9} from={S[11]} />
        <Audio name="13 Kapanış" src={staticFile("voice/09-standup-tabela/13-derya.mp3")} volume={0.95} from={S[12]} />
      </Track>

      <Track name="Ses efektleri">
        <Audio name="Kulüp uğultusu" src={staticFile("sfx/salon-ugultu.wav")} loop volume={0.1} />
        <Audio name="Korna" src={staticFile("sfx/korna.wav")} from={TIIT - 2} volume={0.55} />
        <Audio name="6 dakika rozeti" src={staticFile("sfx/pop.mp3")} from={S[4]} volume={0.4} />
        <Audio name="Tabela belirir" src={staticFile("sfx/pop.mp3")} from={TABELA} volume={0.5} />
        <Audio name="Seyirci kahkahası" src={staticFile("sfx/seyirci-kahkaha.wav")} from={LAUGH + 1} volume={0.7} />
        <Audio name="Beğen" src={staticFile("sfx/pop.mp3")} from={S[12]} volume={0.3} />
        <Audio name="Yorum" src={staticFile("sfx/pop.mp3")} from={S[12] + 18} volume={0.3} />
        <Audio name="Abone ol" src={staticFile("sfx/pop.mp3")} from={S[12] + 40} volume={0.35} />
        <Audio name="Zil" src={staticFile("sfx/bildirim.wav")} from={S[12] + 58} volume={0.4} />
      </Track>
    </AbsoluteFill>
  );
};
