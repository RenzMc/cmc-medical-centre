"use client";

import { useMemo } from "react";
import { Model } from "./Model";
import { asphaltTexture, grassTexture, pavingTexture } from "./textures";
import type { Quality } from "@/hooks/useQuality";

/**
 * SCENE 01–03 — Eksterior.
 * Satu komposisi dunia dipakai untuk tiga posisi kamera (aerial → fasad → pintu masuk),
 * sehingga tidak ada pergantian scene yang terlihat.
 *
 * Seluruh bangunan, kendaraan, dan vegetasi adalah model GLB CC0 yang diskalakan
 * ke ukuran meter. Permukaan tanah, perkerasan, marka parkir, dan kanopi masuk
 * adalah geometri lingkungan sederhana — bukan pengganti model aset.
 *
 * Skala acuan: bangunan klinik 15 × 13 × 11 m (lebar × tinggi × dalam),
 * fasad depan berada di z ≈ -3,4 (model diletakkan di z = -9).
 */
export function ExteriorScene({ quality }: { quality: Quality }) {
  const dense = quality !== "low";

  const grass = useMemo(() => grassTexture(), []);
  const paving = useMemo(() => pavingTexture(), []);
  const asphalt = useMemo(() => asphaltTexture(), []);

  return (
    <group>
      {/* ---------- Tanah ---------- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
        <circleGeometry args={[360, 96]} />
        <meshStandardMaterial map={grass} roughness={1} metalness={0} color="#ffffff" />
      </mesh>

      {/* ---------- Halaman depan (paving) — menopang bangunan ---------- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 2]} receiveShadow>
        <planeGeometry args={[64, 42]} />
        <meshStandardMaterial map={paving} roughness={0.94} metalness={0} color="#e9e5d8" />
      </mesh>

      {/* ---------- Trotoar & kanstin di tepi jalan ---------- */}
      <mesh position={[0, 0.09, 24.2]} receiveShadow castShadow>
        <boxGeometry args={[64, 0.18, 2.6]} />
        <meshStandardMaterial color="#d9d5c9" roughness={0.95} />
      </mesh>
      <mesh position={[0, 0.16, 25.6]} receiveShadow>
        <boxGeometry args={[64, 0.32, 0.28]} />
        <meshStandardMaterial color="#e8e4d8" roughness={0.9} />
      </mesh>

      {/* ---------- Jalan akses ---------- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 31]} receiveShadow>
        <planeGeometry args={[220, 11]} />
        <meshStandardMaterial map={asphalt} roughness={0.96} metalness={0} color="#ffffff" />
      </mesh>

      {/* Marka tengah jalan */}
      {dense &&
        Array.from({ length: 16 }, (_, i) => -60 + i * 8).map((x) => (
          <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.04, 31]}>
            <planeGeometry args={[3.4, 0.16]} />
            <meshStandardMaterial color="#e8e4d6" roughness={0.9} />
          </mesh>
        ))}

      {/* ---------- Marka parkir ---------- */}
      {dense && (
        <group>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[12.5 + i * 3.2, 0.04, 15.4]}>
              <planeGeometry args={[0.12, 5.4]} />
              <meshStandardMaterial color="#eceae0" roughness={0.9} />
            </mesh>
          ))}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[20.5, 0.04, 18.1]}>
            <planeGeometry args={[16.2, 0.12]} />
            <meshStandardMaterial color="#eceae0" roughness={0.9} />
          </mesh>
        </group>
      )}

      {/* ---------- Bangunan klinik ---------- */}
      <Model
        src="/models/exterior/hospital-building.glb"
        size={{ height: 13 }}
        position={[0, 0, -9]}
        alwaysVisible
      />

      {/* ---------- Kanopi hijau masuk (identitas CMC) ---------- */}
      <group position={[0, 0, -1.2]}>
        {/* atap kanopi */}
        <mesh position={[0, 3.95, 0]} castShadow receiveShadow>
          <boxGeometry args={[9.2, 0.3, 4.2]} />
          <meshStandardMaterial color="#80c342" roughness={0.55} metalness={0.05} />
        </mesh>
        {/* soffit putih di bawah atap */}
        <mesh position={[0, 3.74, 0]}>
          <boxGeometry args={[8.8, 0.08, 3.9]} />
          <meshStandardMaterial color="#f6f8f4" roughness={0.85} />
        </mesh>
        {/* fasia depan */}
        <mesh position={[0, 3.86, 2.1]} castShadow>
          <boxGeometry args={[9.2, 0.52, 0.16]} />
          <meshStandardMaterial color="#5d9a2b" roughness={0.6} />
        </mesh>
        {/* kolom penopang */}
        {[-4.2, 4.2].map((x) => (
          <mesh key={x} position={[x, 1.9, 1.85]} castShadow>
            <cylinderGeometry args={[0.13, 0.13, 3.8, 14]} />
            <meshStandardMaterial color="#eef2ec" roughness={0.5} metalness={0.1} />
          </mesh>
        ))}
        {/* pijakan masuk */}
        <mesh position={[0, 0.06, 0.4]} receiveShadow>
          <boxGeometry args={[8.4, 0.12, 3.4]} />
          <meshStandardMaterial color="#dedacd" roughness={0.95} />
        </mesh>
      </group>

      {/* ---------- Pilon penanda CMC ---------- */}
      <group position={[-8.6, 0, 2.6]}>
        <mesh position={[0, 2.05, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.5, 4.1, 0.55]} />
          <meshStandardMaterial color="#f7f9f5" roughness={0.65} />
        </mesh>
        <mesh position={[0, 3.5, 0.29]}>
          <boxGeometry args={[1.5, 0.42, 0.06]} />
          <meshStandardMaterial color="#80c342" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.9, 0.29]}>
          <boxGeometry args={[1.5, 0.14, 0.06]} />
          <meshStandardMaterial color="#17365d" roughness={0.6} />
        </mesh>
      </group>

      {/* ---------- Ambulans & kendaraan ---------- */}
      <Model
        src="/models/exterior/white-ambulance.glb"
        size={{ depth: 5.6 }}
        position={[-13, 0, 9.5]}
        rotation={[0, Math.PI * 0.06, 0]}
      />
      {dense && (
        <>
          <Model
            src="/models/exterior/beige-sedan-car.glb"
            size={{ depth: 4.5 }}
            position={[16, 0, 15.4]}
            rotation={[0, -Math.PI * 0.5, 0]}
          />
          <Model
            src="/models/exterior/black-suv.glb"
            size={{ depth: 4.8 }}
            position={[21.5, 0, 15.4]}
            rotation={[0, -Math.PI * 0.5, 0]}
          />
        </>
      )}

      {/* ---------- Treeline belakang (panggung bangunan) ---------- */}
      <Model src="/models/exterior/banyan-tree.glb" size={{ height: 9 }} position={[-32, 0, -38]} />
      <Model src="/models/exterior/mango-tree.glb" size={{ height: 8 }} position={[-19, 0, -44]} />
      <Model src="/models/exterior/teak-tree.glb" size={{ height: 10.5 }} position={[9, 0, -44]} />
      <Model src="/models/exterior/banyan-tree.glb" size={{ height: 9.5 }} position={[33, 0, -38]} />
      {dense && (
        <>
          <Model src="/models/exterior/italian-cypress-tree.glb" size={{ height: 9 }} position={[47, 0, -31]} />
          <Model src="/models/exterior/italian-cypress-tree.glb" size={{ height: 8 }} position={[-47, 0, -31]} />
          <Model src="/models/exterior/mango-tree.glb" size={{ height: 7 }} position={[-60, 0, -52]} />
          <Model src="/models/exterior/teak-tree.glb" size={{ height: 8 }} position={[62, 0, -54]} />
        </>
      )}

      {/* ---------- Vegetasi samping ---------- */}
      <Model src="/models/exterior/mango-tree.glb" size={{ height: 6.5 }} position={[-27, 0, -6]} />
      <Model src="/models/exterior/banyan-tree.glb" size={{ height: 6.5 }} position={[27, 0, -6]} />
      <Model src="/models/exterior/teak-tree.glb" size={{ height: 6 }} position={[-34, 0, 10]} />
      {dense && (
        <>
          <Model src="/models/exterior/teak-tree.glb" size={{ height: 6.5 }} position={[35, 0, 9]} />
          <Model src="/models/exterior/palm-tree-cluster.glb" size={{ height: 8 }} position={[43, 0, -4]} />
          <Model src="/models/exterior/boxwood-hedge-section.glb" size={{ width: 6 }} position={[-9, 0, 21.6]} />
          <Model src="/models/exterior/boxwood-hedge-section.glb" size={{ width: 6 }} position={[9, 0, 21.6]} />
        </>
      )}

      {/* ---------- Pertamanan depan ---------- */}
      <Model src="/models/exterior/concrete-street-planter.glb" size={{ width: 1.6 }} position={[-5.6, 0, 1.4]} />
      <Model src="/models/exterior/concrete-street-planter.glb" size={{ width: 1.6 }} position={[5.6, 0, 1.4]} />
      <Model src="/models/exterior/magenta-bougainvillea-plant.glb" size={{ height: 1.7 }} position={[-5.6, 1.0, 1.4]} />
      <Model src="/models/exterior/magenta-bougainvillea-plant.glb" size={{ height: 1.7 }} position={[5.6, 1.0, 1.4]} />
      {dense && (
        <>
          <Model src="/models/exterior/park-bench.glb" size={{ width: 1.9 }} position={[-8.4, 0, 19]} rotation={[0, Math.PI, 0]} />
          <Model src="/models/exterior/park-bench.glb" size={{ width: 1.9 }} position={[8.4, 0, 19]} rotation={[0, Math.PI, 0]} />
          <Model src="/models/exterior/concrete-sphere-bollard.glb" size={{ height: 0.9 }} position={[-3.2, 0, 22]} />
          <Model src="/models/exterior/concrete-sphere-bollard.glb" size={{ height: 0.9 }} position={[3.2, 0, 22]} />
          <Model src="/models/exterior/round-green-bush.glb" size={{ height: 1.4 }} position={[-16, 0, 2.2]} />
          <Model src="/models/exterior/round-green-bush.glb" size={{ height: 1.3 }} position={[16, 0, 2.2]} />
          <Model src="/models/exterior/green-grass-clump.glb" size={{ width: 2.4 }} position={[-11, 0, 22.4]} />
          <Model src="/models/exterior/green-grass-clump.glb" size={{ width: 2.2 }} position={[11.5, 0, 22.6]} />
        </>
      )}
    </group>
  );
}
