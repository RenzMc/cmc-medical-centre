"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { Model } from "./Model";
import { grassTexture, pavingTexture, asphaltTexture } from "./textures";
import type { Quality } from "@/hooks/useQuality";

/**
 * Bangunan Klinik CMC Medical Centre — model prosedural.
 *
 * Geometri disusun ulang mengikuti fasad pada foto bangunan:
 *   panel lime di atas, rangka navy, papan nama putih,
 *   fasad kaca dengan kusen putih, kanopi hijau di pintu masuk,
 *   papan IGD merah, dan pagar biru di sisi kiri-kanan.
 *
 * Skala nyata (meter): lebar 26 · tinggi 5,6 · dalam 9.
 * Fasad depan berada di z = +4,5.
 */

const C = {
  lime: "#9dc93c",
  limeDeep: "#7fb336",
  limeLight: "#c2e06a",
  navy: "#2b3a63",
  navyDeep: "#1c2745",
  cream: "#e9e4d7",
  white: "#fbfaf5",
  glass: "#2b4a42",
  concrete: "#c9bfa8",
  blue: "#33477f",
  red: "#b8352a",
  roof: "#e6e3d8",
};

const W = 26;
const H = 5.6;
const D = 9;
const FRONT = D / 2;

/* ------------------------------------------------------------------ */
/* Tekstur yang digambar di kanvas                                     */
/* ------------------------------------------------------------------ */

function makeCanvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return { c, ctx: c.getContext("2d")! };
}

function toTexture(c: HTMLCanvasElement, repeat?: [number, number]) {
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  if (repeat) {
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeat[0], repeat[1]);
  }
  return tex;
}

/** Papan nama: "KLINIK  CMC  medical centre" — putih & lime seperti aslinya.
 *  Rasio kanvas 2600x150 = 17,33 : 1, sama dengan bidang 23,4 x 1,35 m
 *  sehingga huruf tidak pernah tertarik. */
function signTexture() {
  const W_CANVAS = 2600;
  const H_CANVAS = 150;
  const { c, ctx } = makeCanvas(W_CANVAS, H_CANVAS);
  ctx.clearRect(0, 0, W_CANVAS, H_CANVAS);
  ctx.textBaseline = "middle";
  const baseY = H_CANVAS / 2 + 2;

  // Bayangan lembut supaya huruf putih tetap terbaca di atas lime.
  ctx.shadowColor = "rgba(38,54,20,0.35)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;

  const draw = (
    text: string,
    x: number,
    font: string,
    fill: string,
    tracking = 0,
  ) => {
    ctx.font = font;
    ctx.letterSpacing = `${tracking}px`;
    ctx.fillStyle = fill;
    ctx.fillText(text, x, baseY);
    return ctx.measureText(text).width + tracking * text.length;
  };

  // Logo salib hijau di depan kata KLINIK.
  const cx = 34;
  const cy = baseY;
  const arm = 13;
  const len = 46;
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.fillStyle = "#5f9c22";
  ctx.fillRect(cx - arm / 2, cy - len / 2, arm, len);
  ctx.fillRect(cx - len / 2, cy - arm / 2, len, arm);

  ctx.shadowColor = "rgba(38,54,20,0.35)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;

  let x = 84;
  x += draw("KLINIK", x, "700 84px Helvetica, Arial, sans-serif", "#ffffff", 15) + 54;
  x += draw("CMC", x, "700 138px Helvetica, Arial, sans-serif", "#4f8c1f", 6) + 62;
  draw("medical centre", x, "400 104px Helvetica, Arial, sans-serif", "#fdfdf8", 11);

  return toTexture(c);
}

/** Papan IGD merah. */
function igdTexture() {
  const { c, ctx } = makeCanvas(512, 160);
  ctx.fillStyle = C.red;
  ctx.fillRect(0, 0, 512, 160);
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  ctx.fillRect(0, 0, 512, 8);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 96px Helvetica, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.letterSpacing = "8px";
  ctx.fillText("IGD", 256, 88);
  return toTexture(c);
}

