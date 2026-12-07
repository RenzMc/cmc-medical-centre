"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Html, useProgress } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";
import { MedicalScene } from "./MedicalScene";
import { usePrefersReducedMotion, useQuality, useWebGLSupport } from "@/hooks/useQuality";
import { asset } from "@/lib/asset";

function StudioLights() {
  return (
    <>
      <hemisphereLight args={["#ffffff", "#e3ece6", 1.4]} />
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[9, 14, 10]}
        intensity={2.1}
        color="#fff6e8"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={14}
        shadow-camera-bottom={-14}
        shadow-bias={-0.0006}
      />
      <directionalLight position={[-10, 8, -6]} intensity={0.9} color="#d6e8ff" />
      <pointLight position={[0, 5, 6]} intensity={18} color="#ffffff" distance={18} decay={2} />
    </>
  );
}

export function MedicalShowcase() {
  const quality = useQuality();
  const reduced = usePrefersReducedMotion();
  const webgl = useWebGLSupport();
  const { progress, active } = useProgress();

  if (webgl === false) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] border border-line bg-mist sm:aspect-[16/11]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/images/clinic/medical.jpg")}
          alt="Ilustrasi peralatan medis: tempat tidur pasien, monitor, dan meja pemeriksaan"
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full overflow-hidden rounded-[1.25rem] border border-line bg-[radial-gradient(120%_100%_at_50%_0%,#ffffff_0%,#eef4ef_60%,#e2ece4_100%)]">
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/11] lg:aspect-[4/3]">
        <Canvas
          shadows={quality === "high"}
          dpr={quality === "low" ? [1, 1] : quality === "medium" ? [1, 1.4] : [1, 1.75]}
          camera={{ position: [7.4, 4.2, 9.6], fov: 36, near: 0.1, far: 120 }}
          gl={{ antialias: quality !== "low", alpha: true, powerPreference: "high-performance", preserveDrawingBuffer: true }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.06;
          }}
        >
          <StudioLights />
          <Suspense
            fallback={
              <Html center>
                <span className="whitespace-nowrap rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-ink-soft">
                  Memuat peralatan…
                </span>
              </Html>
            }
          >
            <MedicalScene quality={quality} />
            <ContactShadows
              position={[0, 0.02, 0]}
              opacity={0.32}
              scale={22}
              blur={2.6}
              far={7}
              resolution={quality === "high" ? 512 : 256}
              color="#3b5145"
            />
          </Suspense>

          <OrbitControls
            makeDefault
            enablePan={false}
            autoRotate={!reduced}
            autoRotateSpeed={0.55}
            enableDamping
            dampingFactor={0.06}
            minDistance={6}
            maxDistance={17}
            minPolarAngle={0.55}
            maxPolarAngle={1.42}
            target={[0, 0.85, 0]}
          />
        </Canvas>

        {/* Label ringan, bukan satu-satunya sumber informasi */}
        <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/70 bg-white/75 px-3 py-1.5 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-lime" />
          <span className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink-soft">
            Model 3D · dapat diputar
          </span>
        </div>

        {active && progress < 100 && (
          <div className="pointer-events-none absolute inset-x-4 bottom-4">
            <div className="h-[2px] w-full overflow-hidden rounded bg-ink/10">
              <div className="h-full bg-lime transition-[width] duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        <p className="pointer-events-none absolute bottom-4 right-4 text-[0.6rem] uppercase tracking-[0.14em] text-ink-soft/60">
          Geser untuk memutar · cubit untuk zoom
        </p>
      </div>
    </div>
  );
}
