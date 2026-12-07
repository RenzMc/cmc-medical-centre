"use client";

import * as THREE from "three";
import { useMemo } from "react";
import { Model } from "./Model";
import { grassTexture } from "./textures";
import type { Quality } from "@/hooks/useQuality";

/**
 * SCENE 04 — Resepsionis & ruang tunggu.
 *
 * Ruang dibangun dari geometri sederhana (lantai, plafon, dinding, kaca) supaya
 * proporsinya terkendali dan terbaca sebagai lobi klinik, lalu diisi furnitur
 * dari katalog GLB CC0 yang sama dengan scene lain.
 *
 * Catatan: shell "open-plan-office-interior" tidak dipakai di sini karena
 * membawa deretan meja kerja kantor yang bertabrakan dengan konsep resepsionis.
 */

const WALL = "#eef2ec";
const WALL_SIDE = "#e9eee9";
const FLOOR = "#dfe5dd";

/** Papan nama dinding — digambar ke kanvas agar tidak perlu font eksternal. */
function useSignTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 256;
    const ctx = canvas.getContext("2d")!;

    ctx.fillStyle = "#17365d";
    ctx.fillRect(0, 0, 1024, 256);

    // Aksen kapur di tepi kiri
    ctx.fillStyle = "#80c342";
    ctx.fillRect(0, 0, 22, 256);

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 118px 'Helvetica Neue', Helvetica, Arial, sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText("CMC", 60, 96);

    ctx.fillStyle = "#bfe08f";
    ctx.font = "600 42px 'Helvetica Neue', Helvetica, Arial, sans-serif";
    ctx.fillText("MEDICAL CENTRE", 320, 84);

    ctx.fillStyle = "rgba(255,255,255,0.62)";
    ctx.font = "400 26px 'Helvetica Neue', Helvetica, Arial, sans-serif";
    ctx.fillText("PELAYANAN KESEHATAN KELUARGA", 320, 132);

    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.fillRect(320, 168, 640, 2);

    ctx.fillStyle = "rgba(255,255,255,0.5)";
    ctx.font = "400 26px 'Helvetica Neue', Helvetica, Arial, sans-serif";
    ctx.fillText("POLI UMUM  ·  POLI KIA  ·  LABORATORIUM  ·  FARMASI", 60, 196);

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, []);
}