/** Spanduk "Selamat Datang" di sisi kiri fasad. */
function bannerTexture() {
  const { c, ctx } = makeCanvas(900, 620);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 900, 620);
  ctx.fillStyle = "#eef7e6";
  ctx.fillRect(0, 0, 900, 92);
  ctx.fillStyle = C.limeDeep;
  ctx.font = "700 46px Helvetica, Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("KLINIK CMC", 450, 62);

  ctx.fillStyle = "#1f8a4c";
  ctx.font = "700 74px Helvetica, Arial, sans-serif";
  ctx.fillText("Selamat Datang", 450, 210);

  ctx.fillStyle = "#5b7a63";
  ctx.font = "400 30px Helvetica, Arial, sans-serif";
  ctx.fillText("Tim Surveior Akreditasi LASKESI", 450, 262);

  ctx.fillStyle = "#e8f2e2";
  ctx.beginPath();
  ctx.arc(330, 380, 74, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(570, 380, 74, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = C.lime;
  ctx.fillRect(70, 330, 190, 46);
  ctx.fillRect(640, 330, 190, 46);
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 22px Helvetica, Arial, sans-serif";
  ctx.fillText("Pelayanan", 165, 361);
  ctx.fillText("Bermutu", 735, 361);

  ctx.fillStyle = "#1f6f43";
  ctx.font = "600 34px Helvetica, Arial, sans-serif";
  ctx.fillText("Di Klinik CMC Medical Centre", 450, 520);

  ctx.fillStyle = "#2f7bbf";
  ctx.fillRect(0, 574, 900, 46);
  ctx.fillStyle = "#ffffff";
  ctx.font = "500 24px Helvetica, Arial, sans-serif";
  ctx.fillText("Be Healthy With Us", 450, 605);

  return toTexture(c);
}

/** Panel lime dengan sambungan pelat vertikal tipis. */
function panelTexture() {
  const { c, ctx } = makeCanvas(512, 256);
  ctx.fillStyle = C.lime;
  ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle =
      Math.random() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(60,80,20,0.05)";
    ctx.fillRect(Math.random() * 512, Math.random() * 256, 2, 2);
  }
  ctx.strokeStyle = "rgba(90,115,40,0.28)";
  ctx.lineWidth = 2;
  for (let x = 0; x <= 512; x += 128) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  return toTexture(c, [7, 1]);
}

/** Kaca: gradasi gelap kehijauan + pantulan langit tipis. */
function glassTexture() {
  const { c, ctx } = makeCanvas(256, 512);
  const g = ctx.createLinearGradient(0, 0, 30, 512);
  g.addColorStop(0, "#5c7a72");
  g.addColorStop(0.22, "#33544c");
  g.addColorStop(0.55, "#1b302b");
  g.addColorStop(1, "#0e1c19");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 512);

  // Pantulan langit hangat di bagian atas kaca.
  const sky = ctx.createLinearGradient(0, 0, 0, 190);
  sky.addColorStop(0, "rgba(255,226,182,0.55)");
  sky.addColorStop(0.5, "rgba(210,228,226,0.22)");
  sky.addColorStop(1, "rgba(210,228,226,0)");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 256, 190);

  // Kilau diagonal tipis — ciri kaca yang dipoles.
  ctx.save();
  ctx.globalAlpha = 0.2;
  ctx.fillStyle = "#e8f4f2";
  ctx.beginPath();
  ctx.moveTo(14, 0);
  ctx.lineTo(104, 0);
  ctx.lineTo(24, 512);
  ctx.lineTo(-58, 512);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha = 0.1;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(168, 0);
  ctx.lineTo(208, 0);
  ctx.lineTo(136, 512);
  ctx.lineTo(96, 512);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  return toTexture(c, [4, 1]);
}

/* ------------------------------------------------------------------ */
/* Bagian-bagian bangunan                                              */
/* ------------------------------------------------------------------ */

