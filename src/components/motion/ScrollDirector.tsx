"use client";

import { useEffect } from "react";
import { loadMotion, mixHex, smoothstep } from "@/lib/motion";

/**
 * Sutradara gulir: satu tempat yang menulis semua gerak halaman.
 *
 * Tugasnya:
 *  1. Atmosfer. Membaca `data-atmo` tiap bab, lalu mencampur warna itu
 *     mengikuti posisi scroll sehingga latar bergerak mulus dari terang ke
 *     gelap dan kembali. Ditulis ke `--atmo` pada <html>.
 *  2. Membangun bab. `[data-fade]` dan teks bertopeng masuk berurutan, dengan
 *     scrub agar gerak mengikuti scroll.
 *  3. Kedalaman. `[data-parallax="N"]` bergerak dari +N ke -N.
 *  4. Garis dan bingkai. `[data-draw]` menarik garis, `[data-rule]` menumbuhkan
 *     garis pemisah, `[data-clip]` membuka bingkai gambar atau peta.
 *  5. Panggung keluar. Di layar lebar, panggung lengket mengecil dan memudar
 *     di ujung rentangnya agar bab berikutnya muncul dari baliknya.
 *  6. Tombol magnetik, hanya untuk penunjuk presisi.
 *
 * Semua gerak memakai transform, opacity, atau clip-path. Tidak ada yang
 * mengubah ukuran kotak, jadi tidak ada pergeseran tata letak. Bila pengguna
 * memilih reduced motion, seluruh blok dilewati dan halaman tampil diam.
 */
