"use client";

import { useEffect } from "react";

/**
 * Gerak di luar hero, dikendalikan lewat atribut data pada markup:
 *
 *  data-reveal="up"       naik dan memudar masuk
 *  data-reveal="wipe"     judul tersingkap dari bawah (clip-path)
 *  data-reveal="stagger"  anak-anaknya muncul berurutan
 *  data-reveal="image"    gambar atau peta terbuka dari bingkai
 *  data-rule              garis pemisah ditarik dari kiri
 *  data-magnetic          tombol sedikit mengikuti kursor (hanya mouse)
 *  data-parallax="rise"   elemen naik perlahan mengikuti scroll (scrub)
 *
 * Semua gerak hanya memakai transform, opacity, dan clip-path, berjalan
 * sekali saat elemen masuk layar, dan tidak aktif bila reduced motion.
 * Tanpa JavaScript, semua elemen tetap terlihat.
 */
export function Motion() {
  useEffect(() => {
    let cancelled = false;
    let revert = () => {};

    void (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const mm = gsap.matchMedia();
        mm.add(
          {
            motion: "(prefers-reduced-motion: no-preference)",
            fine: "(hover: hover) and (pointer: fine)",
          },
          (context) => {
            const { motion, fine } = context.conditions as Record<string, boolean>;
            if (!motion) return;

            const all = <T extends HTMLElement>(s: string) => gsap.utils.toArray<T>(s);
            const once = (trigger: Element, start = "top 88%") => ({ trigger, start, once: true });
            const disposers: Array<() => void> = [];

            // Naik dan memudar masuk.
            all("[data-reveal='up']").forEach((el) =>
              gsap.from(el, { y: 36, autoAlpha: 0, duration: 1.1, ease: "power3.out", scrollTrigger: once(el) }),
            );

            // Judul tersingkap dari bawah.
            all("[data-reveal='wipe']").forEach((el) =>
              gsap.fromTo(
                el,
                { clipPath: "inset(0 0 100% 0)", y: 28 },
                {
                  clipPath: "inset(0 0 -12% 0)",
                  y: 0,
                  duration: 1.2,
                  ease: "expo.out",
                  scrollTrigger: once(el, "top 90%"),
                  onComplete: () => {
                    gsap.set(el, { clearProps: "clipPath" });
                  },
                },
              ),
            );

            // Daftar muncul berurutan, total jeda dibatasi.
            all("[data-reveal='stagger']").forEach((el) =>
              gsap.from(el.children, {
                y: 28,
                autoAlpha: 0,
                duration: 1,
                ease: "power3.out",
                stagger: { each: 0.09, amount: 0.45 },
                scrollTrigger: once(el, "top 86%"),
              }),
            );

            // Gambar dan peta terbuka dari bingkai sambil menenang dari skala besar.
            all("[data-reveal='image']").forEach((el) => {
              const inner = el.matches("img") ? null : el.querySelector("iframe, img");
              gsap.fromTo(
                el,
                { clipPath: "inset(14% 10% 14% 10%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out", scrollTrigger: once(el, "top 85%") },
              );
              gsap.from(inner ?? el, {
                scale: 1.14,
                duration: 1.8,
                ease: "expo.out",
                scrollTrigger: once(el, "top 85%"),
              });
            });

            // Garis pemisah ditarik dari kiri lewat variabel CSS --rule.
            all("[data-rule]").forEach((el) =>
              gsap.fromTo(
                el,
                { "--rule": 0 },
                { "--rule": 1, duration: 1.3, ease: "expo.inOut", scrollTrigger: once(el, "top 92%") },
              ),
            );

            // Kata merek raksasa di footer naik perlahan mengikuti scroll.
            all("[data-parallax='rise']").forEach((el) =>
              gsap.fromTo(
                el,
                { yPercent: 45 },
                {
                  yPercent: 0,
                  ease: "none",
                  scrollTrigger: { trigger: el, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
                },
              ),
            );

            // Tombol magnetik: bergeser sedikit mengikuti kursor, kembali saat kursor pergi.
            if (fine) {
              all("[data-magnetic]").forEach((el) => {
                const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
                const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
                const move = (e: PointerEvent) => {
                  const r = el.getBoundingClientRect();
                  x((e.clientX - (r.left + r.width / 2)) * 0.22);
                  y((e.clientY - (r.top + r.height / 2)) * 0.3);
                };
                const leave = () => {
                  x(0);
                  y(0);
                };
                el.addEventListener("pointermove", move);
                el.addEventListener("pointerleave", leave);
                disposers.push(() => {
                  el.removeEventListener("pointermove", move);
                  el.removeEventListener("pointerleave", leave);
                });
              });
            }

            return () => disposers.forEach((d) => d());
          },
        );

        // Font dan gambar mengubah tinggi halaman: hitung ulang posisi pemicu.
        void document.fonts?.ready.then(() => !cancelled && ScrollTrigger.refresh());
        revert = () => mm.revert();
      } catch {
        /* Tanpa gerak, halaman tetap utuh. */
      }
    })();

    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  return null;
}