function Storefront({ glass }: { glass: THREE.Texture }) {
  const mullions = useMemo(() => {
    const xs: number[] = [];
    for (let x = -W / 2 + 1.6; x <= W / 2 - 1.6; x += 3.2) xs.push(x);
    return xs;
  }, []);

  return (
    <group>
      {/* kaca utama, di depan muka bangunan agar terlihat */}
      <mesh position={[0, 1.62, FRONT + 0.05]}>
        <planeGeometry args={[W - 0.6, 2.9]} />
        <meshPhysicalMaterial
          map={glass}
          color="#ffffff"
          roughness={0.14}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.06}
          envMapIntensity={1.1}
          emissive="#5f7d74"
          emissiveIntensity={0.42}
        />
      </mesh>

      {/* kusen putih: rangka atas & bawah */}
      <mesh position={[0, 3.02, FRONT + 0.11]} castShadow>
        <boxGeometry args={[W - 0.3, 0.12, 0.14]} />
        <meshStandardMaterial color={C.white} roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.2, FRONT + 0.11]} castShadow>
        <boxGeometry args={[W - 0.3, 0.16, 0.16]} />
        <meshStandardMaterial color={C.white} roughness={0.6} />
      </mesh>

      {/* tiang kusen vertikal */}
      {mullions.map((x) => (
        <mesh key={x} position={[x, 1.62, FRONT + 0.12]} castShadow>
          <boxGeometry args={[0.1, 2.9, 0.1]} />
          <meshStandardMaterial color={C.white} roughness={0.55} />
        </mesh>
      ))}

      {/* ambang beton di bawah kaca */}
      <mesh position={[0, 0.08, FRONT + 0.22]} receiveShadow>
        <boxGeometry args={[W + 0.2, 0.16, 0.5]} />
        <meshStandardMaterial color={C.concrete} roughness={0.95} />
      </mesh>
    </group>
  );
}

function Entrance() {
  return (
    <group position={[-5.6, 0, 0]}>
      {/* rongga masuk gelap */}
      <mesh position={[0, 1.5, FRONT - 0.55]}>
        <boxGeometry args={[3.5, 3.0, 1.1]} />
        <meshStandardMaterial color="#101c1a" roughness={0.95} />
      </mesh>

      {/* kusen hijau */}
      <mesh position={[-1.78, 1.55, FRONT + 0.06]} castShadow>
        <boxGeometry args={[0.2, 3.1, 0.3]} />
        <meshStandardMaterial color={C.limeDeep} roughness={0.5} />
      </mesh>
      <mesh position={[1.78, 1.55, FRONT + 0.06]} castShadow>
        <boxGeometry args={[0.2, 3.1, 0.3]} />
        <meshStandardMaterial color={C.limeDeep} roughness={0.5} />
      </mesh>
      <mesh position={[0, 3.08, FRONT + 0.06]} castShadow>
        <boxGeometry args={[3.76, 0.22, 0.3]} />
        <meshStandardMaterial color={C.limeDeep} roughness={0.5} />
      </mesh>

      {/* pintu kaca ganda */}
      {[-0.86, 0.86].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 1.35, FRONT + 0.02]}>
            <boxGeometry args={[1.62, 2.7, 0.05]} />
            <meshStandardMaterial color="#2c4a43" roughness={0.15} metalness={0.4} />
          </mesh>
          <mesh position={[0, 2.72, FRONT + 0.04]}>
            <boxGeometry args={[1.68, 0.08, 0.08]} />
            <meshStandardMaterial color={C.white} roughness={0.5} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 1.35, FRONT + 0.06]}>
        <boxGeometry args={[0.07, 2.7, 0.08]} />
        <meshStandardMaterial color={C.white} roughness={0.5} />
      </mesh>

      {/* kanopi hijau */}
      <group position={[0, 3.18, 1.05]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[4.8, 0.16, 2.4]} />
          <meshStandardMaterial color={C.limeDeep} roughness={0.55} />
        </mesh>
        <mesh position={[0, -0.16, 1.15]}>
          <boxGeometry args={[4.8, 0.34, 0.12]} />
          <meshStandardMaterial color={C.limeDeep} roughness={0.55} />
        </mesh>
        {/* logo kecil di fasia kanopi */}
        <mesh position={[0, -0.16, 1.22]}>
          <planeGeometry args={[0.9, 0.24]} />
          <meshStandardMaterial color="#ffffff" roughness={0.5} />
        </mesh>
      </group>

      {/* batang penopang kanopi */}
      {[-2.1, 2.1].map((x) => (
        <mesh
          key={x}
          position={[x, 3.55, 0.85]}
          rotation={[Math.PI * 0.32, 0, 0]}
          castShadow
        >
          <cylinderGeometry args={[0.035, 0.035, 1.5, 8]} />
          <meshStandardMaterial color="#d8d5c9" roughness={0.4} metalness={0.6} />
        </mesh>
      ))}

      {/* pijakan masuk */}
      <mesh position={[0, 0.06, 1.4]} receiveShadow>
        <boxGeometry args={[4.4, 0.12, 2.6]} />
        <meshStandardMaterial color={C.concrete} roughness={0.95} />
      </mesh>
    </group>
  );
}

