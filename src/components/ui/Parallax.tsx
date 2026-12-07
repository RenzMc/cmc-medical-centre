"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ParallaxProps = {
  children?: ReactNode;
  className?: string;
  /**
   * Total pergeseran vertikal dalam persen tinggi elemen.
   * Positif = bergerak lebih lambat dari gulir (terasa "di belakang").
   * Negatif = bergerak berlawanan arah (terasa "di depan").
   */
  speed?: number;
  /** Skala awal agar tidak ada celah saat elemen bergeser. */
  scale?: number;
};

/**
 * Parallax berbasis GSAP ScrollTrigger.
 *
 * Elemen bergerak dari +speed/2 ke -speed/2 sepanjang perjalanannya di
 * viewport, dengan scrub agar terikat langsung ke posisi gulir. Lenis sudah
 * disinkronkan ke ScrollTrigger di SmoothScroll, jadi gerak tetap mulus.
 */
export function Parallax({ children, className = "", speed = 10, scale = 1 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let killed = false;
    let ctx: { revert: () => void } | undefined;

    void (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      if (killed) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { yPercent: speed / 2, scale },
          {
            yPercent: -speed / 2,
            scale,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          },
        );
      }, el);
    })();

    return () => {
      killed = true;
      ctx?.revert();
    };
  }, [speed, scale]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/** Garis yang "digambar" mengikuti gulir — dipakai pada alur kunjungan. */
export function ScrollLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.transform = "scaleX(1)";
      return;
    }

    let killed = false;
    let ctx: { revert: () => void } | undefined;

    void (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      if (killed) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top 82%",
              end: "bottom 55%",
              scrub: 0.4,
            },
          },
        );
      }, el);
    })();

    return () => {
      killed = true;
      ctx?.revert();
    };
  }, []);

  return (
    <span
      ref={ref}
      className={`block origin-left ${className}`}
      style={{ transform: "scaleX(0)" }}
    />
  );
}
