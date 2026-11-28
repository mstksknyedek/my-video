import { useCurrentFrame, useVideoConfig } from "remotion";
import { gozAcikligi, KONTUR, KOYU_SARI, MUREKKEP, SARI } from "./animasyon";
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

// Derya: 28-32, energetic, laughs at her own joke first. Voluminous copper curls, round face with freckles,
// small gold hoops, yellow jacket over a cream tee, dark jeans and red sneakers.
const TEN = "#D9A074";
const TEN_KOYU = "#C2865A";
const SAC = "#A8501F";
const SAC_KOYU = "#7E3912";
const YANAK = "#F08A74";
const CEKET = SARI;
const TISORT = "#F3EBDD";
const KOT = "#2B3A67";
const AYAKKABI = "#E51C0F";

const Kivircik: React.FC<{ readonly cx: number; readonly cy: number; readonly r: number }> = ({ cx, cy, r }) => (
  <circle cx={cx} cy={cy} r={r} fill={SAC} stroke={MUREKKEP} strokeWidth={KONTUR} />
);

export const Derya: React.FC<StandupProps> = ({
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
  const omuz = omuzDegeri(omuzSilk);
  const h = hareketHesapla(frame, fps, { ifade, konusuyor, mikrofon, yuru, omuz });
  const yz = yuzParam(ifade);
  const goz = gozAcikligi(frame, fps, kirpmaGecikmesi);
  const mik = mikrofonKonumu(mikrofon, h);
  const omuzY = 395 - omuz * 20;
  const sagEl = mik ? mik.el : h.sagEl;
  const sagDirsek = mik ? mik.dirsek : h.sagDirsek;
  const bakis = ifade === "ciddi" ? 5 : 3;

  return (
    <svg
      width={size}
      height={(size * STANDUP_YUKSEKLIK) / STANDUP_GENISLIK}
      viewBox={`0 0 ${STANDUP_GENISLIK} ${STANDUP_YUKSEKLIK}`}
      style={{ overflow: "visible", transform: yon === "sol" ? "scaleX(-1)" : undefined }}
    >
      <StandupBacaklar pantolon={KOT} ayakkabi={AYAKKABI} taban="#F3EBDD" hareket={h} genislik={74} />

      <g transform={`translate(0 ${h.govdeY}) rotate(${h.govdeAci} 300 640)`}>
        {/* torso: yellow jacket, cream tee, zip */}
        <path
          d="M 214 352 Q 300 326 386 352 Q 410 400 408 520 Q 410 600 404 668 Q 300 690 196 668 Q 190 600 192 520 Q 190 400 214 352 Z"
          fill={CEKET}
          stroke={MUREKKEP}
          strokeWidth={KONTUR}
          strokeLinejoin="round"
        />
        <path d="M 262 340 L 300 470 L 338 340 Q 300 326 262 340 Z" fill={TISORT} stroke={MUREKKEP} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 300 470 L 300 672" stroke={MUREKKEP} strokeWidth={6} strokeLinecap="round" />
        <path d="M 220 640 Q 300 660 380 640" stroke={KOYU_SARI} strokeWidth={8} fill="none" strokeLinecap="round" />
        <rect x={228} y={520} width={46} height={44} rx={8} fill="none" stroke={KOYU_SARI} strokeWidth={6} />
        <rect x={326} y={520} width={46} height={44} rx={8} fill="none" stroke={KOYU_SARI} strokeWidth={6} />
        {/* neck */}
        <rect x={270} y={290} width={60} height={64} fill={TEN_KOYU} stroke={MUREKKEP} strokeWidth={6} />

        <StandupKol omuz={[214, omuzY]} dirsek={h.serbestDirsek} el={h.serbestEl} kol={CEKET} ten={TEN} manset={KOYU_SARI} />
        {mik ? (
          <>
            <StandupKol omuz={[386, omuzY]} dirsek={sagDirsek} el={sagEl} kol={CEKET} ten={TEN} manset={KOYU_SARI} yumruk />
            <Mikrofon x={sagEl[0]} y={sagEl[1]} aci={mik.aci} />
          </>
        ) : (
          <StandupKol omuz={[386, omuzY]} dirsek={sagDirsek} el={sagEl} kol={CEKET} ten={TEN} manset={KOYU_SARI} />
        )}

        {/* head */}
        <g transform={`translate(${h.kafaX} ${h.kafaY}) rotate(${h.kafaAci} 300 320)`}>
          {/* curls behind the head */}
          <Kivircik cx={188} cy={150} r={52} />
          <Kivircik cx={168} cy={228} r={50} />
          <Kivircik cx={190} cy={304} r={44} />
          <Kivircik cx={412} cy={150} r={52} />
          <Kivircik cx={432} cy={228} r={50} />
          <Kivircik cx={410} cy={304} r={44} />
          <Kivircik cx={230} cy={96} r={58} />
          <Kivircik cx={370} cy={96} r={58} />
          <Kivircik cx={300} cy={80} r={62} />
          {/* ears + hoops */}
          <ellipse cx={199} cy={214} rx={15} ry={22} fill={TEN} stroke={MUREKKEP} strokeWidth={6} />
          <ellipse cx={401} cy={214} rx={15} ry={22} fill={TEN} stroke={MUREKKEP} strokeWidth={6} />
          <circle cx={199} cy={252} r={14} fill="none" stroke="#E3B341" strokeWidth={6} />
          <circle cx={401} cy={252} r={14} fill="none" stroke="#E3B341" strokeWidth={6} />
          {/* face */}
          <ellipse cx={300} cy={205} rx={102} ry={114} fill={TEN} stroke={MUREKKEP} strokeWidth={KONTUR} />
          {/* fringe curls over the forehead */}
          <Kivircik cx={236} cy={104} r={36} />
          <Kivircik cx={300} cy={92} r={38} />
          <Kivircik cx={364} cy={104} r={36} />
          <path d="M 214 138 Q 240 118 262 134 M 338 134 Q 362 118 388 138" stroke={SAC_KOYU} strokeWidth={6} fill="none" strokeLinecap="round" />
          {/* freckles + cheeks */}
          <g fill={SAC_KOYU} opacity={0.55}>
            {[
              [250, 238],
              [266, 246],
              [240, 252],
              [350, 238],
              [334, 246],
              [360, 252],
            ].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={3.2} />
            ))}
          </g>
          <ellipse cx={226} cy={250} rx={20} ry={12} fill={YANAK} opacity={0.5} />
          <ellipse cx={374} cy={250} rx={20} ry={12} fill={YANAK} opacity={0.5} />
          <StandupKas x={258} y={160} taraf={-1} yz={yz} renk={SAC_KOYU} />
          <StandupKas x={342} y={160} taraf={1} yz={yz} renk={SAC_KOYU} />
          <StandupGoz cx={258} cy={196} r={21} yz={yz} acik={goz} ten={TEN} bakisX={bakis} kirpik />
          <StandupGoz cx={342} cy={196} r={21} yz={yz} acik={goz} ten={TEN} bakisX={bakis} kirpik />
          <path d="M 296 214 Q 306 232 294 238" stroke={MUREKKEP} strokeWidth={6} strokeLinecap="round" fill="none" />
          <StandupAgiz cx={300} cy={268} yz={yz} konusuyor={konusuyor} frame={frame} fps={fps} ifade={ifade} />
        </g>
      </g>
    </svg>
  );
};