/** Gradien bayangan kontak di depan kaki bangunan. */
function contactTexture() {
  const { c, ctx } = makeCanvas(16, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, "rgba(30,24,16,0.55)");
  g.addColorStop(0.35, "rgba(30,24,16,0.3)");
  g.addColorStop(1, "rgba(30,24,16,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 256);
  return toTexture(c);
}

/* ------------------------------------------------------------------ */
/* Pot beton & tanaman rapi (prosedural, bukan GLB)                    */
/* ------------------------------------------------------------------ */

function Planter({ position }: { position: [number, number, number] }) {
  const leaves = useMemo(
    () => [
      { p: [0, 1.02, 0], s: 0.52 },
      { p: [0.34, 0.86, 0.12], s: 0.36 },
      { p: [-0.32, 0.9, -0.1], s: 0.34 },
      { p: [0.08, 1.28, -0.16], s: 0.3 },
    ] as const,
    [],
  );

  return (
    <group position={position}>
      {/* pot */}
      <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.16, 0.68, 1.16]} />
        <meshStandardMaterial color="#cfc8b8" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[1.24, 0.08, 1.24]} />
        <meshStandardMaterial color="#ddd7c8" roughness={0.85} />
      </mesh>
      {/* tanah */}
      <mesh position={[0, 0.74, 0]}>
        <boxGeometry args={[1.0, 0.04, 1.0]} />
        <meshStandardMaterial color="#3a3026" roughness={1} />
      </mesh>
      {/* dedaunan */}
      {leaves.map((l, i) => (
        <mesh key={i} position={[l.p[0], l.p[1], l.p[2]]} castShadow>
          <icosahedronGeometry args={[l.s, 1]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? "#3f6b3a" : "#4d7d44"}
            roughness={0.85}
            flatShading
          />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Bangunan utama                                                      */
/* ------------------------------------------------------------------ */

export function ClinicBuilding({ quality }: { quality: Quality }) {
  const dense = quality !== "low";

  const grass = useMemo(() => grassTexture(), []);
  const paving = useMemo(() => pavingTexture(), []);
  const asphalt = useMemo(() => asphaltTexture(), []);
  const sign = useMemo(() => signTexture(), []);
  const igd = useMemo(() => igdTexture(), []);
  const banner = useMemo(() => bannerTexture(), []);
  const panel = useMemo(() => panelTexture(), []);
  const glass = useMemo(() => glassTexture(), []);
  const contact = useMemo(() => contactTexture(), []);

  const frameXs = [-W / 2, -9.4, -0.4, 9.4, W / 2];

  return (
    <group>
      {/* ---------- Tanah & halaman ---------- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]} receiveShadow>
        <circleGeometry args={[600, 64]} />
        <meshStandardMaterial map={grass} roughness={1} color="#e6e3c9" />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 14]} receiveShadow>
        <planeGeometry args={[96, 76]} />
        <meshStandardMaterial map={paving} color="#efe0c4" roughness={0.86} envMapIntensity={0.5} />
      </mesh>

      {/* jalan di depan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.004, 33]} receiveShadow>
        <planeGeometry args={[240, 12]} />
        <meshStandardMaterial map={asphalt} color="#8b9095" roughness={0.98} />
      </mesh>

      {/* ---------- Massa bangunan ---------- */}
      <mesh position={[0, H / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[W, H, D]} />
        <meshStandardMaterial color={C.cream} roughness={0.85} />
      </mesh>

      {/* ---------- Plint & bayangan kontak di kaki bangunan ---------- */}
      <mesh position={[0, 0.07, 0]} receiveShadow>
        <boxGeometry args={[W + 0.9, 0.14, D + 0.9]} />
        <meshStandardMaterial color="#9d9585" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.016, FRONT + 2.1]}>
        <planeGeometry args={[W + 3, 5.2]} />
        <meshBasicMaterial map={contact} transparent depthWrite={false} opacity={0.26} />
      </mesh>

      {/* ---------- Dinding samping kanan (detail agar tidak kosong) ---------- */}
      <mesh position={[W / 2 + 0.03, 3.36, 0]}>
        <boxGeometry args={[0.06, 0.5, D]} />
        <meshStandardMaterial color={C.navy} roughness={0.55} />
      </mesh>
      <mesh position={[W / 2 + 0.04, 1.62, 1.2]}>
        <boxGeometry args={[0.05, 2.4, 3.4]} />
        <meshPhysicalMaterial
          color="#2a4740"
          roughness={0.1}
          metalness={0.2}
          clearcoat={1}
          envMapIntensity={1.2}
        />
      </mesh>
      <mesh position={[W / 2 + 0.06, 1.62, 1.2]}>
        <boxGeometry args={[0.04, 2.5, 0.08]} />
        <meshStandardMaterial color={C.white} roughness={0.5} />
      </mesh>
      <mesh position={[W / 2 + 0.06, 2.88, 1.2]}>
        <boxGeometry args={[0.06, 0.1, 3.6]} />
        <meshStandardMaterial color={C.white} roughness={0.5} />
      </mesh>

      {/* ---------- Panel lime atas ---------- */}
      <mesh position={[0, 4.56, FRONT + 0.12]} castShadow receiveShadow>
        <boxGeometry args={[W, 1.78, 0.24]} />
        <meshStandardMaterial
          map={panel}
          color="#ffffff"
          roughness={0.74}
          metalness={0.02}
        />
      </mesh>

      {/* rangka navy: tepi atas & tiang vertikal */}
      <mesh position={[0, 5.5, FRONT + 0.16]} castShadow>
        <boxGeometry args={[W + 0.3, 0.26, 0.4]} />
        <meshStandardMaterial color={C.navy} roughness={0.55} />
      </mesh>
      {frameXs.map((x) => (
        <mesh key={x} position={[x, 4.56, FRONT + 0.2]} castShadow>
          <boxGeometry args={[0.36, 1.86, 0.34]} />
          <meshStandardMaterial color={C.navy} roughness={0.55} />
        </mesh>
      ))}

      {/* tiang navy menerus hingga bawah, seperti fasad aslinya */}
      {[-W / 2 + 0.02, -9.4, 9.4, W / 2 - 0.02].map((x) => (
        <mesh key={`pil-${x}`} position={[x, 2.72, FRONT + 0.19]} castShadow>
          <boxGeometry args={[0.38, 5.24, 0.3]} />
          <meshStandardMaterial color={C.navy} roughness={0.55} />
        </mesh>
      ))}

      {/* ---------- Papan nama ---------- */}
      <mesh position={[-0.4, 4.62, FRONT + 0.44]}>
        <planeGeometry args={[23.4, 1.35]} />
        <meshStandardMaterial map={sign} transparent roughness={0.45} metalness={0.05} />
      </mesh>

      {/* ---------- Fasia navy + garis lime ---------- */}
      <mesh position={[0, 3.36, FRONT + 0.14]} castShadow>
        <boxGeometry args={[W, 0.64, 0.3]} />
        <meshStandardMaterial color={C.navy} roughness={0.5} />
      </mesh>
      <mesh position={[0, 3.71, FRONT + 0.16]}>
        <boxGeometry args={[W, 0.06, 0.32]} />
        <meshStandardMaterial color={C.lime} roughness={0.62} />
      </mesh>

      {/* ---------- Papan IGD ---------- */}
      <mesh position={[7.6, 3.36, FRONT + 0.31]}>
        <planeGeometry args={[1.5, 0.46]} />
        <meshStandardMaterial map={igd} roughness={0.5} emissive={C.red} emissiveIntensity={0.12} />
      </mesh>

      {/* ---------- Toko kaca & pintu ---------- */}
      <Storefront glass={glass} />
      <Entrance />

      {/* ---------- Spanduk kiri ---------- */}
      <mesh position={[-10.15, 2.12, FRONT + 0.34]} rotation={[0, -0.03, -0.008]}>
        <planeGeometry args={[2.3, 1.8]} />
        <meshStandardMaterial map={banner} roughness={0.9} side={THREE.DoubleSide} />
      </mesh>

      {/* ---------- Atap ---------- */}
      <mesh position={[0, 5.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[W + 0.7, 0.2, D + 0.7]} />
        <meshStandardMaterial color={C.roof} roughness={0.9} />
      </mesh>
      {dense && (
        <>
          <mesh position={[-8, 5.95, -1]} castShadow>
            <boxGeometry args={[1.4, 0.7, 1.1]} />
            <meshStandardMaterial color="#cfccc0" roughness={0.85} />
          </mesh>
          <mesh position={[4.5, 5.9, -2]} castShadow>
            <boxGeometry args={[1.1, 0.55, 0.9]} />
            <meshStandardMaterial color="#d3d0c4" roughness={0.85} />
          </mesh>
        </>
      )}

      {/* ---------- Pagar biru kiri & kanan ---------- */}
      <group position={[-17.4, 0, 4.2]}>
        <mesh position={[0, 1.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.6, 0.14, 0.12]} />
          <meshStandardMaterial color={C.blue} roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[7.6, 0.24, 0.2]} />
          <meshStandardMaterial color="#c9c5b8" roughness={0.95} />
        </mesh>
        {Array.from({ length: 20 }, (_, i) => -3.6 + i * 0.38).map((x) => (
          <mesh key={x} position={[x, 0.68, 0]}>
            <boxGeometry args={[0.05, 1.1, 0.05]} />
            <meshStandardMaterial color={C.blue} roughness={0.6} />
          </mesh>
        ))}
      </group>

      <mesh position={[17.6, 1.15, 4.3]} castShadow receiveShadow>
        <boxGeometry args={[8.4, 2.3, 0.18]} />
        <meshStandardMaterial color={C.blue} roughness={0.65} />
      </mesh>

      {/* ---------- Pilon penanda ---------- */}
      <group position={[-12.6, 0, 8.6]}>
        <mesh position={[0, 1.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, 3.1, 0.4]} />
          <meshStandardMaterial color="#f4f3ec" roughness={0.6} />
        </mesh>
        <mesh position={[0, 2.62, 0.21]}>
          <boxGeometry args={[1.25, 0.34, 0.04]} />
          <meshStandardMaterial color={C.lime} roughness={0.45} />
        </mesh>
        <mesh position={[0, 1.05, 0.21]}>
          <boxGeometry args={[1.25, 0.1, 0.04]} />
          <meshStandardMaterial color={C.navy} roughness={0.5} />
        </mesh>
      </group>

      {/* ---------- Pertamanan & bangku ---------- */}
      <Model src="/models/exterior/park-bench.glb" size={{ width: 1.9 }} position={[-8.2, 0, 9.4]} rotation={[0, Math.PI, 0]} />
      <Model src="/models/exterior/park-bench.glb" size={{ width: 1.9 }} position={[8.2, 0, 9.4]} rotation={[0, Math.PI, 0]} />
      <Planter position={[-3.3, 0, 7.2]} />
      <Planter position={[3.3, 0, 7.2]} />
      <Model src="/models/exterior/round-green-bush.glb" size={{ height: 1.05 }} position={[-15.5, 0, 6.4]} />
      <Model src="/models/exterior/round-green-bush.glb" size={{ height: 1.05 }} position={[15.5, 0, 6.4]} />

      {/* ---------- Pepohonan di belakang ---------- */}
      <Model src="/models/exterior/banyan-tree.glb" size={{ height: 7.4 }} position={[-22, 0, -24]} />
      <Model src="/models/exterior/mango-tree.glb" size={{ height: 6.8 }} position={[-10, 0, -27]} />
      <Model src="/models/exterior/teak-tree.glb" size={{ height: 8 }} position={[-14, 0, -31]} />
      <Model src="/models/exterior/banyan-tree.glb" size={{ height: 7.2 }} position={[16, 0, -25]} />
      <Model src="/models/exterior/mango-tree.glb" size={{ height: 6.4 }} position={[28, 0, -30]} />
      {dense && (
        <>
          <Model src="/models/exterior/italian-cypress-tree.glb" size={{ height: 7 }} position={[-33, 0, -16]} />
          <Model src="/models/exterior/italian-cypress-tree.glb" size={{ height: 6.8 }} position={[34, 0, -17]} />
          <Model src="/models/exterior/teak-tree.glb" size={{ height: 7 }} position={[-38, 0, -28]} />
          <Model src="/models/exterior/palm-tree-cluster.glb" size={{ height: 7 }} position={[42, 0, -26]} />
          <Model src="/models/exterior/boxwood-hedge-section.glb" size={{ width: 6 }} position={[-24, 0, 5]} />
          <Model src="/models/exterior/boxwood-hedge-section.glb" size={{ width: 6 }} position={[24, 0, 5]} />
        </>
      )}
    </group>
  );
}
