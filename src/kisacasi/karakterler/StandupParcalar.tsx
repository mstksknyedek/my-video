import { Agiz } from "./Agiz";
import { agizAcikligi, KONTUR, MUREKKEP, nefes } from "./animasyon";

// Shared parts of the two stand-up comedians (Derya, Baris): expression numbers, eyes, brows,
// a mouth helper, the microphone, arms and the body motion. Designs (hair, clothes, face) stay in
// each character's own file. Full-body drawing: viewBox 600x1000, feet at y=985, head centre (300,200).

export type StandupIfade = "kendinden-emin" | "saskin" | "sinirli" | "ciddi" | "kahkaha";
export type MikrofonModu = "elde" | "agizda" | "standda";

export const STANDUP_GENISLIK = 600;
export const STANDUP_YUKSEKLIK = 1000;
/** Rendered height (px) of a stand-up character of a given `size` (width). */
export const standupBoy = (size: number): number => (size * STANDUP_YUKSEKLIK) / STANDUP_GENISLIK;

export type StandupProps = {
  /** Width in px; height is size * 5/3. */
  readonly size: number;
  readonly ifade: StandupIfade;
  readonly konusuyor: boolean;
  readonly mikrofon: MikrofonModu;
  /** Shrug: true or 0..1 (shoulders up, palms out, head tilt). */
  readonly omuzSilk?: boolean | number;
  /** Pacing on stage: legs swing, body bobs. Moving across the stage is up to the parent. */
  readonly yuru?: boolean;
  /** Which way the character faces (mirrors the drawing). Default "sag". */
  readonly yon?: "sag" | "sol";
  /** Shifts the blink schedule (frames). */
  readonly kirpmaGecikmesi?: number;
};

const sinirla = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const karis = (a: number, b: number, t: number) => a + (b - a) * t;

// ---------------------------------------------------------------- expressions
export type YuzParam = {
  /** Mouth curve (+ smile) and width. */
  readonly agizEgri: number;
  readonly agizGen: number;
  readonly yuvarlak: boolean;
  /** Eye scale, pupil scale, lid (0 = none, 0.5 = half shut). */
  readonly gozOlcek: number;
  readonly bebek: number;
  readonly kapak: number;
  /** Eyes are shut happy arcs. */
  readonly kapaliGulen: boolean;
  /** Brow: lift (negative = up), tilt (positive = inner ends down) per side [left, right]. */
  readonly kasYuk: readonly [number, number];
  readonly kasEgim: readonly [number, number];
};

export const yuzParam = (ifade: StandupIfade): YuzParam => {
  switch (ifade) {
    case "kendinden-emin":
      // smug: wide smirk, one brow up, eyes a touch narrowed
      return { agizEgri: 24, agizGen: 78, yuvarlak: false, gozOlcek: 1, bebek: 1, kapak: 0.14, kapaliGulen: false, kasYuk: [-2, -20], kasEgim: [0, -4] };
    case "saskin":
      return { agizEgri: 0, agizGen: 64, yuvarlak: true, gozOlcek: 1.22, bebek: 0.52, kapak: 0, kapaliGulen: false, kasYuk: [-30, -30], kasEgim: [-6, -6] };
    case "sinirli":
      return { agizEgri: -16, agizGen: 62, yuvarlak: false, gozOlcek: 0.92, bebek: 1.05, kapak: 0.2, kapaliGulen: false, kasYuk: [8, 8], kasEgim: [24, 24] };
    case "ciddi":
      // deadpan: half-lidded, flat mouth, flat brows
      return { agizEgri: 0, agizGen: 46, yuvarlak: false, gozOlcek: 1, bebek: 1, kapak: 0.52, kapaliGulen: false, kasYuk: [6, 6], kasEgim: [2, 2] };
    case "kahkaha":
      return { agizEgri: 36, agizGen: 92, yuvarlak: false, gozOlcek: 1, bebek: 1, kapak: 0, kapaliGulen: true, kasYuk: [-14, -14], kasEgim: [-8, -8] };
  }
};

type GozProps = {
  readonly cx: number;
  readonly cy: number;
  readonly r: number;
  readonly yz: YuzParam;
  /** Blink: 1 open .. 0 shut. */
  readonly acik: number;
  readonly ten: string;
  /** Pupil offset, px. */
  readonly bakisX?: number;
  readonly bakisY?: number;
  readonly kirpik?: boolean;
};

