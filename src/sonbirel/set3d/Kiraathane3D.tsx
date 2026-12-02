import { ThreeCanvas } from "@remotion/three";
import { type ThreeElements, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useState } from "react";
import {
  AbsoluteFill,
  continueRender,
  delayRender,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import * as THREE from "three";

// Şenler Kıraathanesi as a real 3D set (a first test of a virtual camera for "Son Bir El").
// Units are metres. The table stands at the origin, laid out exactly like the top-down plan
// (seriler/son-bir-el/referans/Şenler Kıraathanesi/04 - Tepeden masa.png):
//   +z = bottom of the plan = Serkan · +x = Cengiz · -z = Nihat · -x = Volkan.
// Side tables at the corners: phone bottom-left (-x,+z), wallet bottom-right (+x,+z), tespih top-right (+x,-z).
// The window (back wall, -z) shows the street from the reference photo.
// Tile state = the pilot hand: indicator red 6 face up on the last stack, okey = red 7; Serkan holds 15 and
// discards the red 7 to his right; Cengiz takes it into his rack.

export const KIRAATHANE_3D_SURE = 240;

const KL = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const YUM = Easing.bezier(0.45, 0, 0.25, 1);
const yol = (f: number, pts: [number, number][]) =>
  interpolate(
    f,
    pts.map((p) => p[0]),
    pts.map((p) => p[1]),
    { ...KL, easing: YUM },
  );

const MASA_Y = 0.75;
const TAS = { w: 0.026, h: 0.036, d: 0.011 };
const RENKLER = { k: "#C0262D", s: "#1E1E1E", m: "#1F5FA8", y: "#D98E04" } as const;
type Renk = keyof typeof RENKLER;

/* ---------- materials ---------- */

const yuzDokulari = new Map<string, THREE.CanvasTexture>();
const yuzDokusu = (no: number, renk: Renk) => {
  const key = `${no}${renk}`;
  const hazir = yuzDokulari.get(key);
  if (hazir) return hazir;
  const c = document.createElement("canvas");
  c.width = 104;
  c.height = 144;
  const g = c.getContext("2d")!;
  g.fillStyle = "#F4EBD6";
  g.fillRect(0, 0, 104, 144);
  g.fillStyle = RENKLER[renk];
  g.font = "bold 78px sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(String(no), 52, 58);
  g.beginPath();
  g.arc(52, 112, 9, 0, Math.PI * 2);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  yuzDokulari.set(key, t);
  return t;
};
const KREM = new THREE.MeshStandardMaterial({ color: "#EFE4CC", roughness: 0.35 });
const yuzMalzeme = (no: number, renk: Renk) =>
  new THREE.MeshStandardMaterial({ map: yuzDokusu(no, renk), roughness: 0.35 });

let AHSAP_DOKU: THREE.CanvasTexture | null = null;
let CUHA: THREE.CanvasTexture | null = null;
let PARKE: THREE.CanvasTexture | null = null;
const dokulariHazirla = () => {
  if (AHSAP_DOKU) return;
  AHSAP_DOKU = gurultuDokusu("#B88A62", "#3A1C0C", true, 1);
  CUHA = gurultuDokusu("#7FB08A", "#E8F5E8", false, 4);
  PARKE = gurultuDokusu("#B07A50", "#2A1208", true, 6);
};
const ahsap = (renk: string, r = 0.55) => <meshStandardMaterial map={AHSAP_DOKU} color={renk} roughness={r} />;

/* ---------- small props ---------- */

/** One tile. The face looks along local +z; the group is placed and turned by the caller. */
const Tas: React.FC<{ no?: number; renk?: Renk } & ThreeElements["group"]> = ({ no, renk, ...g }) => {
  const malzemeler = useMemo(
    () => [KREM, KREM, KREM, KREM, no ? yuzMalzeme(no, renk ?? "s") : KREM, KREM],
    [no, renk],
  );
  return (
    <group {...g}>
      <mesh material={malzemeler} castShadow receiveShadow>
        <boxGeometry args={[TAS.w, TAS.h, TAS.d]} />
      </mesh>
    </group>
  );
};

type El = { no: number; renk: Renk }[];
const SERKAN: El = [
  { no: 3, renk: "m" }, { no: 4, renk: "m" }, { no: 5, renk: "m" }, { no: 9, renk: "s" }, { no: 9, renk: "y" },
  { no: 9, renk: "k" }, { no: 7, renk: "k" }, { no: 11, renk: "y" }, { no: 12, renk: "y" }, { no: 13, renk: "y" },
  { no: 1, renk: "s" }, { no: 2, renk: "s" }, { no: 6, renk: "m" }, { no: 10, renk: "k" }, { no: 8, renk: "s" },
];
const KIRMIZI_7 = 6; // index of the okey in Serkan's hand
const ARKA: El = Array.from({ length: 14 }, () => ({ no: 0, renk: "s" as Renk }));

/** A two-step wooden rack along a table edge with tiles standing in it, faces towards its owner (+z local). */
const Istaka: React.FC<{ el: El; gizle?: number; ek?: number } & ThreeElements["group"]> = ({
  el,
  gizle,
  ek = 0,
  ...g
}) => {
  const n = el.length + ek;
  const aralik = TAS.w + 0.002;
  return (
    <group {...g}>
      <mesh position={[0, 0.008, -0.012]} castShadow receiveShadow>
        <boxGeometry args={[0.62, 0.016, 0.05]} />
        {ahsap("#8A5A33", 0.6)}
      </mesh>
      <mesh position={[0, 0.03, -0.03]} rotation={[-0.25, 0, 0]} castShadow>
        <boxGeometry args={[0.62, 0.045, 0.01]} />
        {ahsap("#7A4C2A", 0.6)}
      </mesh>
      {el.map((t, i) =>
        i === gizle ? null : (
          <Tas
            key={i}
            no={t.no || undefined}
            renk={t.renk}
            position={[(i - (n - 1) / 2) * aralik, 0.016 + TAS.h / 2, 0.004]}
            rotation={[-0.22, 0, 0]}
          />
        ),
      )}
    </group>
  );
};

const CayBardagi: React.FC<ThreeElements["group"]> = (g) => {
  const profil = useMemo(
    () =>
      [
        [0.0, 0], [0.022, 0], [0.024, 0.006], [0.018, 0.035], [0.017, 0.05], [0.023, 0.08], [0.026, 0.095],
      ].map(([x, y]) => new THREE.Vector2(x, y)),
    [],
  );
  const cay = useMemo(() => profil.slice(0, 6).map((v) => new THREE.Vector2(v.x * 0.9, v.y)), [profil]);
  return (
    <group {...g}>
      <mesh position={[0, 0.004, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[0.055, 0.05, 0.008, 32]} />
        <meshStandardMaterial color="#B3262B" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.008, 0]}>
        <latheGeometry args={[cay, 32]} />
        <meshStandardMaterial color="#8E1F0E" roughness={0.15} emissive="#3A0800" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, 0.008, 0]} castShadow>
        <latheGeometry args={[profil, 32]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.28} roughness={0.05} transmission={0.6} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

