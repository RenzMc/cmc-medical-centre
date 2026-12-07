"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { useProgress } from "@react-three/drei";
import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { CameraRig } from "./CameraRig";
import { ClinicBuilding } from "./ClinicBuilding";
import { STAGE_LABELS } from "@/config/camera";
import { INTERIOR_START } from "@/config/interior";
import { InteriorWalkthrough } from "./InteriorWalkthrough";
import { usePrefersReducedMotion, useQuality, useWebGLSupport } from "@/hooks/useQuality";
import { clinic } from "@/config/site";
import { asset } from "@/lib/asset";

/* ------------------------------------------------------------------ */
/* Batas kesalahan scene                                               */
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
    return this.state.failed ? null : this.props.children;
  }
}

/* ------------------------------------------------------------------ */
/* Langit senja hangat                                                 */
/* ------------------------------------------------------------------ */

function Sky() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        toneMapped: false,
        fog: false,
        uniforms: {
          top: { value: new THREE.Color("#3a6a99") },
          mid: { value: new THREE.Color("#6f9cba") },
          lowMid: { value: new THREE.Color("#b9cdd2") },
          horizon: { value: new THREE.Color("#f9e6c4") },
          sunDir: { value: new THREE.Vector3(0.62, 0.08, 0.78).normalize() },
        },
        vertexShader: `varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `
          varying vec3 vPos;
          uniform vec3 top; uniform vec3 mid; uniform vec3 lowMid; uniform vec3 horizon;
          uniform vec3 sunDir;
          void main(){
            vec3 dir = normalize(vPos);
            float h = dir.y;

            vec3 c = mix(horizon, lowMid, smoothstep(-0.015, 0.085, h));
            c = mix(c, mid, smoothstep(0.065, 0.26, h));
            c = mix(c, top, smoothstep(0.22, 0.62, h));

            // Cahaya matahari rendah: hangat, lembut, hanya di dekat horizon.
            float sun = pow(max(0.0, dot(dir, sunDir)), 14.0);
            float band = 1.0 - smoothstep(0.0, 0.30, abs(h - 0.02));
            c += vec3(1.0, 0.78, 0.52) * sun * 0.26 * band;

            // Sedikit pendar hangat tepat di garis cakrawala.
            c += vec3(0.10, 0.07, 0.03) * (1.0 - smoothstep(0.0, 0.045, abs(h)));

            gl_FragColor = vec4(c, 1.0);
            #include <colorspace_fragment>
          }`,
      }),
    [],
  );

  return (
    <mesh scale={[520, 520, 520]} material={material} frustumCulled={false}>
      <sphereGeometry args={[1, 48, 32]} />
    </mesh>
  );
}

/* ------------------------------------------------------------------ */
/* Peta lingkungan (refleksi kaca & logam)                             */
/* ------------------------------------------------------------------ */

function EnvironmentMap() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext("2d")!;

    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0.0, "#3d6d9c");
    g.addColorStop(0.3, "#7ea6c2");
    g.addColorStop(0.48, "#c3d4d6");
    g.addColorStop(0.56, "#f6e0b8");
    g.addColorStop(0.62, "#fdf2dc");
    g.addColorStop(0.72, "#cfc4a8");
    g.addColorStop(1.0, "#a89f8c");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 1024, 512);

    const sun = ctx.createRadialGradient(700, 288, 0, 700, 288, 300);
    sun.addColorStop(0, "rgba(255,240,208,0.95)");
    sun.addColorStop(0.5, "rgba(255,226,180,0.35)");
    sun.addColorStop(1, "rgba(255,226,180,0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, 1024, 512);

    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;

    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromEquirectangular(tex).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.7;

    tex.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = null;
      env.dispose();
    };
  }, [gl, scene]);

  return null;
}

/* ------------------------------------------------------------------ */
/* Cahaya: matahari rendah yang bergeser mengikuti gulir               */
/* ------------------------------------------------------------------ */

function HeroLights({
  shadows,
  progressRef,
}: {
  shadows: boolean;
  progressRef: React.RefObject<number>;
}) {
  const key = useRef<THREE.DirectionalLight>(null);
  const fill = useRef<THREE.DirectionalLight>(null);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const p = progressRef.current ?? 0;
      if (key.current) {
        key.current.position.set(34 - p * 26, 22 - p * 6, 26 + p * 6);
        key.current.intensity = 2.6 - p * 0.25;
      }
      if (fill.current) {
        fill.current.intensity = 0.5 + p * 0.25;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progressRef]);

  return (
    <>
      <hemisphereLight args={["#dbe9f4", "#b3a684", 0.8]} />
      <ambientLight intensity={0.2} />
      <directionalLight
        ref={key}
        position={[34, 22, 26]}
        intensity={2.6}
        color="#fff0d6"
        castShadow={shadows}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-left={-110}
        shadow-camera-right={110}
        shadow-camera-top={110}
        shadow-camera-bottom={-110}
        shadow-camera-near={1}
        shadow-camera-far={320}
        shadow-bias={-0.0004}
        shadow-normalBias={0.04}
      />
      <directionalLight ref={fill} position={[-40, 16, 22]} intensity={0.7} color="#bcd6ea" />
      <directionalLight position={[0, 8, 46]} intensity={0.4} color="#fff6e6" />
      {/* Rim hangat dari arah matahari rendah, memisahkan atap dari langit. */}
      <directionalLight position={[30, 4.5, 34]} intensity={0.9} color="#ffd9a8" />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Panggung hero                                                       */
/* ------------------------------------------------------------------ */

const FACTS = [
  { k: "IGD", v: "24 jam" },
  { k: "Akreditasi", v: "Paripurna" },
  { k: "Pasien", v: "BPJS & Umum" },
];

export function HeroStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const barRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const labelPrefixRef = useRef<HTMLSpanElement>(null);

  const [inView, setInView] = useState(true);
  const [interiorActive, setInteriorActive] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [preview, setPreview] = useState<number | null>(null);

  const quality = useQuality();
  const reducedMotion = usePrefersReducedMotion();
  const webgl = useWebGLSupport();
  const { progress: loadProgress, active: loading } = useProgress();

  const shadows = quality !== "low";

  /* ---- Gulir → progres + label ---- */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let killed = false;
    let trigger: { kill: () => void } | undefined;
    let ctx: { revert: () => void } | undefined;

    const paint = (p: number) => {
      if (barRef.current) barRef.current.style.transform = `scaleX(${Math.max(0.015, p)})`;

      // Fasad 3D memudar tepat saat kamera mencapai pintu masuk, lalu
      // lapisan tur interior mengambil alih layar.
      // Saat pengguna meminta gerak dikurangi, tur interior tidak dirender;
      // fasad 3D dibiarkan tetap terlihat agar layar tidak kosong.
      const canvasFade =
        reducedMotion || p <= INTERIOR_START
          ? 1
          : Math.max(0, 1 - (p - INTERIOR_START) / 0.045);
      if (canvasWrapRef.current) {
        canvasWrapRef.current.style.opacity = canvasFade.toFixed(3);
      }
      if (labelPrefixRef.current) {
        labelPrefixRef.current.textContent =
          !reducedMotion && p >= INTERIOR_START ? "Interior Klinik" : "Fasad Klinik";
      }
      setInteriorActive(p >= INTERIOR_START - 0.005);

      const current = [...STAGE_LABELS].reverse().find((s) => p >= s.at) ?? STAGE_LABELS[0];
      if (labelRef.current && labelRef.current.textContent !== current.label) {
        labelRef.current.textContent = current.label;
      }

      // Teks utama & lapisan gelap memudar saat kamera masuk ke fasad,
      // supaya bangunan terlihat bersih tanpa selubung gelap.
      const o = p <= 0.03 ? 1 : Math.max(0, 1 - (p - 0.03) / 0.16);
      if (copyRef.current) {
        copyRef.current.style.opacity = o.toFixed(3);
        copyRef.current.style.transform = `translate3d(0, ${(-(1 - o) * 40).toFixed(1)}px, 0)`;
        copyRef.current.style.pointerEvents = o > 0.4 ? "auto" : "none";
      }
      if (scrimRef.current) scrimRef.current.style.opacity = o.toFixed(3);
    };

    const setup = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      if (killed) return;

      // Mode pratinjau untuk QA/poster: ?p=0.42
      const params = new URLSearchParams(window.location.search);
      const exact = Number(params.get("p"));
      if (params.get("p") !== null && Number.isFinite(exact)) {
        const p = Math.min(1, Math.max(0, exact));
        progressRef.current = p;
        setPreview(p);
        paint(p);
        return;
      }

      trigger = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          progressRef.current = self.progress;
          paint(self.progress);
        },
      });

      paint(0);
    };

    void setup();

    return () => {
      killed = true;
      trigger?.kill();
      ctx?.revert();
    };
  }, [reducedMotion]);

  /* ---- Animasi masuk (setelah aset siap) ---- */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !ready) return;

    if (reducedMotion || preview !== null) {
      const els = section.querySelectorAll<HTMLElement>(
        "[data-hero-eyebrow],[data-hero-copy],[data-hero-cta],[data-hero-facts]",
      );
      els.forEach((el) => {
        // Di mode pratinjau, biarkan paint() yang mengatur opasitas sesuai
        // progres kamera — jangan dipaksa tampil.
        if (preview === null) el.style.opacity = "1";
        el.style.transform = "none";
      });
      section
        .querySelectorAll<HTMLElement>("[data-hero-line] > span")
        .forEach((el) => (el.style.transform = "none"));
      return;
    }

    let ctx: { revert: () => void } | undefined;
    let killed = false;

    void (async () => {
      const { gsap } = await import("gsap");
      if (killed) return;
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(
          "[data-hero-eyebrow]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 1.1 },
          0.1,
        )
          .fromTo(
            "[data-hero-line] > span",
            { yPercent: 118 },
            { yPercent: 0, duration: 1.35, stagger: 0.12, ease: "power4.out" },
            0.2,
          )
          .fromTo(
            "[data-hero-copy]",
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 1.1 },
            0.6,
          )
          .fromTo(
            "[data-hero-cta]",
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.08 },
            0.7,
          )
          .fromTo(
            "[data-hero-facts]",
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 1 },
            0.9,
          );
      }, section);
    })();

    return () => {
      killed = true;
      ctx?.revert();
    };
  }, [ready, reducedMotion, preview]);

  /* ---- Pause render saat keluar layar ---- */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      rootMargin: "140px",
    });
    io.observe(section);
    return () => io.disconnect();
  }, []);

  /* ---- Loader: siap setelah aset selesai (atau batas waktu) ---- */
  useEffect(() => {
    if (ready || loading) return;
    const t = window.setTimeout(() => setReady(true), loadProgress >= 100 ? 250 : 1400);
    return () => window.clearTimeout(t);
  }, [loading, loadProgress, ready]);

  const showCanvas = webgl === true && !failed;

  return (
    <section
      id="jelajah"
      ref={sectionRef}
      className="relative h-[380vh] w-full bg-[#0d2233] md:h-[460vh]"
      aria-label="Klinik CMC Medical Centre"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* ---------- 3D ---------- */}
        {showCanvas && (
          <div
            ref={canvasWrapRef}
            className="absolute inset-0 will-change-[opacity]"
          >
            <Canvas
              shadows={shadows ? "soft" : false}
              dpr={quality === "low" ? [1, 1] : quality === "medium" ? [1, 1.4] : [1, 1.8]}
              frameloop={inView && !interiorActive ? "always" : "never"}
              camera={{ fov: 30, near: 0.1, far: 720, position: [26, 8.8, 48] }}
              gl={{
                antialias: quality !== "low",
                alpha: false,
                powerPreference: "high-performance",
              }}
              onCreated={({ gl, scene }) => {
                gl.toneMapping = THREE.ACESFilmicToneMapping;
                gl.toneMappingExposure = 1.0;
                gl.outputColorSpace = THREE.SRGBColorSpace;
                scene.fog = new THREE.Fog("#e9dcc0", 60, 250);
              }}
            >
              <Sky />
              <EnvironmentMap />
              <HeroLights shadows={shadows} progressRef={progressRef} />
              <CameraRig progressRef={progressRef} reducedMotion={reducedMotion} />
              <SceneBoundary onError={() => setFailed(true)}>
                <Suspense fallback={null}>
                  <ClinicBuilding quality={quality} />
                </Suspense>
              </SceneBoundary>
              {/* Bayangan kontak dilepas: bayangan directional sudah cukup dan
                  bidang ContactShadows sempat menyisakan tepi persegi di plaza. */}
            </Canvas>
          </div>
        )}

        {/* ---------- Fallback tanpa WebGL ---------- */}
        {!showCanvas && (
          <div className="absolute inset-0 bg-[#0d2233]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset("/images/clinic/facade.jpg")}
              alt="Bangunan Klinik CMC Medical Centre di Jalatrang, Cipaku, Ciamis"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(8,22,34,0.92),rgba(8,22,34,0.45)_55%,rgba(8,22,34,0.2))]" />
          </div>
        )}

        {/* ---------- Tur interior (ruang demi ruang) ---------- */}
        <InteriorWalkthrough progressRef={progressRef} reducedMotion={reducedMotion} />

        {/* ---------- Lapisan sinematik ---------- */}
        <div ref={scrimRef} className="pointer-events-none absolute inset-0 will-change-[opacity]">
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_10%,transparent_52%,rgba(6,18,28,0.14)_100%)]" />
          <div className="absolute inset-y-0 left-0 w-full bg-[linear-gradient(to_right,rgba(6,17,27,0.7)_0%,rgba(6,17,27,0.52)_24%,rgba(6,17,27,0.24)_42%,rgba(6,17,27,0.04)_58%,transparent_70%)] md:w-[70%]" />
          <div className="absolute inset-x-0 bottom-0 h-[22%] bg-[linear-gradient(to_top,rgba(6,17,27,0.24),transparent)]" />
        </div>
        <div className="grain pointer-events-none absolute inset-0 opacity-[0.5]" />

        {/* ---------- Teks ---------- */}
        <div className="absolute inset-0 z-10">
          <div className="container-lux flex h-full flex-col justify-end pb-[13vh] md:justify-center md:pb-0">
            <div ref={copyRef} className="max-w-[30rem] will-change-[opacity,transform]">
              <p data-hero-eyebrow className="eyebrow eyebrow-light text-[0.6rem] sm:text-[0.65rem]">
                Klinik CMC Medical Centre · Ciamis
              </p>

              <h1 className="display-1 mt-6 text-[clamp(2.4rem,4.8vw,4.4rem)] text-white [text-shadow:0_2px_40px_rgba(4,14,22,0.45)]">
                <span data-hero-line className="block overflow-hidden pb-[0.08em]">
                  <span className="block">Kesehatan Anda,</span>
                </span>
                <span data-hero-line className="block overflow-hidden pb-[0.08em]">
                  <span className="block italic-accent text-white/90">prioritas kami.</span>
                </span>
              </h1>

              <p
                data-hero-copy
                className="mt-7 max-w-[30rem] text-[0.95rem] leading-[1.8] text-white/70 sm:text-base"
              >
                Pelayanan kesehatan di Jalatrang, Cipaku — IGD 24 jam, rawat inap, dan poli umum
                dalam satu alur yang tenang dan terarah.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a data-hero-cta href="#tentang" className="btn btn-lime sheen w-full sm:w-auto">
                  Jelajahi Klinik
                  <ArrowDown />
                </a>
                <a
                  data-hero-cta
                  href={clinic.links.linktree}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost w-full sm:w-auto"
                >
                  Hubungi Kami
                  <ArrowUpRight />
                </a>
              </div>

              <dl
                data-hero-facts
                className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-5"
              >
                {FACTS.map((f) => (
                  <div key={f.k}>
                    <dt className="text-[0.55rem] font-medium uppercase tracking-[0.22em] text-white/45">
                      {f.k}
                    </dt>
                    <dd className="mt-1 font-display text-[0.95rem] text-white/90">{f.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        {/* ---------- UI bawah: progres & label ---------- */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10">
          <div className="container-lux flex items-end justify-between pb-6">
            <div className="flex items-center gap-3 text-white/50">
              <span className="relative block h-9 w-[1px] overflow-hidden bg-white/20">
                <span className="scroll-line absolute inset-0 bg-brass-soft" />
              </span>
              <span className="text-[0.55rem] uppercase tracking-[0.24em]">Gulir</span>
            </div>

            <div className="flex items-center gap-3 text-white/55">
              <span
                ref={labelPrefixRef}
                className="hidden text-[0.55rem] uppercase tracking-[0.24em] sm:inline"
              >
                Fasad Klinik
              </span>
              <span className="hidden h-px w-10 bg-white/25 sm:block" />
              <span
                ref={labelRef}
                className="min-w-[5.5rem] text-right font-display text-[0.8rem] italic text-white/80"
              >
                Fasad
              </span>
            </div>
          </div>
          <div className="h-[2px] w-full bg-white/10">
            <span
              ref={barRef}
              className="block h-full origin-left bg-brass-soft/80"
              style={{ transform: "scaleX(0.015)" }}
            />
          </div>
        </div>

        {/* ---------- Tirai pembuka ---------- */}
        {preview === null && (
          <div
            data-hero-veil
            className={`pointer-events-none absolute inset-0 z-30 bg-[#08161f] transition-opacity duration-[1400ms] ease-out ${
              ready ? "opacity-0" : "opacity-100"
            }`}
            aria-hidden
          />
        )}

        {/* ---------- Loader ---------- */}
        {preview === null && !ready && (
          <div
            className={`absolute inset-0 z-20 flex items-center justify-center bg-[#08161f] transition-opacity duration-700 ${
              !loading && loadProgress >= 100 ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          >
            <div className="w-[min(17rem,72vw)] text-center">
              <p className="font-display text-2xl tracking-[0.2em] text-white/90">CMC</p>
              <p className="mt-2 text-[0.55rem] uppercase tracking-[0.32em] text-white/35">
                Medical Centre
              </p>
              <div className="mt-7 h-[1px] w-full overflow-hidden bg-white/12">
                <div
                  className="h-full bg-brass-soft transition-[width] duration-500"
                  style={{ width: `${Math.max(3, loadProgress)}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ArrowDown() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 4v14m0 0 6-6m-6 6-6-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
