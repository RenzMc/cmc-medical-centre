"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { sampleCamera } from "@/config/camera";

type Props = {
  progressRef: React.RefObject<number>;
  reducedMotion: boolean;
};

/**
 * Kamera digerakkan oleh progres gulir (bukan animasi waktu), dengan peredaman
 * agar gerak terasa seperti kamera film — bukan kursor yang menempel.
 *
 * Tiga lapisan gerak:
 *  1. jalur utama dari progres gulir,
 *  2. dorongan masuk perlahan saat halaman pertama dibuka,
 *  3. parallax kursor yang sangat kecil untuk memberi kedalaman.
 */
export function CameraRig({ progressRef, reducedMotion }: Props) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);

  const currentPos = useRef(new THREE.Vector3(26, 8.8, 48));
  const currentTarget = useRef(new THREE.Vector3(-8, 4.1, 0));
  const currentFov = useRef(30);
  const desired = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());
  const initialised = useRef(false);
  const intro = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const progress = reducedMotion ? 0.72 : (progressRef.current ?? 0);
    const { pos, target, fov } = sampleCamera(progress);

    // Dorongan masuk saat pertama dibuka.
    if (!reducedMotion && intro.current < 1) {
      intro.current = Math.min(1, intro.current + dt * 0.32);
    } else if (reducedMotion) {
      intro.current = 1;
    }
    const ease = 1 - Math.pow(1 - intro.current, 3);

    // Parallax kursor (diredam kuat agar tetap tenang).
    const px = reducedMotion ? 0 : state.pointer.x;
    const py = reducedMotion ? 0 : state.pointer.y;
    pointer.current.x += (px - pointer.current.x) * (1 - Math.exp(-2.4 * dt));
    pointer.current.y += (py - pointer.current.y) * (1 - Math.exp(-2.4 * dt));

    const aspect = size.width / Math.max(size.height, 1);
    const portrait = aspect < 1;
    const raw = portrait ? THREE.MathUtils.clamp((1 - aspect) / 0.6, 0, 1) : 0;
    const distScale = 1 + raw * 0.62;
    const lift = raw * 1.5;

    desiredTarget.current.set(target[0], target[1] + lift, target[2]);
    desired.current
      .set(pos[0], pos[1] + lift * 0.4, pos[2])
      .sub(desiredTarget.current)
      .multiplyScalar(distScale)
      .add(desiredTarget.current);

    // dorongan masuk: sedikit lebih jauh & lebih tinggi, lalu mengendap
    const push = (1 - ease) * 7;
    desired.current.z += push;
    desired.current.y += (1 - ease) * 1.6;
    desired.current.x += pointer.current.x * 0.55;
    desired.current.y += pointer.current.y * 0.28;

    const targetFov = fov + (1 - ease) * 3;

    if (!initialised.current) {
      currentPos.current.copy(desired.current);
      currentTarget.current.copy(desiredTarget.current);
      currentFov.current = targetFov;
      initialised.current = true;
    } else {
      const k = 1 - Math.exp(-(reducedMotion ? 30 : 4.6) * dt);
      currentPos.current.lerp(desired.current, k);
      currentTarget.current.lerp(desiredTarget.current, k);
      currentFov.current += (targetFov - currentFov.current) * k;
    }

    camera.position.copy(currentPos.current);

    if (!reducedMotion) {
      const t = state.clock.elapsedTime;
      camera.position.y += Math.sin(t * 0.32) * 0.028;
      camera.position.x += Math.cos(t * 0.24) * 0.022;
    }

    camera.lookAt(currentTarget.current);
    if (Math.abs(camera.fov - currentFov.current) > 0.01) {
      camera.fov = currentFov.current;
      camera.updateProjectionMatrix();
    }
  });

  return null;
}
