"use client";

import { useEffect } from "react";

/**
 * Lenis yang berjalan di ticker GSAP agar sinkron dengan ScrollTrigger.
 * Tidak aktif bila pengguna memilih reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let cleanup = () => {};

    void (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({ duration: 1.05 });
      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      // Tautan #... digulir halus, fokus keyboard ikut pindah.
      const onClick = (event: MouseEvent) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return;
        const anchor = (event.target as HTMLElement).closest?.('a[href^="#"]');
        const hash = anchor?.getAttribute("href");
        const target = hash && hash !== "#" ? document.querySelector<HTMLElement>(hash) : null;
        if (!hash || !target) return;
        event.preventDefault();
        history.pushState(null, "", hash);
        // Bab berpin (Tentang, BPJS) berhenti di titik saat isinya sudah tersusun, bukan di
        // awal adegan. Kontak ada di dasar halaman. Lainnya berhenti di bawah navbar.
        const full = document.documentElement.dataset.scene === "full";
        const vh = full ? Number(target.dataset.anchorVh ?? 0) : 0;
        const toEnd = full && hash === "#kontak";
        lenis.scrollTo(toEnd ? lenis.limit : target, {
          offset: toEnd ? 0 : vh ? window.innerHeight * vh : hash === "#tentang" ? 0 : -68,
          force: true,
          onComplete: () => {
            target.tabIndex = -1;
            target.focus({ preventScroll: true });
          },
        });
      };
      document.addEventListener("click", onClick);

      cleanup = () => {
        document.removeEventListener("click", onClick);
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return null;
}
