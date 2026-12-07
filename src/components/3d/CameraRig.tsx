"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";
import { INTERIOR_START, sampleCamera } from "@/config/camera";

type Props = {
  progressRef: React.RefObject<number>;
  reducedMotion: boolean;
};

/**
 * Kamera digerakkan oleh progres scroll (bukan animasi waktu), dengan peredaman
 * agar tidak ada hentakan. Framing menyesuaikan rasio layar: pada layar potret
 * kamera mundur dan target dinaikkan agar bangunan tetap utuh di dalam frame.
 */
export function CameraRig({ progressRef, reducedMotion }: Props) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const size = useThree((s) => s.size);

  const currentPos = useRef(new THREE.Vector3(0, 64, 104));
  const currentTarget = useRef(new THREE.Vector3(0, 6, 0));
  const currentFov = useRef(32);
  const desired = useRef(new THREE.Vector3());
  const desiredTarget = useRef(new THREE.Vector3());
  const initialised = useRef(false);

  useFrame((state, delta) => {
    const progress = reducedMotion ? 0.3 : (progressRef.current ?? 0);
    const { pos, target, fov } = sampleCamera(progress);

    const aspect = size.width / Math.max(size.height, 1);
    const portrait = aspect < 1;
    const raw = portrait ? THREE.MathUtils.clamp((1 - aspect) / 0.62, 0, 1) : 0;
    let distScale = 1 + raw * 0.95;
    let lift = raw * 2.2;

    if (progress > INTERIOR_START) {
      // Di dalam ruangan: jangan mundur terlalu jauh agar tidak menembus dinding.
      distScale = 1 + raw * 0.18;
      lift = raw * 0.25;
    }

    desiredTarget.current.set(target[0], target[1] + lift, target[2]);
    desired.current
      .set(pos[0], pos[1] + lift * 0.45, pos[2])
      .sub(desiredTarget.current)
      .multiplyScalar(distScale)
      .add(desiredTarget.current);

    if (reducedMotion) {
      currentPos.current.copy(desired.current);
      currentTarget.current.copy(desiredTarget.current);
      currentFov.current = fov;
    } else {
      const lambda = 6.5;
      const k = 1 - Math.exp(-lambda * Math.min(delta, 0.1));
      currentPos.current.lerp(desired.current, k);
      currentTarget.current.lerp(desiredTarget.current, k);
      currentFov.current += (fov - currentFov.current) * k;
    }

    if (!initialised.current) {
      currentPos.current.copy(desired.current);
      currentTarget.current.copy(desiredTarget.current);
      currentFov.current = fov;
      initialised.current = true;
    }

    camera.position.copy(currentPos.current);

    // Napas halus agar frame tidak terasa kaku (dihilangkan bila reduced motion).
    if (!reducedMotion) {
      const t = state.clock.elapsedTime;
      camera.position.y += Math.sin(t * 0.45) * 0.045;
      camera.position.x += Math.cos(t * 0.32) * 0.035;
    }

    camera.lookAt(currentTarget.current);
    if (Math.abs(camera.fov - currentFov.current) > 0.01) {
      camera.fov = currentFov.current;
      camera.updateProjectionMatrix();
    }
  });

  return null;
}
