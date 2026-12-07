"use client";

import * as THREE from "three";
import { Model } from "./Model";
import type { Quality } from "@/hooks/useQuality";

/**
 * SCENE 05 — Lingkungan medis (showcase).
 *
 * Ditampilkan sebagai komposisi studio di atas alas netral, bukan ruang periksa
 * buatan. Alas & latar bukan pengganti bangunan/ruangan; seluruh objek medis
 * adalah model GLB CC0 yang diskalakan ke ukuran nyata.
 */
export function MedicalScene({ quality }: { quality: Quality }) {
  const dense = quality !== "low";

  return (
    <group>
      {/* Cyclorama studio — menutup latar agar langit tidak terlihat */}
      <mesh position={[0, 4.3, 0]}>
        <cylinderGeometry args={[18, 18, 9.2, 64, 1, true]} />
        <meshStandardMaterial color="#e9efe9" roughness={1} metalness={0} side={THREE.BackSide} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <circleGeometry args={[18, 64]} />
        <meshStandardMaterial color="#eef4ef" roughness={0.95} metalness={0} />
      </mesh>

      {/* Meja pemeriksaan — pusat komposisi */}
      <Model
        src="/models/medical/hospital-exam-table.glb"
        size={{ depth: 2.1, height: 0.95 }}
        position={[0, 0, 0.2]}
        rotation={[0, -0.18, 0]}
        alwaysVisible
      />

      {/* Tempat tidur pasien */}
      <Model
        src="/models/medical/adjustable-hospital-bed.glb"
        size={{ depth: 2.3, height: 1.15 }}
        position={[-4.3, 0, -1.4]}
        rotation={[0, 0.42, 0]}
      />

      {/* Monitor pasien */}
      <Model
        src="/models/medical/hospital-patient-monitor.glb"
        size={{ height: 1.65 }}
        position={[-1.9, 0, -2.6]}
        rotation={[0, 0.32, 0]}
      />

      {/* Infus */}
      <Model
        src="/models/medical/iv-fluid-bag.glb"
        size={{ height: 1.9 }}
        position={[-2.9, 0, -0.6]}
        rotation={[0, 0.2, 0]}
      />

      {/* Troli emergensi */}
      <Model
        src="/models/medical/medical-crash-cart.glb"
        size={{ height: 1.25 }}
        position={[3.9, 0, -2.3]}
        rotation={[0, -0.5, 0]}
      />

      {/* Tabung oksigen */}
      <Model
        src="/models/medical/medical-oxygen-cylinder.glb"
        size={{ height: 1.35 }}
        position={[2.7, 0, 1.9]}
        rotation={[0, 0.3, 0]}
      />

      {/* Tabir privasi */}
      <Model
        src="/models/medical/hospital-privacy-screen.glb"
        size={{ width: 2.6, height: 2.05 }}
        position={[0.4, 0, -4.4]}
        rotation={[0, 0.06, 0]}
      />

      {dense && (
        <>
          {/* Kursi roda */}
          <Model
            src="/models/medical/steel-wheelchair.glb"
            size={{ height: 1.05 }}
            position={[3.2, 0, 3.3]}
            rotation={[0, -0.9, 0]}
          />
          {/* Unit rontgen */}
          <Model
            src="/models/medical/x-ray-machine.glb"
            size={{ height: 2.1 }}
            position={[6.2, 0, 0.2]}
            rotation={[0, -1.1, 0]}
          />
          {/* Ventilator */}
          <Model
            src="/models/medical/medical-ventilator-machine.glb"
            size={{ height: 1.45 }}
            position={[-6.4, 0, 1.6]}
            rotation={[0, 0.8, 0]}
          />
        </>
      )}
    </group>
  );
}