export function ScrollDirector() {
  useEffect(() => {
    let cancelled = false;
    let revert = () => {};

    void (async () => {
      try {
        const { gsap, ScrollTrigger } = await loadMotion();
        if (cancelled) return;

        const root = document.documentElement;
        root.classList.remove("no-motion");

        const mm = gsap.matchMedia();
        mm.add(
          {
            motion: "(prefers-reduced-motion: no-preference)",
            wide: "(min-width: 900px)",
            fine: "(hover: hover) and (pointer: fine)",
          },
          (context) => {
            const { motion, wide, fine } = context.conditions as Record<string, boolean>;
            if (!motion) return;

            const disposers: Array<() => void> = [];

            // ---------- 1. Atmosfer: satu warna untuk seluruh halaman ----------
            const scenes = gsap.utils.toArray<HTMLElement>("[data-atmo]");
            const ramp = scenes.map((el) => ({
              el,
              at: el.offsetTop,
              color: el.dataset.atmo || "#f6f8f7",
            }));

            const paint = (scroll: number) => {
              if (!ramp.length) return;
              const vh = window.innerHeight;
              // Warna dibaca di tengah layar: itulah bab yang sedang dinikmati.
              const focus = scroll + vh * 0.5;
              let color = ramp[0].color;
              for (let i = 1; i < ramp.length; i += 1) {
                const to = ramp[i].at;
                const from = to - vh;
                if (focus >= to) {
                  color = ramp[i].color;
                  continue;
                }
                if (focus > from) {
                  color = mixHex(
                    ramp[i - 1].color,
                    ramp[i].color,
                    smoothstep((focus - from) / Math.max(1, to - from)),
                  );
                }
                break;
              }
              root.style.setProperty("--atmo", color);
              root.style.setProperty("--glow-y", `${Math.round(scroll * -0.06)}px`);
            };

            const master = ScrollTrigger.create({
              trigger: document.body,
              start: "top top",
              end: "bottom bottom",
              onUpdate: (self) => {
                paint(self.scroll());
                root.style.setProperty("--page-progress", String(self.progress));
              },
              onRefresh: (self) => {
                ramp.forEach((r) => {
                  r.at = r.el.offsetTop;
                });
                paint(self.scroll());
              },
            });
            paint(window.scrollY);
            disposers.push(() => master.kill());

            // ---------- 2. Membangun bab ----------
            gsap.utils.toArray<HTMLElement>("[data-build]").forEach((el) => {
              const stage = el.closest<HTMLElement>(".scene-stage");
              const sticky = !!stage && getComputedStyle(stage).position === "sticky";
              const trigger = sticky && stage ? stage : el;
              const lines = el.querySelectorAll<HTMLElement>(".mask-line > span, .mask-block > *");
              const fades = el.querySelectorAll<HTMLElement>("[data-fade]");

              const tl = gsap.timeline({
                scrollTrigger: sticky
                  ? // Panggung lengket: teks naik selagi panggung masuk, lalu
                    // berhenti tepat saat panggung mengunci di atas layar.
                    { trigger, start: "top 62%", end: "top top", scrub: 0.55 }
                  : // Bagian yang mengalir: rentangnya harus selesai sebelum
                    // dasar halaman. Footer hanya bisa naik sampai seperempat
                    // layar, jadi pemicu yang berakhir di 34% tidak pernah
                    // tercapai dan judulnya tertinggal separuh di balik topeng.
                    { trigger, start: "top 96%", end: "top 52%", scrub: 0.55 },
              });

              if (lines.length) {
                // `y: 0` wajib. Keadaan awal di CSS memakai translateY(118%),
                // dan GSAP membacanya sebagai piksel. Tanpa `y: 0`, sisa piksel
                // itu tertinggal setelah yPercent mencapai nol.
                tl.fromTo(
                  lines,
                  { yPercent: 118, y: 0 },
                  { yPercent: 0, y: 0, duration: 1, stagger: 0.14, ease: "power3.out" },
                  0,
                );
              }
              if (fades.length) {
                tl.fromTo(
                  fades,
                  { y: 30, autoAlpha: 0 },
                  { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1, ease: "power2.out" },
                  0.16,
                );
              }
            });

            // ---------- 3. Garis yang ditarik ----------
            gsap.utils.toArray<HTMLElement>("[data-draw]").forEach((el) => {
              gsap.fromTo(
                el,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  ease: "none",
                  scrollTrigger: { trigger: el, start: "top 92%", end: "top 42%", scrub: 0.5 },
                },
              );
            });

            // ---------- 4. Kedalaman ----------
            gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
              const n = Number.parseFloat(el.dataset.parallax || "0");
              if (!n) return;
              gsap.fromTo(
                el,
                { y: n },
                {
                  y: -n,
                  ease: "none",
                  scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 },
                },
              );
            });

            // ---------- 5. Garis pemisah dan bingkai ----------
            gsap.utils.toArray<HTMLElement>("[data-rule]").forEach((el) => {
              gsap.fromTo(
                el,
                { "--rule": 0 },
                {
                  "--rule": 1,
                  ease: "none",
                  scrollTrigger: { trigger: el, start: "top 94%", end: "top 58%", scrub: 0.6 },
                },
              );
            });

            gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
              const inner = el.querySelector<HTMLElement>("iframe, img");
              const st = { trigger: el, start: "top 90%", end: "top 38%", scrub: 0.6 };
              gsap.fromTo(
                el,
                { clipPath: "inset(14% 10% 14% 10%)" },
                { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: st },
              );
              if (inner) {
                gsap.fromTo(inner, { scale: 1.16 }, { scale: 1, ease: "none", scrollTrigger: st });
              }
            });

            // ---------- 6. Panggung mengecil di ujung rentangnya ----------
            if (wide) {
              gsap.utils.toArray<HTMLElement>("[data-scene]").forEach((scene) => {
                if (scene.dataset.scene === "hero") return;
                const stage = scene.querySelector<HTMLElement>(".scene-stage");
                if (!stage || getComputedStyle(stage).position !== "sticky") return;

                // Panggung berhenti lengket saat dasar bab menyentuh dasar layar.
                // Di situlah ia mengecil dan memudar, memperlihatkan atmosfer
                // bab berikutnya dari baliknya.
                gsap.fromTo(
                  stage,
                  { scale: 1 },
                  {
                    scale: 0.915,
                    ease: "none",
                    scrollTrigger: { trigger: scene, start: "bottom bottom", end: "bottom top", scrub: 0.6 },
                  },
                );
                gsap.fromTo(
                  stage,
                  { autoAlpha: 1 },
                  {
                    autoAlpha: 0.18,
                    ease: "none",
                    scrollTrigger: { trigger: scene, start: "bottom 46%", end: "bottom top", scrub: 0.6 },
                  },
                );
              });
            }

            // ---------- 7. Tombol magnetik ----------
            if (fine) {
              gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach((el) => {
                const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
                const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
                const move = (event: PointerEvent) => {
                  const r = el.getBoundingClientRect();
                  x((event.clientX - (r.left + r.width / 2)) * 0.22);
                  y((event.clientY - (r.top + r.height / 2)) * 0.3);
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

            return () => disposers.forEach((dispose) => dispose());
          },
        );

        // Gambar dan font mengubah tinggi halaman; posisi pemicu harus dihitung
        // ulang setelah keduanya selesai. Perubahan ukuran jendela ditunda
        // sebentar supaya tidak menghitung ulang di setiap piksel.
        let timer = 0;
        const refresh = () => ScrollTrigger.refresh();
        const onResize = () => {
          window.clearTimeout(timer);
          timer = window.setTimeout(refresh, 220);
        };
        window.addEventListener("resize", onResize);
        window.addEventListener("orientationchange", onResize);
        void document.fonts?.ready.then(refresh);
        window.setTimeout(refresh, 400);

        revert = () => {
          window.clearTimeout(timer);
          window.removeEventListener("resize", onResize);
          window.removeEventListener("orientationchange", onResize);
          mm.revert();
        };
      } catch {
        // Gerak gagal dimuat: kembalikan halaman ke bentuk diam yang terbaca.
        document.documentElement.classList.add("no-motion");
      }
    })();

    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  return null;
}