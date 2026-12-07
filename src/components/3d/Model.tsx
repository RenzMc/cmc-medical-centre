"use client";

import { useGLTF } from "@react-three/drei";
import { asset } from "@/lib/asset";
import { useEffect, useMemo } from "react";
import * as THREE from "three";

type Vec3 = [number, number, number];

export type ModelProps = {
  /** Path GLB lokal, mis. /models/exterior/hospital-building.glb */
  src: string;
  /** Ukuran nyata dalam meter. Skala dihitung otomatis dari bounding box. */
  size?: { width?: number; height?: number; depth?: number };
  position?: Vec3;
  rotation?: Vec3;
  /** Warna pengali untuk menyelaraskan material dengan palet CMC. */
  tint?: string;
  tintStrength?: number;
  castShadow?: boolean;
  receiveShadow?: boolean;
  /** Nonaktifkan frustum culling untuk objek besar yang selalu terlihat. */
  alwaysVisible?: boolean;
};

/**
 * Model memuat GLB teroptimasi (meshopt + WebP) lalu menormalkan skala
 * berdasarkan bounding box sehingga penempatan dapat dilakukan dalam satuan meter.
 *
 * Catatan lisensi: seluruh model berasal dari katalog CC0 (lihat docs/ASSET-LICENSES.md).
 * Geometri & tekstur dibagi lewat cache Drei; material dikloning hanya bila diberi tint,
 * dan hanya material kloningan itu yang dibuang saat unmount.
 */
export function Model({
  src,
  size,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  tint,
  tintStrength = 0.4,
  castShadow = true,
  receiveShadow = false,
  alwaysVisible = false,
}: ModelProps) {
  const { scene } = useGLTF(asset(src), false, true);

  const { object, scale, offset, ownedMaterials } = useMemo(() => {
    const cloned = scene.clone(true);

    const box = new THREE.Box3().setFromObject(cloned);
    const dims = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    const candidates: number[] = [];
    if (size?.width) candidates.push(size.width / Math.max(dims.x, 1e-4));
    if (size?.height) candidates.push(size.height / Math.max(dims.y, 1e-4));
    if (size?.depth) candidates.push(size.depth / Math.max(dims.z, 1e-4));

    const s = candidates.length ? Math.min(...candidates) : 1;

    const owned: THREE.Material[] = [];

    cloned.traverse((child) => {
      const mesh = child as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = castShadow;
      mesh.receiveShadow = receiveShadow;
      mesh.frustumCulled = !alwaysVisible;

      if (tint) {
        const source = mesh.material as THREE.MeshStandardMaterial | THREE.MeshStandardMaterial[];
        const apply = (mat: THREE.MeshStandardMaterial) => {
          const next = mat.clone();
          next.color = new THREE.Color(tint).lerp(new THREE.Color("#ffffff"), 1 - tintStrength);
          next.needsUpdate = true;
          owned.push(next);
          return next;
        };
        mesh.material = Array.isArray(source) ? source.map(apply) : apply(source);
      }
    });

    return {
      object: cloned,
      scale: s,
      offset: new THREE.Vector3(-center.x * s, -box.min.y * s, -center.z * s),
      ownedMaterials: owned,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, size?.width, size?.height, size?.depth, tint, tintStrength, castShadow, receiveShadow, alwaysVisible]);

  useEffect(() => {
    return () => {
      ownedMaterials.forEach((m) => m.dispose());
    };
  }, [ownedMaterials]);

  return (
    <group position={position} rotation={rotation}>
      <primitive object={object} scale={scale} position={offset} />
    </group>
  );
}

export function preloadModels(srcs: string[]) {
  srcs.forEach((src) => useGLTF.preload(asset(src), false, true));
}