export const StandupGoz: React.FC<GozProps> = ({ cx, cy, r, yz, acik, ten, bakisX = 0, bakisY = 0, kirpik = false }) => {
  if (yz.kapaliGulen) {
    return (
      <path
        d={`M ${cx - r} ${cy + 6} Q ${cx} ${cy - r * 1.05} ${cx + r} ${cy + 6}`}
        stroke={MUREKKEP}
        strokeWidth={8}
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  const rx = r * yz.gozOlcek;
  const ry = rx * acik;
  if (acik < 0.2) {
    return (
      <path
        d={`M ${cx - rx} ${cy} Q ${cx} ${cy + 7} ${cx + rx} ${cy}`}
        stroke={MUREKKEP}
        strokeWidth={7}
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  const br = rx * 0.5 * yz.bebek;
  const px = cx + bakisX * (1 - (yz.bebek < 0.7 ? 0.7 : 0));
  const py = cy + bakisY;
  // lid: the chord of the ellipse at height y0 (top part filled with skin tone)
  const k = sinirla(yz.kapak, 0, 0.8);
  const y0 = cy - ry + 2 * ry * k;
  const t = (y0 - cy) / ry;
  const dx = rx * Math.sqrt(Math.max(0, 1 - t * t));
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="white" stroke={MUREKKEP} strokeWidth={6} />
      <ellipse cx={px} cy={py} rx={br} ry={Math.min(br, ry * 0.92)} fill={MUREKKEP} />
      <circle cx={px + br * 0.35} cy={py - br * 0.35} r={Math.max(2.5, br * 0.26)} fill="white" />
      {k > 0.02 ? (
        <path
          d={`M ${cx - dx} ${y0} A ${rx} ${ry} 0 ${y0 < cy ? 0 : 1} 1 ${cx + dx} ${y0} Z`}
          fill={ten}
          stroke={MUREKKEP}
          strokeWidth={6}
          strokeLinejoin="round"
        />
      ) : null}
      {kirpik ? (
        <g stroke={MUREKKEP} strokeWidth={6} strokeLinecap="round">
          <line x1={cx - rx} y1={cy - ry * 0.3} x2={cx - rx - 12} y2={cy - ry * 0.6} />
          <line x1={cx + rx} y1={cy - ry * 0.3} x2={cx + rx + 12} y2={cy - ry * 0.6} />
        </g>
      ) : null}
    </g>
  );
};

type KasProps = {
  readonly x: number;
  readonly y: number;
  /** -1 = left eye on screen, +1 = right eye. */
  readonly taraf: -1 | 1;
  readonly yz: YuzParam;
  readonly renk: string;
  readonly kalin?: number;
  readonly yari?: number;
};

export const StandupKas: React.FC<KasProps> = ({ x, y, taraf, yz, renk, kalin = 12, yari = 30 }) => {
  const i = taraf === -1 ? 0 : 1;
  const yuk = yz.kasYuk[i];
  const egim = yz.kasEgim[i];
  const ic = x - taraf * yari; // inner end (towards the nose)
  const dis = x + taraf * yari;
  const yIc = y + yuk + egim * 0.7;
  const yDis = y + yuk - egim * 0.35;
  const kavis = egim > 6 ? -2 : yuk < -12 ? -14 : -8;
  const d = `M ${dis} ${yDis} Q ${x} ${y + yuk + kavis} ${ic} ${yIc}`;
  return <path d={d} stroke={renk} strokeWidth={kalin} strokeLinecap="round" fill="none" />;
};

type AgizYuzProps = {
  readonly cx: number;
  readonly cy: number;
  readonly yz: YuzParam;
  readonly konusuyor: boolean;
  readonly frame: number;
  readonly fps: number;
  readonly ifade: StandupIfade;
};

/** The mouth for every expression: laughs keep it wide open and pulsing; deadpan opens only a little. */
export const StandupAgiz: React.FC<AgizYuzProps> = ({ cx, cy, yz, konusuyor, frame, fps, ifade }) => {
  let acik = agizAcikligi(frame, fps, konusuyor);
  if (ifade === "kahkaha") acik = 0.62 + 0.3 * Math.abs(Math.sin(frame * 0.55));
  else if (ifade === "ciddi") acik *= 0.55;
  else if (ifade === "sinirli") acik *= 0.8;
  return (
    <Agiz
      cx={cx}
      cy={cy}
      genislik={yz.agizGen}
      egri={yz.agizEgri}
      acik={acik}
      yuvarlak={yz.yuvarlak}
      cizgi={MUREKKEP}
      kalinlik={7}
    />
  );
};

// ---------------------------------------------------------------- body motion
export type Hareket = {
  readonly b: number;
  readonly govdeY: number;
  readonly govdeAci: number;
  readonly kafaAci: number;
  readonly kafaX: number;
  readonly kafaY: number;
  readonly omuz: number;
  readonly bacak: number;
  readonly sallan: number;
  /** Free hand target (in the un-mirrored drawing, left side of the screen). */
  readonly serbestEl: readonly [number, number];
  readonly serbestDirsek: readonly [number, number];
  readonly sagEl: readonly [number, number];
  readonly sagDirsek: readonly [number, number];
};

export const hareketHesapla = (
  frame: number,
  fps: number,
  p: Pick<StandupProps, "ifade" | "konusuyor" | "mikrofon" | "yuru"> & { readonly omuz: number },
): Hareket => {
  const sn = frame / fps;
  const b = nefes(frame, fps);
  const faz = frame * 0.3;
  const yuru = p.yuru === true;
  const kahkaha = p.ifade === "kahkaha";
  const sarsinti = kahkaha ? Math.sin(frame * 1.15) : 0;

  const govdeY = (yuru ? -Math.abs(Math.sin(faz)) * 12 : 0) + (kahkaha ? -Math.abs(sarsinti) * 8 : 0) - b * 2;
  const govdeAci = (yuru ? Math.sin(faz) * 1.5 : 0) + (kahkaha ? -3 + sarsinti * 1.5 : 0);
  const kafaAci =
    (p.konusuyor ? Math.sin(sn * Math.PI * 2 * 1.7) * 2.5 : 0) +
    (kahkaha ? -9 + Math.sin(frame * 0.55) * 2.5 : 0) +
    (p.ifade === "ciddi" ? 3 : 0) +
    p.omuz * 8;
  const kafaX = kahkaha ? sarsinti * 3 : 0;
  const kafaY = -b * 3 + (kahkaha ? -6 : 0) + p.omuz * 10;
  const bacak = yuru ? Math.sin(faz) * 17 : 0;
  const sallan = yuru ? Math.sin(faz) : 0;

  // free (left-on-screen) hand
  const konus = p.konusuyor ? 1 : 0;
  const jx = Math.sin(sn * Math.PI * 2 * 1.1) * 24 * konus;
  const jy = Math.sin(sn * Math.PI * 2 * 2.2 + 0.6) * 20 * konus;
  const dinlen: [number, number] = yuru ? [158 - sallan * 20, 640 - sallan * 30] : [160, 640 + b * 3];
  const jest: [number, number] = [128 + jx, 505 + jy];
  const kahkahaEl: [number, number] = [190 + sarsinti * 4, 630];
  let sx = karis(dinlen[0], jest[0], konus);
  let sy = karis(dinlen[1], jest[1], konus);
  if (kahkaha) {
    sx = kahkahaEl[0];
    sy = kahkahaEl[1];
  }
  const sh = p.omuz;
  const serbestEl: [number, number] = [karis(sx, 96, sh), karis(sy, 540, sh)];
  const serbestDirsek: [number, number] = [karis(118, 80, sh), karis(500, 430, sh)];

  // right (mic side) hand when there is no mic in it
  const sagDinlen: [number, number] = yuru ? [440 + sallan * 20, 640 + sallan * 30] : [440, 640 + b * 3];
  const sagJest: [number, number] = [472 - jx, 505 - jy * 0.8];
  const sagTaban: [number, number] = p.mikrofon === "standda" && p.konusuyor ? sagJest : sagDinlen;
  const sagEl: [number, number] = [karis(sagTaban[0], 504, sh), karis(sagTaban[1], 540, sh)];
  const sagDirsek: [number, number] = [karis(482, 520, sh), karis(500, 430, sh)];

  return {
    b,
    govdeY,
    govdeAci,
    kafaAci,
    kafaX,
    kafaY,
    omuz: sh,
    bacak,
    sallan,
    serbestEl,
    serbestDirsek,
    sagEl,
    sagDirsek,
  };
};

export const omuzDegeri = (omuzSilk: boolean | number | undefined): number =>
  typeof omuzSilk === "number" ? sinirla(omuzSilk, 0, 1) : omuzSilk ? 1 : 0;

// ---------------------------------------------------------------- microphone
type MikProps = {
  /** Hand position the microphone is held at (the handle's grip). */
  readonly x: number;
  readonly y: number;
  /** Degrees; 0 = head straight up. */
  readonly aci: number;
  readonly olcek?: number;
};

/** Handheld microphone: dark handle, silver mesh head, red ring. Local origin = grip. */
export const Mikrofon: React.FC<MikProps> = ({ x, y, aci, olcek = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${aci}) scale(${olcek})`}>
    <rect x={-15} y={-34} width={30} height={104} rx={14} fill="#2B2B33" stroke={MUREKKEP} strokeWidth={6} />
    <rect x={-17} y={-40} width={34} height={14} rx={6} fill="#E51C0F" stroke={MUREKKEP} strokeWidth={5} />
    <circle cx={0} cy={-68} r={30} fill="#C9CED6" stroke={MUREKKEP} strokeWidth={KONTUR - 2} />
    <path d="M -22 -76 Q 0 -62 22 -76 M -26 -62 Q 0 -46 26 -62" stroke="#7B828C" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M -14 -88 Q -4 -94 6 -92" stroke="white" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.6} />
  </g>
);

// ---------------------------------------------------------------- arms and hands
type KolProps = {
  readonly omuz: readonly [number, number];
  readonly dirsek: readonly [number, number];
  readonly el: readonly [number, number];
  readonly kol: string;
  readonly ten: string;
  /** Sleeve cuff colour (optional band near the wrist). */
  readonly manset?: string;
  /** Draw the fist (fingers around a handle) instead of an open hand. */
  readonly yumruk?: boolean;
};

export const StandupKol: React.FC<KolProps> = ({ omuz, dirsek, el, kol, ten, manset, yumruk = false }) => {
  const d = `M ${omuz[0]} ${omuz[1]} Q ${dirsek[0]} ${dirsek[1]} ${el[0]} ${el[1]}`;
  // wrist band: short piece of the curve end
  const dx = el[0] - dirsek[0];
  const dy = el[1] - dirsek[1];
  const u = Math.hypot(dx, dy) || 1;
  const bx = el[0] - (dx / u) * 26;
  const by = el[1] - (dy / u) * 26;
  return (
    <g>
      <path d={d} stroke={MUREKKEP} strokeWidth={70} strokeLinecap="round" fill="none" />
      <path d={d} stroke={kol} strokeWidth={54} strokeLinecap="round" fill="none" />
      {manset ? (
        <line x1={bx} y1={by} x2={el[0] - (dx / u) * 14} y2={el[1] - (dy / u) * 14} stroke={manset} strokeWidth={56} strokeLinecap="butt" />
      ) : null}
      <circle cx={el[0]} cy={el[1]} r={31} fill={ten} stroke={MUREKKEP} strokeWidth={6} />
      {yumruk ? (
        <g stroke={MUREKKEP} strokeWidth={4} strokeLinecap="round">
          <line x1={el[0] - 16} y1={el[1] - 12} x2={el[0] + 16} y2={el[1] - 12} />
          <line x1={el[0] - 16} y1={el[1] + 2} x2={el[0] + 16} y2={el[1] + 2} />
          <line x1={el[0] - 14} y1={el[1] + 16} x2={el[0] + 14} y2={el[1] + 16} />
        </g>
      ) : (
        <path
          d={`M ${el[0] - 10} ${el[1] - 8} Q ${el[0]} ${el[1] - 16} ${el[0] + 10} ${el[1] - 8}`}
          stroke={MUREKKEP}
          strokeWidth={4}
          strokeLinecap="round"
          fill="none"
        />
      )}
    </g>
  );
};

/** Where the mic hand and the mic go for each holding style (un-mirrored, right side of the screen). */
export const mikrofonKonumu = (
  mod: MikrofonModu,
  hareket: Hareket,
): { readonly el: readonly [number, number]; readonly dirsek: readonly [number, number]; readonly aci: number } | null => {
  if (mod === "standda") return null;
  const salin = hareket.sallan * 6;
  if (mod === "agizda") {
    return { el: [378, 336 + hareket.b * 2], dirsek: [470, 500], aci: -56 };
  }
  return { el: [436 + salin, 540 + hareket.b * 2], dirsek: [490, 470], aci: -24 };
};

// ---------------------------------------------------------------- legs
type BacakProps = {
  readonly pantolon: string;
  readonly ayakkabi: string;
  readonly taban: string;
  readonly hareket: Hareket;
  readonly genislik?: number;
};

/** Two legs that swing from the hip when pacing, with simple shoes. Feet end at y=985. */
export const StandupBacaklar: React.FC<BacakProps> = ({ pantolon, ayakkabi, taban, hareket, genislik = 70 }) => {
  const bacak = (x: number, aci: number) => (
    <g transform={`rotate(${aci} ${x} 640)`}>
      <rect x={x - genislik / 2} y={620} width={genislik} height={330} rx={26} fill={pantolon} stroke={MUREKKEP} strokeWidth={KONTUR} />
      <path
        d={`M ${x - genislik / 2 - 6} 986 L ${x - genislik / 2 - 6} 950 Q ${x - genislik / 2 - 6} 934 ${x - 10} 934 L ${x + genislik / 2 + 2} 934 Q ${x + genislik / 2 + 40} 944 ${x + genislik / 2 + 44} 978 Q ${x + genislik / 2 + 44} 986 ${x + genislik / 2 + 34} 986 Z`}
        fill={ayakkabi}
        stroke={MUREKKEP}
        strokeWidth={KONTUR}
        strokeLinejoin="round"
      />
      <path d={`M ${x - genislik / 2 - 4} 980 L ${x + genislik / 2 + 38} 980`} stroke={taban} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      {bacak(258, hareket.bacak)}
      {bacak(342, -hareket.bacak)}
    </g>
  );
};