export function ReceptionScene({ quality }: { quality: Quality }) {
  const dense = quality !== "low";
  const sign = useSignTexture();
  const grass = useMemo(() => grassTexture(), []);

  return (
    <group>
      {/* ---------- Kulit ruang ---------- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[22, 19]} />
        <meshStandardMaterial color={FLOOR} roughness={0.82} metalness={0} />
      </mesh>

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.3, 0]}>
        <planeGeometry args={[22, 19]} />
        <meshStandardMaterial color="#f3f6f2" roughness={0.96} metalness={0} />
      </mesh>

      {/* Dinding belakang: dibagi menjadi 4 segmen agar ada bukaan jendela */}
      <mesh position={[-7.6, 2.15, -9]} receiveShadow>
        <boxGeometry args={[6.8, 4.3, 0.26]} />
        <meshStandardMaterial color={WALL} roughness={0.95} metalness={0} />
      </mesh>
      <mesh position={[7.6, 2.15, -9]} receiveShadow>
        <boxGeometry args={[6.8, 4.3, 0.26]} />
        <meshStandardMaterial color={WALL} roughness={0.95} metalness={0} />
      </mesh>
      <mesh position={[0, 0.45, -9]} receiveShadow>
        <boxGeometry args={[8.4, 0.9, 0.26]} />
        <meshStandardMaterial color={WALL} roughness={0.95} metalness={0} />
      </mesh>
      <mesh position={[0, 3.78, -9]} receiveShadow>
        <boxGeometry args={[8.4, 1.04, 0.26]} />
        <meshStandardMaterial color={WALL} roughness={0.95} metalness={0} />
      </mesh>

      {/* Dinding samping + dinding belakang kamera (menutup langit) */}
      <mesh position={[-11, 2.15, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[19, 4.3]} />
        <meshStandardMaterial color={WALL_SIDE} roughness={0.95} metalness={0} />
      </mesh>
      <mesh position={[11, 2.15, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[19, 4.3]} />
        <meshStandardMaterial color={WALL_SIDE} roughness={0.95} metalness={0} />
      </mesh>
      <mesh position={[0, 2.15, 9.5]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[22, 4.3]} />
        <meshStandardMaterial color={WALL_SIDE} roughness={0.95} metalness={0} />
      </mesh>

      {/* ---------- Jendela + taman di luar ---------- */}
      {/* Langit luar + tanah, agar jendela tidak tampak seperti panel hijau */}
      <mesh position={[0, 6.2, -17]}>
        <planeGeometry args={[40, 12]} />
        <meshStandardMaterial color="#d3e4ee" roughness={1} metalness={0} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, -14]}>
        <planeGeometry args={[40, 12]} />
        <meshStandardMaterial map={grass} color="#b9cfa0" roughness={1} metalness={0} />
      </mesh>
      {/* Lapisan pagar hijau di luar jendela — memberi kedalaman */}
      <mesh position={[0, 0.75, -13.4]} receiveShadow>
        <boxGeometry args={[26, 1.5, 0.9]} />
        <meshStandardMaterial color="#5c8446" roughness={1} metalness={0} />
      </mesh>
      <mesh position={[-6.2, 1.35, -12.2]} receiveShadow>
        <boxGeometry args={[5.2, 2.7, 0.8]} />
        <meshStandardMaterial color="#6d9852" roughness={1} metalness={0} />
      </mesh>
      <mesh position={[5.4, 1.15, -12.4]} receiveShadow>
        <boxGeometry args={[6.0, 2.3, 0.8]} />
        <meshStandardMaterial color="#77a45c" roughness={1} metalness={0} />
      </mesh>
      <mesh position={[10.6, 1.6, -13.0]} receiveShadow>
        <boxGeometry args={[4.4, 3.2, 0.8]} />
        <meshStandardMaterial color="#628c4b" roughness={1} metalness={0} />
      </mesh>
      <mesh position={[-11.4, 1.5, -13.0]} receiveShadow>
        <boxGeometry args={[4.4, 3.0, 0.8]} />
        <meshStandardMaterial color="#6a9451" roughness={1} metalness={0} />
      </mesh>
      <mesh position={[0, 2.08, -8.94]}>
        <planeGeometry args={[8.4, 2.34]} />
        <meshStandardMaterial
          color="#e8f4f8"
          transparent
          opacity={0.10}
          roughness={0.08}
          metalness={0.1}
        />
      </mesh>
      {/* Kusen jendela */}
      {[-4.2, -2.1, 0, 2.1, 4.2].map((x) => (
        <mesh key={x} position={[x, 2.08, -8.9]}>
          <boxGeometry args={[0.1, 2.4, 0.16]} />
          <meshStandardMaterial color="#33443c" roughness={0.6} metalness={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 2.08, -8.9]}>
        <boxGeometry args={[8.4, 0.1, 0.16]} />
        <meshStandardMaterial color="#33443c" roughness={0.6} metalness={0.3} />
      </mesh>
      {/* Aksen kapur di sisi jendela */}
      {[-4.42, 4.42].map((x) => (
        <mesh key={x} position={[x, 2.15, -8.85]}>
          <boxGeometry args={[0.2, 4.3, 0.05]} />
          <meshStandardMaterial color="#80c342" roughness={0.7} metalness={0} />
        </mesh>
      ))}

      {/* Papan nama di atas jendela */}
      <mesh position={[0, 3.76, -8.83]}>
        <planeGeometry args={[5.2, 0.82]} />
        <meshStandardMaterial map={sign} roughness={0.55} metalness={0.05} />
      </mesh>

      {/* Panel lampu plafon */}
      {[
        [-3.4, -3.4],
        [3.4, -3.4],
        [-3.4, 2.2],
        [3.4, 2.2],
      ].map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, 4.27, z]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.2, 0.7]} />
          <meshStandardMaterial color="#ffffff" emissive="#fff7e8" emissiveIntensity={1.5} />
        </mesh>
      ))}

      {/* ---------- Meja resepsionis ---------- */}
      <group position={[0, 0, -5.6]}>
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.4, 1.12, 0.9]} />
          <meshStandardMaterial color="#17365d" roughness={0.55} metalness={0.12} />
        </mesh>
        {/* Garis kapur pada fasad meja */}
        <mesh position={[0, 0.86, 0.47]}>
          <boxGeometry args={[6.4, 0.1, 0.04]} />
          <meshStandardMaterial color="#80c342" roughness={0.5} metalness={0} />
        </mesh>
        {/* Top table putih */}
        <mesh position={[0, 1.16, 0]} castShadow>
          <boxGeometry args={[6.8, 0.09, 1.08]} />
          <meshStandardMaterial color="#f7f9f5" roughness={0.4} metalness={0.08} />
        </mesh>
        {/* Panel aksen depan bawah */}
        <mesh position={[0, 0.26, 0.46]}>
          <boxGeometry args={[6.4, 0.3, 0.03]} />
          <meshStandardMaterial color="#1f4a7a" roughness={0.6} metalness={0.1} />
        </mesh>
        {/* Monitor resepsionis */}
        <mesh position={[1.3, 1.42, -0.1]} rotation={[0, -0.3, 0]} castShadow>
          <boxGeometry args={[0.62, 0.38, 0.05]} />
          <meshStandardMaterial color="#20313d" roughness={0.4} metalness={0.2} />
        </mesh>
        <mesh position={[1.3, 1.24, -0.1]}>
          <boxGeometry args={[0.08, 0.22, 0.08]} />
          <meshStandardMaterial color="#20313d" roughness={0.5} metalness={0.2} />
        </mesh>
        {/* Tumpukan berkas di meja */}
        <mesh position={[-1.9, 1.24, 0.1]} rotation={[0, 0.12, 0]}>
          <boxGeometry args={[0.42, 0.06, 0.3]} />
          <meshStandardMaterial color="#ffffff" roughness={0.9} />
        </mesh>
      </group>

      {/* Kabinet belakang resepsionis */}
      <mesh position={[0, 0.55, -8.5]} receiveShadow>
        <boxGeometry args={[7.2, 1.1, 0.6]} />
        <meshStandardMaterial color="#eef1ec" roughness={0.8} metalness={0} />
      </mesh>
      <mesh position={[0, 1.16, -8.5]}>
        <boxGeometry args={[7.4, 0.09, 0.7]} />
        <meshStandardMaterial color="#cfd8cc" roughness={0.6} metalness={0.1} />
      </mesh>

      <Model
        src="/models/interior/executive-leather-office-chair.glb"
        size={{ height: 1.25 }}
        position={[-1.4, 0, -7.1]}
        rotation={[0, Math.PI, 0]}
        tint="#5c6b78"
        tintStrength={0.35}
      />

      {/* ---------- Ruang tunggu (kiri & kanan) ---------- */}
      {[-7.9, 7.9].map((x) =>
        [-2.4, 0.9].map((z) => (
          <Model
            key={`${x}-${z}`}
            src="/models/interior/hospital-waiting-room-chairs.glb"
            size={{ width: 4.4 }}
            position={[x, 0, z]}
            rotation={[0, x < 0 ? Math.PI / 2 : -Math.PI / 2, 0]}
            tint="#93a89c"
            tintStrength={0.5}
          />
        )),
      )}

      {/* Meja tamu rendah */}
      {dense &&
        [-4.9, 4.9].map((x) => (
          <Model
            key={x}
            src="/models/interior/wooden-console-table.glb"
            size={{ width: 2.1, height: 0.45 }}
            position={[x, 0, 0.9]}
          />
        ))}

      {/* ---------- Detail & tanaman ---------- */}
      <Model
        src="/models/interior/potted-monstera-plant.glb"
        size={{ height: 1.7 }}
        position={[-10.1, 0, -8.1]}
      />
      <Model
        src="/models/interior/potted-areca-palm.glb"
        size={{ height: 2.1 }}
        position={[10.1, 0, -8.1]}
      />
      {dense && (
        <>
          <Model
            src="/models/interior/potted-snake-plant.glb"
            size={{ height: 1.2 }}
            position={[-10.1, 0, 5.6]}
          />
          <Model
            src="/models/interior/office-water-cooler.glb"
            size={{ height: 1.15 }}
            position={[9.9, 0, 4.4]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          <Model
            src="/models/interior/sideboard-buffet-cabinet.glb"
            size={{ width: 3.2 }}
            position={[10.3, 0, -4.2]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          <Model
            src="/models/interior/tall-white-bookcase.glb"
            size={{ height: 2.2 }}
            position={[-10.3, 0, -4.2]}
            rotation={[0, Math.PI / 2, 0]}
          />
        </>
      )}

      {/* Papan informasi pada dinding kanan */}
      <group position={[10.86, 2.35, -3.2]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh>
          <boxGeometry args={[3.4, 1.7, 0.05]} />
          <meshStandardMaterial color="#f7f9f5" roughness={0.7} metalness={0} />
        </mesh>
        <mesh position={[0, 0.72, 0.03]}>
          <boxGeometry args={[3.4, 0.26, 0.03]} />
          <meshStandardMaterial color="#80c342" roughness={0.6} metalness={0} />
        </mesh>
        {[-0.55, -0.15, 0.25, 0.6].map((y, i) => (
          <mesh key={y} position={[-0.5, y, 0.03]}>
            <boxGeometry args={[2.0 - i * 0.18, 0.07, 0.02]} />
            <meshStandardMaterial color="#c3cdc2" roughness={0.9} metalness={0} />
          </mesh>
        ))}
      </group>

      {/* Jam dinding */}
      <mesh position={[-10.88, 3.0, -2.0]} rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.26, 0.26, 0.06, 24]} />
        <meshStandardMaterial color="#f7f9f5" roughness={0.5} metalness={0} />
      </mesh>

      {/* Karpet area tunggu */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0.4]} receiveShadow>
        <planeGeometry args={[7.6, 5.2]} />
        <meshStandardMaterial color="#d3dcd0" roughness={0.98} metalness={0} />
      </mesh>
    </group>
  );
}
