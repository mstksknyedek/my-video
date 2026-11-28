import { useId } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { gozAcikligi, KONTUR, KREM, MUREKKEP } from "./animasyon";
import {
  hareketHesapla,
  Mikrofon,
  mikrofonKonumu,
  omuzDegeri,
  StandupAgiz,
  StandupBacaklar,
  StandupGoz,
  StandupKas,
  StandupKol,
  type StandupProps,
  STANDUP_GENISLIK,
  STANDUP_YUKSEKLIK,
  yuzParam,
} from "./StandupParcalar";

// Baris: 30-35, dry and deadpan, shrugs. Short black hair, light stubble, no glasses, sage-green button shirt
// (sleeves rolled), grey trousers and brown shoes.
const TEN = "#EBBB96";
const TEN_KOYU = "#D6A07A";
const SAC = "#1E1A1A";
const GOMLEK = "#4F7D6A";
const GOMLEK_KOYU = "#3B6152";
const PANTOLON = "#6B7080";
const AYAKKABI = "#6A4326";

export const Baris: React.FC<StandupProps> = ({
  size,
  ifade,
  konusuyor,
  mikrofon,
  omuzSilk,
  yuru = false,
  yon = "sag",
  kirpmaGecikmesi = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const kimlik = useId().replace(/[^a-zA-Z0-9]/g, "");
  const omuz = omuzDegeri(omuzSilk);
  const h = hareketHesapla(frame, fps, { ifade, konusuyor, mikrofon, yuru, omuz });
  const yz = yuzParam(ifade);
  const goz = gozAcikligi(frame, fps, kirpmaGecikmesi);
  const mik = mikrofonKonumu(mikrofon, h);
  const omuzY = 392 - omuz * 22;
  const sagEl = mik ? mik.el : h.sagEl;
  const sagDirsek = mik ? mik.dirsek : h.sagDirsek;
  const bakis = ifade === "ciddi" ? 6 : 3;
  const yuzYolu = "M 198 190 Q 198 90 300 90 Q 402 90 402 190 L 402 236 Q 402 322 300 322 Q 198 322 198 236 Z";

  return (
    <svg
      width={size}
      height={(size * STANDUP_YUKSEKLIK) / STANDUP_GENISLIK}
      viewBox={`0 0 ${STANDUP_GENISLIK} ${STANDUP_YUKSEKLIK}`}
      style={{ overflow: "visible", transform: yon === "sol" ? "scaleX(-1)" : undefined }}
    >
      <defs>
        <clipPath id={`yuz${kimlik}`}>
          <path d={yuzYolu} />
        </clipPath>
      </defs>
      <StandupBacaklar pantolon={PANTOLON} ayakkabi={AYAKKABI} taban="#2A1A0E" hareket={h} genislik={78} />

      <g transform={`translate(0 ${h.govdeY}) rotate(${h.govdeAci} 300 640)`}>
        {/* torso: button shirt, collar, pocket */}
        <path
          d="M 206 352 Q 300 324 394 352 Q 420 400 418 520 Q 420 610 414 676 Q 300 698 186 676 Q 180 610 182 520 Q 180 400 206 352 Z"
          fill={GOMLEK}
          stroke={MUREKKEP}
          strokeWidth={KONTUR}
          strokeLinejoin="round"
        />
        <path d="M 300 372 L 300 680" stroke={MUREKKEP} strokeWidth={5} />
        {[430, 500, 570, 640].map((y) => (
          <circle key={y} cx={314} cy={y} r={6} fill={KREM} stroke={MUREKKEP} strokeWidth={3} />
        ))}
        <rect x={218} y={480} width={54} height={60} rx={8} fill="none" stroke={GOMLEK_KOYU} strokeWidth={6} />
        <rect x={270} y={290} width={60} height={64} fill={TEN_KOYU} stroke={MUREKKEP} strokeWidth={6} />
        <path d="M 262 336 L 300 392 L 338 336 L 330 322 L 300 346 L 270 322 Z" fill={GOMLEK_KOYU} stroke={MUREKKEP} strokeWidth={6} strokeLinejoin="round" />

        <StandupKol omuz={[206, omuzY]} dirsek={h.serbestDirsek} el={h.serbestEl} kol={GOMLEK} ten={TEN} manset={KREM} />
        {mik ? (
          <>
            <StandupKol omuz={[394, omuzY]} dirsek={sagDirsek} el={sagEl} kol={GOMLEK} ten={TEN} manset={KREM} yumruk />
            <Mikrofon x={sagEl[0]} y={sagEl[1]} aci={mik.aci} />
          </>
        ) : (
          <StandupKol omuz={[394, omuzY]} dirsek={sagDirsek} el={sagEl} kol={GOMLEK} ten={TEN} manset={KREM} />
        )}

        <g transform={`translate(${h.kafaX} ${h.kafaY}) rotate(${h.kafaAci} 300 320)`}>
          <ellipse cx={198} cy={216} rx={15} ry={23} fill={TEN} stroke={MUREKKEP} strokeWidth={6} />
          <ellipse cx={402} cy={216} rx={15} ry={23} fill={TEN} stroke={MUREKKEP} strokeWidth={6} />
          <path d={yuzYolu} fill={TEN} stroke={MUREKKEP} strokeWidth={KONTUR} strokeLinejoin="round" />
          {/* stubble: soft shadow over the jaw and short ticks */}
          <g clipPath={`url(#yuz${kimlik})`}>
            <path d="M 190 250 Q 300 296 410 250 L 410 340 L 190 340 Z" fill={SAC} opacity={0.2} />
          </g>
          <g stroke={SAC} strokeWidth={3} strokeLinecap="round" opacity={0.7}>
            {[
              [236, 272],
              [256, 288],
              [280, 296],
              [320, 296],
              [344, 288],
              [364, 272],
              [246, 300],
              [354, 300],
            ].map(([x, y]) => (
              <line key={`${x}-${y}`} x1={x} y1={y} x2={x + 2} y2={y + 6} />
            ))}
          </g>
          {/* short hair: a cap with a side-swept fringe */}
          <path
            d="M 194 196 Q 184 86 300 74 Q 416 86 406 196 Q 396 150 372 134 Q 320 150 232 138 Q 206 152 194 196 Z"
            fill={SAC}
            stroke={MUREKKEP}
            strokeWidth={KONTUR}
            strokeLinejoin="round"
          />
          <path d="M 250 100 Q 300 88 350 104" stroke="#4A4343" strokeWidth={5} strokeLinecap="round" fill="none" />
          <StandupKas x={256} y={168} taraf={-1} yz={yz} renk={SAC} kalin={14} yari={32} />
          <StandupKas x={344} y={168} taraf={1} yz={yz} renk={SAC} kalin={14} yari={32} />
          <StandupGoz cx={256} cy={204} r={19} yz={yz} acik={goz} ten={TEN} bakisX={bakis} />
          <StandupGoz cx={344} cy={204} r={19} yz={yz} acik={goz} ten={TEN} bakisX={bakis} />
          <path d="M 298 216 Q 312 240 292 246" stroke={MUREKKEP} strokeWidth={6} strokeLinecap="round" fill="none" />
          <StandupAgiz cx={300} cy={282} yz={yz} konusuyor={konusuyor} frame={frame} fps={fps} ifade={ifade} />
        </g>
      </g>
    </svg>
  );
};
