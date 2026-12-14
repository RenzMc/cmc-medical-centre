"use client";

import { useEffect } from "react";

/**
 * Sistem gerak seluruh halaman: satu perjalanan dari fasad sampai kontak.
 *
 * Hero memiliki timeline sendiri (hero/Hero.tsx). Selebihnya dirangkai di sini lewat
 * satu `gsap.matchMedia` sehingga semua bab hidup dan mati bersama:
 *
 *   full  desktop: panggung berpin (CSS sticky), parallax berlapis, transisi sinematik
 *   lite  ponsel dan layar pendek: tanpa pin, gerak ringan
 *   off   prefers-reduced-motion: komposisi diam, semua konten langsung terlihat
 *
 * Atribut `data-scene` pada <html> (diset skrip kecil di <head> sebelum cat pertama)
 * dipakai CSS untuk memilih tata letak, sehingga tidak ada lompatan layout saat JS tiba.
 * Bila GSAP gagal dimuat, atribut dikembalikan ke "off" dan halaman tampil statis.
 */
export function Journey() {
  useEffect(() => {
    let cancelled = false;
    let teardown = () => {};

    void (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }, core, { about, aboutLite }, { rooms }, { care }, { visit }, { footer }, { rail }, { reveals }] =
          await Promise.all([
            import("gsap"),
            import("gsap/ScrollTrigger"),
            import("@/lib/journey/core"),
            import("@/lib/journey/about"),
            import("@/lib/journey/rooms"),
            import("@/lib/journey/care"),
            import("@/lib/journey/visit"),
            import("@/lib/journey/footer"),
            import("@/lib/journey/rail"),
            import("@/lib/journey/reveals"),
          ]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const root = document.documentElement;
        const sync = () => {
          root.dataset.scene = core.currentMode();
        };
        sync();
        const watchers = [core.QUERY.reduce, "(min-width: 900px) and (min-height: 620px)"].map((q) => window.matchMedia(q));
        const onChange = () => {
          sync();
          requestAnimationFrame(() => ScrollTrigger.refresh());
        };
        watchers.forEach((m) => m.addEventListener("change", onChange));

        const mm = gsap.matchMedia();
        mm.add({ full: core.QUERY.full, lite: core.QUERY.lite, fine: core.QUERY.fine }, (context) => {
          const { full, lite, fine } = context.conditions as Record<string, boolean>;
          if (!full && !lite) return;

          const disposers: Array<() => void> = [];
          const c: import("@/lib/journey/core").Ctx = {
            gsap,
            ST: ScrollTrigger,
            full,
            fine,
            q: <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s),
            qa: <T extends HTMLElement = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s)),
            dispose: (fn) => void disposers.push(fn),
          };

          reveals(c);
          if (full) about(c);
          else aboutLite(c);
          rooms(c);
          care(c);
          visit(c);
          footer(c);
          if (full) rail(c);

          return () => disposers.reverse().forEach((d) => d());
        });

        // Font dan gambar mengubah tinggi halaman: hitung ulang posisi pemicu.
        const refresh = () => !cancelled && ScrollTrigger.refresh();
        void document.fonts?.ready.then(refresh);
        window.addEventListener("load", refresh, { once: true });

        teardown = () => {
          watchers.forEach((m) => m.removeEventListener("change", onChange));
          window.removeEventListener("load", refresh);
          mm.revert();
        };
      } catch {
        document.documentElement.dataset.scene = "off";
      }
    })();

    return () => {
      cancelled = true;
      teardown();
    };
  }, []);

  return null;
}
