"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, useProgress } from "@react-three/drei";
import { Component, Suspense, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { CameraRig } from "./CameraRig";
import { ExteriorScene } from "./ExteriorScene";
import { ReceptionScene } from "./ReceptionScene";
import { MedicalScene } from "./MedicalScene";
import { STAGE_SCENES, VEIL_POINTS, worldAt, type World } from "@/config/camera";
import { usePrefersReducedMotion, useQuality, useWebGLSupport } from "@/hooks/useQuality";
import { clinic } from "@/config/site";
import { asset } from "@/lib/asset";

/* ------------------------------------------------------------------ */
/* Error boundary                                                      */
/* ------------------------------------------------------------------ */

class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

/* ------------------------------------------------------------------ */
/* Lighting                                                            */
/* ------------------------------------------------------------------ */

function SkyGradient() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        toneMapped: false,
        fog: false,
        uniforms: {
          top: { value: new THREE.Color("#4a86c2") },
          mid: { value: new THREE.Color("#8fc0dc") },
          bottom: { value: new THREE.Color("#cfe0d6") },
        },
        vertexShader: `varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `varying vec3 vPos; uniform vec3 top; uniform vec3 mid; uniform vec3 bottom;
          void main(){
            float h = normalize(vPos).y;
            vec3 c = mix(bottom, mid, smoothstep(-0.03, 0.055, h));
            c = mix(c, top, smoothstep(0.035, 0.23, h));
            gl_FragColor = vec4(c, 1.0);
            #include <colorspace_fragment>
          }`,
      }),
    [],
  );
  return (
    <mesh scale={[560, 560, 560]} material={material} frustumCulled={false}>
      <sphereGeometry args={[1, 32, 24]} />
    </mesh>
  );
}

function ExteriorLights({ shadows }: { shadows: boolean }) {
  return (
    <>
      <hemisphereLight args={["#e6f3ff", "#c2d2a8", 1.0]} />
      <ambientLight intensity={0.22} />
      <directionalLight
        position={[58, 48, 36]}
        intensity={2.7}
        color="#fff4e4"
        castShadow={shadows}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-90}
        shadow-camera-right={90}
        shadow-camera-top={90}
        shadow-camera-bottom={-90}
        shadow-camera-near={1}
        shadow-camera-far={320}
        shadow-bias={-0.0003}
        shadow-normalBias={0.035}
      />
      <directionalLight position={[-52, 30, -30]} intensity={0.7} color="#c9dcff" />
      <directionalLight position={[0, 10, 70]} intensity={0.28} color="#ffffff" />
    </>
  );
}

function MedicalStageLights({ shadows }: { shadows: boolean }) {
  return (
    <>
      <hemisphereLight args={["#ffffff", "#e4ece6", 1.5]} />
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[8, 14, 10]}
        intensity={1.9}
        color="#fff8ec"
        castShadow={shadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-camera-near={0.5}
        shadow-camera-far={60}
        shadow-bias={-0.0006}
      />
      <pointLight position={[-5, 4, -3]} intensity={26} color="#eaf4ff" distance={26} decay={2} />
      <pointLight position={[5, 3.6, 4]} intensity={18} color="#fff2dc" distance={24} decay={2} />
    </>
  );
}

function InteriorLights({ shadows }: { shadows: boolean }) {
  return (
    <>
      <hemisphereLight args={["#ffffff", "#dfe8e2", 1.35]} />
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[10, 16, 12]}
        intensity={1.5}
        color="#fff8ec"
        castShadow={shadows}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-left={-18}
        shadow-camera-right={18}
        shadow-camera-top={18}
        shadow-camera-bottom={-18}
        shadow-camera-near={0.5}
        shadow-camera-far={60}
        shadow-bias={-0.0006}
      />
      <pointLight position={[-6, 3.4, -4]} intensity={22} color="#eaf4ff" distance={22} decay={2} />
      <pointLight position={[6, 3.2, 2]} intensity={16} color="#fff2dc" distance={20} decay={2} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Panels content                                                      */
/* ------------------------------------------------------------------ */

type StagePanel = {
  eyebrow: string;
  title: [string, string];
  body: string;
  primary?: { label: string; href: string; external?: boolean };
  secondary?: { label: string; href: string; external?: boolean };
  meta: string;
};

const PANELS: StagePanel[] = [
  {
    eyebrow: "Klinik CMC Medical Centre · Ciamis",
    title: ["Kesehatan Anda,", "Prioritas Kami."],
    body: "Selamat datang di Klinik CMC Medical Centre. Hadir untuk memberikan pelayanan kesehatan bagi masyarakat.",
    primary: { label: "Jelajahi Klinik", href: "#tentang" },
    secondary: { label: "Hubungi Kami", href: clinic.links.linktree, external: true },
    meta: "IGD 24 Jam · Rawat Inap · Poli Umum & KIA",
  },
  {
    eyebrow: "02 — Fasad Klinik",
    title: ["Hadir di Jalatrang,", "Cipaku."],
    body: "Melayani masyarakat Kabupaten Ciamis dengan pelayanan yang terarah, tenang, dan manusiawi.",
    meta: "Be Healthy With Us",
  },
  {
    eyebrow: "03 — Pintu Masuk",
    title: ["Langkah pertama", "menuju sembuh."],
    body: "Dari pendaftaran hingga konsultasi dokter, alur layanan dibuat agar Anda tahu ke mana harus melangkah.",
    meta: "IGD · Pendaftaran · Poli · Farmasi",
  },
  {
    eyebrow: "04 — Resepsionis & Ruang Tunggu",
    title: ["Disambut,", "bukan diproses."],
    body: "Ruang tunggu yang terang dan mudah dijangkau, untuk pasien maupun keluarga yang mendampingi.",
    meta: "Poli Umum · Poli KIA · Laboratorium · Farmasi",
  },
  {
    eyebrow: "05 — Lingkungan Medis",
    title: ["Ruang yang tenang,", "tindakan yang sigap."],
    body: "Area layanan medis dengan peralatan pemeriksaan dan pemantauan pasien. IGD siaga 24 jam, didukung instalasi farmasi dan laboratorium.",
    meta: "IGD 24 Jam · Rawat Inap · Farmasi · Laboratorium",
  },
  {
    eyebrow: "06 — Klinik CMC Medical Centre",
    title: ["Mari mulai", "dari satu kunjungan."],
    body: "Temukan lokasi klinik, jam layanan, dan kanal informasi resmi kami. Kami siap membantu Anda dan keluarga.",
    primary: { label: "Hubungi Kami", href: clinic.links.linktree, external: true },
    secondary: { label: "Lihat Lokasi", href: "#lokasi" },
    meta: "Be Healthy With Us",
  },
];

/* ------------------------------------------------------------------ */
/* Stage                                                               */
/* ------------------------------------------------------------------ */

export function CinematicStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const veilRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeScene, setActiveScene] = useState(0);
  const [world, setWorld] = useState<World>("exterior");
  const [loadedWorlds, setLoadedWorlds] = useState<Record<World, boolean>>({
    exterior: true,
    interior: false,
    medical: false,
  });
  const [inView, setInView] = useState(true);
  const [failed, setFailed] = useState(false);
  const [firstLoadDone, setFirstLoadDone] = useState(false);

  const quality = useQuality();
  const reducedMotion = usePrefersReducedMotion();
  const webgl = useWebGLSupport();
  const { progress: loadProgress, active: loading } = useProgress();

  const shadows = quality !== "low";

  /* Scroll → progress ------------------------------------------------ */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let killed = false;
    let trigger: { kill: () => void } | undefined;

    const paint = (p: number) => {
      const fade = 0.055;
      STAGE_SCENES.forEach((s, i) => {
        const el = panelRefs.current[i];
        if (!el) return;
        const inA = i === 0 ? 1 : (p - s.start) / fade;
        const inB = (s.end - p) / fade;
        const o = Math.max(0, Math.min(1, inA, inB));
        el.style.opacity = o.toFixed(3);
        el.style.transform = `translate3d(0, ${((1 - o) * 26).toFixed(1)}px, 0)`;
        el.style.pointerEvents = o > 0.55 ? "auto" : "none";
        el.setAttribute("aria-hidden", o > 0.35 ? "false" : "true");
      });

      if (veilRef.current) {
        let o = 0;
        for (const v of VEIL_POINTS) {
          const d = Math.abs(p - v) / 0.024;
          o = Math.max(o, Math.max(0, 1 - d));
        }
        veilRef.current.style.opacity = o.toFixed(3);
      }
      if (barRef.current) barRef.current.style.transform = `scaleY(${Math.max(0.02, p)})`;
      dotRefs.current.forEach((dot, i) => {
        if (!dot) return;
        const s = STAGE_SCENES[i];
        const on = p >= s.start - 0.01 && p <= s.end + 0.01;
        dot.dataset.active = on ? "true" : "false";
      });
    };

    const setup = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      if (killed) return;

      // Mode pratinjau: ?scene=1..4 untuk memaksa posisi kamera (dipakai untuk QA & poster).
      const params = new URLSearchParams(window.location.search);
      if (params.get("clean") === "1") section.setAttribute("data-clean", "true");
      const forced = Number(params.get("scene"));
      const exact = Number(params.get("p"));
      if (params.get("p") !== null && Number.isFinite(exact)) {
        const p = Math.min(1, Math.max(0, exact));
        progressRef.current = p;
        setActiveScene(Math.max(0, STAGE_SCENES.findIndex((sc) => p >= sc.start && p < sc.end)));
        setWorld(worldAt(p));
        setLoadedWorlds({ exterior: true, interior: true, medical: true });
        paint(p);
        return;
      }
      if (forced >= 1 && forced <= STAGE_SCENES.length) {
        const s = STAGE_SCENES[forced - 1];
        const p = (s.start + s.end) / 2;
        progressRef.current = p;
        setActiveScene(forced - 1);
        setWorld(worldAt(p));
        setLoadedWorlds({ exterior: true, interior: true, medical: true });
        paint(p);
        return;
      }

      trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          const p = self.progress;
          progressRef.current = p;

          const idx = STAGE_SCENES.findIndex((s) => p >= s.start && p < s.end);
          const nextIdx = idx === -1 ? STAGE_SCENES.length - 1 : idx;
          setActiveScene((prev) => (prev === nextIdx ? prev : nextIdx));

          const w = worldAt(p);
          setWorld((prev) => (prev === w ? prev : w));
          setLoadedWorlds((prev) => {
            if (prev[w]) return prev;
            return { ...prev, [w]: true };
          });

          paint(p);
        },
      });

      paint(0);
    };

    void setup();

    return () => {
      killed = true;
      trigger?.kill();
    };
  }, []);

  /* Pause render loop when the stage leaves the viewport --------------- */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "120px",
    });
    io.observe(section);
    return () => io.disconnect();
  }, []);

  /* Loader selesai ---------------------------------------------------- */
  useEffect(() => {
    if (!firstLoadDone && !loading && loadProgress >= 100) {
      const t = window.setTimeout(() => setFirstLoadDone(true), 450);
      return () => window.clearTimeout(t);
    }
  }, [loading, loadProgress, firstLoadDone]);

  const jumpTo = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const target = STAGE_SCENES[index];
    const mid = (target.start + target.end) / 2;
    const top = section.offsetTop + mid * (section.offsetHeight - window.innerHeight);
    window.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const showCanvas = webgl === true && !failed;
  const showPoster = webgl === false || failed;

  return (
    <section
      id="jelajah"
      ref={sectionRef}
      className="relative h-[430vh] w-full bg-[#e8efe9] md:h-[520vh]"
      aria-label="Pengalaman sinematik Klinik CMC Medical Centre"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* ---------- 3D canvas ---------- */}
        {showCanvas && (
          <div className="absolute inset-0">
            <Canvas
              shadows={shadows ? "soft" : false}
              dpr={quality === "low" ? [1, 1] : quality === "medium" ? [1, 1.5] : [1, 1.9]}
              frameloop={inView ? "always" : "never"}
              camera={{ fov: 32, near: 0.1, far: 700, position: [0, 64, 104] }}
              gl={{
                antialias: quality !== "low",
                alpha: false,
                powerPreference: "high-performance",
                preserveDrawingBuffer: true,
              }}
              onCreated={({ gl, scene }) => {
                gl.toneMapping = THREE.ACESFilmicToneMapping;
                gl.toneMappingExposure = 1.02;
                gl.outputColorSpace = THREE.SRGBColorSpace;
                scene.fog = new THREE.Fog("#d6e4da", 150, 460);
              }}
            >
              <color attach="background" args={["#e6ede2"]} />
              <SkyGradient />
              <CameraRig progressRef={progressRef} reducedMotion={reducedMotion} />

              <group visible={world === "exterior"}>
                <ExteriorLights shadows={shadows} />
                <SceneBoundary onError={() => setFailed(true)}>
                  <Suspense fallback={null}>
                    <ExteriorScene quality={quality} />
                  </Suspense>
                </SceneBoundary>
                {firstLoadDone && shadows && (
                  <ContactShadows
                    position={[0, 0.06, 0]}
                    scale={110}
                    far={16}
                    blur={2.6}
                    opacity={0.42}
                    resolution={quality === "high" ? 1024 : 512}
                    color="#33402c"
                    frames={1}
                  />
                )}
              </group>

              {loadedWorlds.interior && (
                <group visible={world === "interior"}>
                  <InteriorLights shadows={shadows} />
                  <SceneBoundary onError={() => setFailed(true)}>
                    <Suspense fallback={null}>
                      <ReceptionScene quality={quality} />
                    </Suspense>
                  </SceneBoundary>
                </group>
              )}

              {loadedWorlds.medical && (
                <group visible={world === "medical"}>
                  <MedicalStageLights shadows={shadows} />
                  <SceneBoundary onError={() => setFailed(true)}>
                    <Suspense fallback={null}>
                      <MedicalScene quality={quality} />
                    </Suspense>
                  </SceneBoundary>
                </group>
              )}
            </Canvas>
          </div>
        )}

        {/* ---------- Poster fallback ---------- */}
        {showPoster && (
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/clinic/aerial.jpg")}
              alt="Ilustrasi bangunan klinik konseptual dengan taman dan area parkir"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e2340]/85 via-[#0e2340]/25 to-transparent" />
          </div>
        )}

        {/* ---------- Color grade + scrim ---------- */}
        <div data-stage-ui className="pointer-events-none absolute inset-0 bg-[radial-gradient(125%_95%_at_50%_8%,transparent_48%,rgba(14,35,64,0.10)_100%)]" />
        <div data-stage-ui className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-[linear-gradient(to_top,rgba(10,26,45,0.66)_0%,rgba(10,26,45,0.30)_44%,rgba(10,26,45,0.05)_76%,transparent_100%)]" />
        <div data-stage-ui className="pointer-events-none absolute inset-y-0 left-0 w-[92%] bg-[linear-gradient(to_right,rgba(9,24,42,0.62)_0%,rgba(9,24,42,0.34)_46%,rgba(9,24,42,0.06)_78%,transparent_100%)] md:w-[66%]" />

        {/* ---------- Transition veil ---------- */}
        <div
          ref={veilRef}
          className="pointer-events-none absolute inset-0 z-20 bg-[#f2f7f2] opacity-0"
          aria-hidden
        />

        {/* ---------- Panels ---------- */}
        <div data-stage-ui className="absolute inset-0 z-10">
          <div className="container-cmc relative h-full">
            {PANELS.map((panel, i) => (
              <div
                key={i}
                ref={(el) => {
                  panelRefs.current[i] = el;
                }}
                className="absolute inset-x-5 bottom-[13vh] will-change-[opacity,transform] [text-shadow:0_2px_38px_rgba(8,20,34,0.72),0_1px_4px_rgba(8,20,34,0.55)] sm:inset-x-8 md:inset-x-10 md:bottom-[14vh] lg:max-w-[46rem] xl:max-w-[52rem] 2xl:max-w-[58rem]"
                style={{ opacity: i === 0 ? 1 : 0 }}
              >
                <p className="mb-4 inline-flex items-center gap-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-lime-soft sm:text-[0.7rem]">
                  <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                  {panel.eyebrow}
                </p>

                {i === 0 ? (
                  <h1 className="display-xl text-white">
                    {panel.title[0]}
                    <br />
                    <span className="text-white/95">{panel.title[1]}</span>
                  </h1>
                ) : (
                  <h2 className="display-lg text-white">
                    {panel.title[0]}
                    <br />
                    <span className="text-white/95">{panel.title[1]}</span>
                  </h2>
                )}

                <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-white/88 sm:text-base md:text-[1.05rem]">
                  {panel.body}
                </p>

                {panel.primary && panel.secondary && (
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={panel.primary.href}
                      {...(panel.primary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="btn btn-lime w-full sm:w-auto"
                    >
                      {panel.primary.label}
                      {panel.primary.external ? <ArrowUpRight /> : <ArrowDown />}
                    </a>
                    <a
                      href={panel.secondary.href}
                      {...(panel.secondary.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="btn btn-ghost w-full sm:w-auto"
                    >
                      {panel.secondary.label}
                      <ArrowUpRight />
                    </a>
                  </div>
                )}

                <p className="mt-7 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white/55 sm:text-xs">
                  {panel.meta}
                </p>

                {i === 0 && (
                  <div className="mt-9 hidden items-center gap-3 text-white/45 md:flex">
                    <span className="relative h-10 w-[1px] overflow-hidden bg-white/20">
                      <span className="scroll-hint-dot absolute inset-x-0 top-0 h-4 bg-lime" />
                    </span>
                    <span className="text-[0.65rem] uppercase tracking-[0.22em]">Gulir untuk masuk</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* ---------- Scene rail (desktop) ---------- */}
        <div data-stage-ui className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-5 lg:flex">
          <div className="relative h-40 w-[2px] overflow-hidden rounded bg-white/20">
            <div ref={barRef} className="absolute inset-x-0 top-0 h-full origin-top bg-lime" />
          </div>
          <div className="flex flex-col gap-3">
            {STAGE_SCENES.map((s, i) => (
              <button
                key={s.id}
                ref={(el) => {
                  dotRefs.current[i] = el;
                }}
                onClick={() => jumpTo(i)}
                data-active={i === 0 ? "true" : "false"}
                className="group flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.16em] text-white/45 transition-colors data-[active=true]:text-white hover:text-white"
                aria-label={`Ke scene ${s.id}: ${s.label}`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-current transition-all group-data-[active=true]:scale-150" />
                <span className="hidden xl:inline">{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ---------- Loading ---------- */}
        {!firstLoadDone && (
          <div
            className={`absolute inset-0 z-30 flex items-center justify-center bg-[#0e2340] transition-opacity duration-700 ${
              !loading && loadProgress >= 100 ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            <div className="w-[min(20rem,80vw)] text-center">
              <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/20">
                <span className="h-2 w-2 animate-ping rounded-full bg-lime" />
              </div>
              <p className="font-display text-lg font-semibold text-white">Menyiapkan pengalaman 3D</p>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-white/45">
                {Math.round(loadProgress)}%
              </p>
              <div className="mt-5 h-[2px] w-full overflow-hidden bg-white/15">
                <div
                  className="h-full bg-lime transition-[width] duration-300"
                  style={{ width: `${Math.max(4, loadProgress)}%` }}
                />
              </div>
              <p className="mt-6 text-[0.7rem] leading-relaxed text-white/40">
                Memuat model bangunan dan interior. Konten teks tetap dapat dibaca tanpa 3D.
              </p>
            </div>
          </div>
        )}

        {/* ---------- Canvas controls ---------- */}
        <div data-stage-ui className="absolute bottom-5 right-5 z-10 flex items-center gap-2">
          <span className="rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.14em] text-white/60 backdrop-blur">
            Scene {activeScene + 1} / 4
          </span>
        </div>
      </div>
    </section>
  );
}

function ArrowDown() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 4v14m0 0 6-6m-6 6-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
