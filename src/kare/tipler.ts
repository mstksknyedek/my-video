// Data written by scripts/kare_proje.py for one "limited animation" video (numbered stills on a voice track).

/** Camera move over a shot. */
export type Kamera =
  | "sabit" // a barely-there drift
  | "yaklas" // slow push in
  | "uzaklas" // slow pull out
  | "sola" // pan left
  | "saga" // pan right
  | "yukari" // tilt up
  | "asagi" // tilt down
  | "hizli-yaklas"; // fast push in (tension)

/** One-off effects at the start of a shot. */
export type Efekt = "sarsinti" | "yumruk" | "flas" | "kalp" | "titreme";

/** How the shot comes in. */
export type Gecis = "kesme" | "erime" | "savurma" | "karartma";

export type Cekim = {
  bas: number; // first frame
  son: number; // frame after the last
  etiket: string; // frame numbers, e.g. "004/005/006"
  /** Mouth variants -> file under public/ ("kapali" alone for a still); null = not made yet. */
  dosyalar: Partial<Record<"kapali" | "yari" | "acik", string | null>>;
  aciklama: string;
  kamera: Kamera;
  efekt: Efekt[];
  gecis: Gecis;
  /** The voice line that moves this shot's mouth (its file and start frame), if any. */
  konusma: { dosya: string; bas: number } | null;
  /** Point of the frame the camera zooms into, 0-1 (default centre). */
  odak?: [number, number];
  /** Base zoom on top of the camera move (default 1). */
  zum?: number;
};

export type KareProje = {
  proje: string;
  fps: number;
  sure: number;
  cekimler: Cekim[];
  sesler: { dosya: string; bas: number; ses: number }[];
  altyazi: { kim: string; bas: number; son: number; kelimeler: [string, number, number][] }[];
  sfx: { dosya: string; bas: number; ses: number }[];
  /** Music from bas to son (frames), starting `baslangic` seconds into the file; faded and ducked under speech. */
  muzik: { dosya: string; ses: number; bas?: number; son?: number; baslangic?: number } | null;
  /** Scene ambiences: looped from bas to son, faded in and out, ducked under the dialogue. */
  ortamlar?: { dosya: string; bas: number; son: number; ses: number }[];
  /** Closing card over the last shot: series title and the question for the comments. */
  sonKart?: { baslik: string; soru: string; bas: number } | null;
  /** Loudness per video frame (0-1) of every voice file. */
  zarflar: Record<string, number[]>;
};