const Yanlik: React.FC<{ children?: React.ReactNode } & ThreeElements["group"]> = ({ children, ...g }) => (
  <group {...g}>
    <mesh position={[0, MASA_Y - 0.015, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.3, 0.03, 0.3]} />
      {ahsap("#6E3E1F", 0.45)}
    </mesh>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => (
      <mesh key={`${x}${z}`} position={[x * 0.12, (MASA_Y - 0.03) / 2, z * 0.12]} castShadow>
        <cylinderGeometry args={[0.014, 0.011, MASA_Y - 0.03, 10]} />
        {ahsap("#5A3018")}
      </mesh>
    ))}
    <group position={[0, MASA_Y, 0]}>{children}</group>
  </group>
);

const Sandalye: React.FC<ThreeElements["group"]> = (g) => (
  <group {...g}>
    <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
      <boxGeometry args={[0.44, 0.04, 0.42]} />
      <meshStandardMaterial color="#8E3B1E" roughness={0.5} />
    </mesh>
    {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => (
      <mesh key={`${x}${z}`} position={[x * 0.19, 0.23, z * 0.18]} castShadow>
        <cylinderGeometry args={[0.018, 0.015, 0.46, 10]} />
        {ahsap("#6B3A1C")}
      </mesh>
    ))}
    {[-0.19, 0.19].map((x) => (
      <mesh key={x} position={[x, 0.72, 0.19]} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 0.52, 10]} />
        {ahsap("#6B3A1C")}
      </mesh>
    ))}
    {[0.62, 0.78, 0.92].map((y) => (
      <mesh key={y} position={[0, y, 0.19]} castShadow>
        <boxGeometry args={[0.4, 0.05, 0.02]} />
        {ahsap("#7A4524")}
      </mesh>
    ))}
  </group>
);

