"use client";

import { useEffect, useRef } from "react";
import {
  INTERIOR_START,
  ROOMS,
  clamp01,
  roomLocal,
  roomOpacity,
  smoothstep,
} from "@/config/interior";
import { asset } from "@/lib/asset";

type Props = {
  progressRef: React.RefObject<number>;
  reducedMotion: boolean;
};

/**
 * Lapisan tur interior yang digerakkan gulir.
 *
 * Enam ruang ditumpuk; masing-masing muncul dan memudar pada jendela
 * progresnya sendiri. Di dalam satu ruang, gambar bergerak pelan
 * (Ken Burns) dan teks bergeser berlawanan arah untuk memberi kedalaman —
 * sehingga perpindahan terasa seperti kamera yang berjalan masuk, bukan
 * sekadar pergantian slide.
 *
 * Semua pembaruan ditulis langsung ke DOM lewat satu loop rAF agar tidak
 * memicu render React pada setiap frame gulir.
 */
export function InteriorWalkthrough({ progressRef, reducedMotion }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const copyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    let raf = 0;
    let lastIndex = -1;

    const tick = () => {
      const p = clamp01(progressRef.current ?? 0);

      const root = rootRef.current;
      if (root) {
        const enter = smoothstep((p - INTERIOR_START) / 0.035);
        root.style.opacity = enter.toFixed(3);
        root.style.visibility = enter <= 0.002 ? "hidden" : "visible";
      }

      let active = 0;

      ROOMS.forEach((room, i) => {
        const isLast = i === ROOMS.length - 1;
        const o = roomOpacity(room, p, isLast);
        const local = roomLocal(room, p);

        const slide = slideRefs.current[i];
        if (slide) slide.style.opacity = o.toFixed(3);

        const img = imgRefs.current[i];
        if (img) {
          const scale = 1.14 - local * 0.11;
          const shift = (0.5 - local) * 5.5;
          img.style.transform = `scale(${scale.toFixed(4)}) translate3d(0, ${shift.toFixed(2)}%, 0)`;
        }

        const copy = copyRefs.current[i];
        if (copy) {
          copy.style.opacity = o.toFixed(3);
          copy.style.transform = `translate3d(0, ${((0.5 - local) * 30).toFixed(1)}px, 0)`;
        }

        if (o > 0.5) active = i;
      });

      if (active !== lastIndex) {
        lastIndex = active;
        dotRefs.current.forEach((dot, i) => {
          if (!dot) return;
          dot.style.opacity = i === active ? "1" : "0.32";
          dot.style.width = i === active ? "1.9rem" : "0.75rem";
        });
        if (counterRef.current) counterRef.current.textContent = ROOMS[active].index;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [progressRef, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0 z-[6] opacity-0"
      style={{ visibility: "hidden" }}
    >
      {ROOMS.map((room, i) => (
        <div
          key={room.id}
          ref={(el) => {
            slideRefs.current[i] = el;
          }}
          className="absolute inset-0 will-change-[opacity]"
          style={{ opacity: 0 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={(el) => {
              imgRefs.current[i] = el;
            }}
            src={asset(room.image)}
            alt={`Interior ${room.name} Klinik CMC Medical Centre`}
            className="h-full w-full object-cover will-change-transform"
            loading={i < 2 ? "eager" : "lazy"}
            decoding="async"
          />

          {/* Selubung sinematik: gelap di kiri agar teks terbaca. */}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,16,25,0.88)_0%,rgba(5,16,25,0.66)_32%,rgba(5,16,25,0.2)_60%,rgba(5,16,25,0.04)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,16,25,0.74),transparent_48%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(125%_95%_at_50%_8%,transparent_46%,rgba(4,14,22,0.42)_100%)]" />

          <div
            ref={(el) => {
              copyRefs.current[i] = el;
            }}
            className="absolute inset-0 will-change-[opacity,transform]"
          >
            <div className="container-lux flex h-full items-end pb-[17vh] md:items-center md:pb-0">
              <div className="max-w-[27rem]">
                <div className="flex items-center gap-3 text-white/55">
                  <span className="font-display text-[0.82rem] tabular-nums text-brass-soft">
                    {room.index}
                  </span>
                  <span className="h-px w-8 bg-white/25" />
                  <span className="text-[0.55rem] uppercase tracking-[0.26em]">{room.kicker}</span>
                </div>

                <h2 className="display-2 mt-5 text-white [text-shadow:0_2px_40px_rgba(4,14,22,0.4)]">
                  {room.name}
                </h2>

                <p className="mt-5 max-w-[24rem] text-[0.84rem] leading-[1.8] text-white/65 sm:text-[0.88rem]">
                  {room.body}
                </p>

                <span className="mt-7 block h-px w-16 bg-brass-soft/70" />
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Label atas */}
      <div className="absolute inset-x-0 top-0 z-10">
        <div className="container-lux flex items-center justify-between pt-24 md:pt-28">
          <p className="eyebrow eyebrow-light text-[0.55rem]">Tur Interior · CMC</p>
          <p className="hidden items-baseline gap-2 text-white/35 sm:flex">
            <span ref={counterRef} className="font-display text-[0.92rem] text-white/80">
              01
            </span>
            <span className="text-[0.52rem] uppercase tracking-[0.22em]">
              / {String(ROOMS.length).padStart(2, "0")}
            </span>
          </p>
        </div>
      </div>

      {/* Indeks ruang di sisi kanan */}
      <div className="absolute right-5 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-3.5 md:right-8 md:flex">
        {ROOMS.map((room, i) => (
          <span key={room.id} className="flex items-center gap-2.5">
            <span className="text-[0.5rem] uppercase tracking-[0.18em] text-white/30">
              {room.index}
            </span>
            <span
              ref={(el) => {
                dotRefs.current[i] = el;
              }}
              className="block h-px bg-brass-soft transition-[width,opacity] duration-500 ease-out"
              style={{ width: "0.75rem", opacity: 0.32 }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