/* ---------- the room ---------- */

const Oda: React.FC<{ pencere: THREE.Texture | null }> = ({ pencere }) => (
  <group>
    {/* floor */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[7, 7]} />
      <meshStandardMaterial map={PARKE} color="#9A6A45" roughness={0.65} />
    </mesh>
    {/* walls: teal lower band, cream upper */}
    {(
      [
        [[0, 0, -2.6], 0],
        [[-2.6, 0, 0], Math.PI / 2],
        [[2.6, 0, 0], -Math.PI / 2],
      ] as [[number, number, number], number][]
    ).map(([p, r], i) => (
      <group key={i} position={p} rotation={[0, r, 0]}>
        <mesh position={[0, 0.5, 0]} receiveShadow>
          <planeGeometry args={[5.2, 1]} />
          <meshStandardMaterial color="#2C8A84" roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.02, 0.01]}>
          <planeGeometry args={[5.2, 0.05]} />
          {ahsap("#5A3018")}
        </mesh>
        <mesh position={[0, 2.0, 0]} receiveShadow>
          <planeGeometry args={[5.2, 2]} />
          <meshStandardMaterial color="#F3D8B0" roughness={0.9} />
        </mesh>
      </group>
    ))}
    {/* window on the back wall, with the street from the reference photo */}
    <mesh position={[0.2, 1.75, -2.58]}>
      <planeGeometry args={[2.6, 2.13]} />
      {pencere ? <meshBasicMaterial map={pencere} toneMapped={false} /> : <meshBasicMaterial color="#9fc4de" />}
    </mesh>
    {/* stove on the left wall, with its glow */}
    <group position={[-2.25, 0, -0.9]}>
      <mesh position={[0, 0.45, 0]} castShadow>
        <boxGeometry args={[0.5, 0.75, 0.45]} />
        <meshStandardMaterial color="#2A2724" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[0.251, 0.4, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.24, 0.2]} />
        <meshBasicMaterial color="#FF8A2A" toneMapped={false} />
      </mesh>
      <mesh position={[0, 1.6, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 1.9, 16]} />
        <meshStandardMaterial color="#2A2724" metalness={0.5} roughness={0.5} />
      </mesh>
      <pointLight position={[0.5, 0.45, 0]} color="#FF7A2A" intensity={2.2} distance={3.5} decay={2} />
    </group>
    {/* tea counter with a red canopy on the right */}
    <group position={[2.2, 0, -1.4]}>
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 1, 1.4]} />
        <meshStandardMaterial color="#7E2320" roughness={0.6} />
      </mesh>
      <mesh position={[-0.05, 2.0, 0]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[0.7, 0.03, 1.5]} />
        <meshStandardMaterial color="#9C1F2A" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.18, 0.2]} castShadow>
        <cylinderGeometry args={[0.12, 0.14, 0.36, 24]} />
        <meshStandardMaterial color="#C9CDD2" metalness={0.9} roughness={0.2} />
      </mesh>
    </group>
    {/* pendant lamp over the table */}
    <mesh position={[0, 2.05, 0]}>
      <coneGeometry args={[0.22, 0.2, 32, 1, true]} />
      <meshStandardMaterial color="#E0902F" emissive="#FFB060" emissiveIntensity={0.8} side={THREE.DoubleSide} />
    </mesh>
    <mesh position={[0, 2.35, 0]}>
      <cylinderGeometry args={[0.004, 0.004, 0.7, 6]} />
      <meshStandardMaterial color="#222" />
    </mesh>
  </group>
);

/* ---------- table and play ---------- */

/** Closed centre stacks: one of 3 and nine of 5, two rows of five like the plan; red 6 face up on the last. */
const OrtaIstif: React.FC = () => {
  const istifler = Array.from({ length: 10 }, (_, i) => (i === 0 ? 3 : 5));
  return (
    <group position={[0, MASA_Y, 0]}>
      {istifler.map((n, i) => {
        const x = ((i % 5) - 2) * (TAS.w + 0.006);
        const z = (Math.floor(i / 5) - 0.5) * (TAS.h + 0.008);
        return (
          <group key={i} position={[x, 0, z]}>
            {Array.from({ length: n }, (_, k) => (
              <Tas key={k} position={[0, TAS.d / 2 + k * TAS.d, 0]} rotation={[-Math.PI / 2, 0, 0]} />
            ))}
            {i === 9 ? (
              <Tas no={6} renk="k" position={[0, TAS.d / 2 + n * TAS.d, 0]} rotation={[-Math.PI / 2, 0, 0]} />
            ) : null}
          </group>
        );
      })}
    </group>
  );
};

const KENAR = 0.36; // racks sit this far from the centre

const Masa: React.FC<{ f: number }> = ({ f }) => {
  // the red 7: 60-100 out of Serkan's rack, flipped face up, slid to the discard spot on his right;
  // 150-185 Cengiz slides it into his own rack
  const t1 = interpolate(f, [60, 100], [0, 1], { ...KL, easing: YUM });
  const t2 = interpolate(f, [150, 185], [0, 1], { ...KL, easing: YUM });
  const raf: [number, number, number] = [(KIRMIZI_7 - 7) * (TAS.w + 0.002), MASA_Y + 0.034, KENAR + 0.004];
  const atik: [number, number, number] = [0.23, MASA_Y + TAS.d / 2, 0.2];
  const cengiz: [number, number, number] = [KENAR + 0.004, MASA_Y + 0.034, 0.23];
  const kalk = Math.sin(t1 * Math.PI) * 0.06 + Math.sin(t2 * Math.PI) * 0.04;
  const p1 = raf.map((v, i) => v + (atik[i] - v) * t1);
  const p = p1.map((v, i) => v + (cengiz[i] - v) * t2) as [number, number, number];
  p[1] += kalk;
  // face towards Serkan in the rack -> face up on the felt -> face towards Cengiz (+x) in his rack
  const rotX = -0.22 + (-Math.PI / 2 + 0.22) * t1 + (Math.PI / 2 - 0.22) * t2;
  const rotY = (Math.PI / 2) * t2;
  const atildi = f >= 60;
  return (
    <group>
      {/* table: legs, apron, green felt */}
      <mesh position={[0, MASA_Y - 0.03, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.05, 0.92]} />
        {ahsap("#6E3E1F", 0.45)}
      </mesh>
      <mesh position={[0, MASA_Y - 0.004, 0]} receiveShadow>
        <boxGeometry args={[0.86, 0.008, 0.86]} />
        <meshStandardMaterial map={CUHA} color="#2E7A48" roughness={1} />
      </mesh>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x * 0.4, (MASA_Y - 0.05) / 2, z * 0.4]} castShadow>
          <boxGeometry args={[0.05, MASA_Y - 0.05, 0.05]} />
          {ahsap("#5A3018")}
        </mesh>
      ))}
      <OrtaIstif />
      {/* racks: each faces its owner */}
      <Istaka el={SERKAN} gizle={atildi ? KIRMIZI_7 : undefined} position={[0, MASA_Y, KENAR]} />
      <Istaka el={ARKA} ek={f >= 185 ? 1 : 0} position={[KENAR, MASA_Y, 0]} rotation={[0, Math.PI / 2, 0]} />
      <Istaka el={ARKA} position={[0, MASA_Y, -KENAR]} rotation={[0, Math.PI, 0]} />
      <Istaka el={ARKA} position={[-KENAR, MASA_Y, 0]} rotation={[0, -Math.PI / 2, 0]} />
      {atildi ? <Tas no={7} renk="k" position={p} rotation={[rotX, rotY, 0]} /> : null}
      {/* side tables at the corners */}
      <Yanlik position={[-0.62, 0, 0.62]}>
        <CayBardagi position={[0.05, 0, -0.05]} />
        <mesh position={[-0.05, 0.005, 0.06]} rotation={[0, 0.5, 0]} castShadow>
          <boxGeometry args={[0.075, 0.009, 0.15]} />
          <meshStandardMaterial color="#111" roughness={0.2} metalness={0.3} />
        </mesh>
      </Yanlik>
      <Yanlik position={[0.62, 0, 0.62]}>
        <CayBardagi position={[-0.05, 0, -0.05]} />
        <mesh position={[0.05, 0.012, 0.06]} rotation={[0, -0.3, 0]} castShadow>
          <boxGeometry args={[0.11, 0.022, 0.09]} />
          <meshStandardMaterial color="#5A3218" roughness={0.6} />
        </mesh>
      </Yanlik>
      <Yanlik position={[0.62, 0, -0.62]}>
        <CayBardagi position={[-0.05, 0, 0.05]} />
        {Array.from({ length: 22 }, (_, i) => {
          const a = (i / 22) * Math.PI * 2;
          return (
            <mesh key={i} position={[0.06 + Math.cos(a) * 0.045, 0.008, -0.04 + Math.sin(a) * 0.03]} castShadow>
              <sphereGeometry args={[0.008, 10, 8]} />
              <meshStandardMaterial color="#E0A030" roughness={0.3} />
            </mesh>
          );
        })}
      </Yanlik>
      <Yanlik position={[-0.62, 0, -0.62]}>
        <CayBardagi position={[0.03, 0, 0.03]} />
      </Yanlik>
      {/* chairs in the middle of each side */}
      <Sandalye position={[0, 0, 0.72]} />
      <Sandalye position={[0.72, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
      <Sandalye position={[0, 0, -0.72]} rotation={[0, Math.PI, 0]} />
      <Sandalye position={[-0.72, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />
    </group>
  );
};

/* ---------- camera ---------- */

/** The virtual camera: every value is a function of the frame (no useFrame). */
const Kamera: React.FC<{ f: number }> = ({ f }) => {
  const { camera, invalidate } = useThree();
  // 0-60 crane down behind Serkan's right shoulder onto his rack · 60-110 follow the red 7 to the discard spot ·
  // 110-170 arc round to Cengiz's side as he takes it · 170-240 rise to the top-down plan (under the lamp)
  const aci = yol(f, [[0, 0.3], [60, 0.22], [110, 0.5], [170, 1.15], [240, 1.15]]); // around y, from +z
  const yaricap = yol(f, [[0, 1.9], [60, 1.15], [110, 1.0], [170, 1.0], [200, 0.6], [240, 0.012]]);
  const yukseklik = yol(f, [[0, 1.8], [60, 1.2], [110, 1.3], [170, 1.22], [240, 1.74]]);
  const hedef = new THREE.Vector3(
    yol(f, [[0, 0], [60, 0.0], [100, 0.23], [150, 0.25], [185, 0.34], [240, 0]]),
    MASA_Y + 0.03,
    yol(f, [[0, 0], [60, 0.3], [100, 0.2], [150, 0.21], [185, 0.22], [240, 0]]),
  );
  // near the top the "up" vector turns to point away from Serkan, so the plan reads with Serkan at the bottom
  const yukari = interpolate(f, [195, 235], [0, 1], KL);
  useLayoutEffect(() => {
    camera.position.set(Math.sin(aci) * yaricap, yukseklik, Math.cos(aci) * yaricap);
    camera.up.set(0, 1 - yukari, -yukari).normalize();
    camera.lookAt(hedef);
    (camera as THREE.PerspectiveCamera).fov = yol(f, [[0, 40], [110, 32], [170, 36], [240, 56]]);
    (camera as THREE.PerspectiveCamera).updateProjectionMatrix();
    invalidate();
  });
  return null;
};

/* ---------- composition ---------- */

// a stable object: a new one on every render would make React Three Fiber reset the camera
const KAMERA_AYAR = { fov: 38, near: 0.02, far: 30, position: [0.5, 1.7, 1.7] as [number, number, number] };
const GL_AYAR = { toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.25 };

/** Procedural textures so wood and felt are not flat colour. */
const gurultuDokusu = (taban: string, cizgi: string, damar: boolean, tekrar: number) => {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = taban;
  g.fillRect(0, 0, 256, 256);
  let tohum = 7;
  const rnd = () => {
    tohum = (tohum * 16807) % 2147483647;
    return tohum / 2147483647;
  };
  if (damar) {
    for (let i = 0; i < 70; i++) {
      g.strokeStyle = cizgi;
      g.globalAlpha = 0.08 + rnd() * 0.18;
      g.lineWidth = 0.5 + rnd() * 2.5;
      const y = rnd() * 256;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= 256; x += 32) g.lineTo(x, y + Math.sin(x / 40 + i) * 3 + (rnd() - 0.5) * 2);
      g.stroke();
    }
  } else {
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = rnd() > 0.5 ? cizgi : "#000";
      g.globalAlpha = rnd() * 0.12;
      g.fillRect(rnd() * 256, rnd() * 256, 1.5, 1.5);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(tekrar, tekrar);
  return t;
};

const usePencere = () => {
  const [doku, setDoku] = useState<THREE.Texture | null>(null);
  const [handle] = useState(() => delayRender("pencere dokusu"));
  useEffect(() => {
    new THREE.TextureLoader().load(
      staticFile("son-bir-el/set/pencere.jpg"),
      (t) => {
        t.colorSpace = THREE.SRGBColorSpace;
        setDoku(t);
        continueRender(handle);
      },
      undefined,
      () => continueRender(handle),
    );
  }, [handle]);
  return doku;
};

export const Kiraathane3D: React.FC = () => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  dokulariHazirla();
  const pencere = usePencere();
  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0f08" }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        camera={KAMERA_AYAR}
        gl={GL_AYAR}
      >
        <Kamera f={f} />
        <color attach="background" args={["#1a0f08"]} />
        <hemisphereLight args={["#FFE3C2", "#5A3418", 1.1]} />
        <ambientLight intensity={0.35} color="#FFD7A8" />
        {/* warm pendant lamp */}
        <spotLight
          position={[0, 1.9, 0]}
          angle={0.9}
          penumbra={0.7}
          intensity={9}
          distance={5}
          decay={2}
          color="#FFC27A"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-bias={-0.0004}
        />
        {/* low sun through the window */}
        <directionalLight
          position={[-1.5, 2.6, -4]}
          intensity={1.4}
          color="#FFD29A"
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-left={-2}
          shadow-camera-right={2}
          shadow-camera-top={2}
          shadow-camera-bottom={-2}
        />
        <Oda pencere={pencere} />
        <Masa f={f} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
