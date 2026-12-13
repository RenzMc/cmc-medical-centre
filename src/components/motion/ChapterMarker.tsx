"use client";

import { useEffect, useState } from "react";

/**
 * Penanda bab di sudut kiri bawah.
 *
 * Halaman ini panjang dan sinematik; tanpa penanda, pengunjung kehilangan
 * kesadaran posisi. Label mengikuti bagian yang sedang melintasi tengah layar.
 * Pada bab yang memakai panggung lengket, penanda tampil; pada bagian yang
 * mengalir biasa ia memudar supaya tidak menimpa teks isi.
 *
 * `mix-blend-mode: difference` membuatnya terbaca di atas latar terang maupun
 * gelap tanpa perlu tahu warna bab.
 */
export function ChapterMarker() {
  const [label, setLabel] = useState("");
  const [staged, setStaged] = useState(false);

  useEffect(() => {
    const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    if (!scenes.length) return;

    const isStaged = (scene: HTMLElement) => {
      const stage = scene.querySelector<HTMLElement>(".scene-stage");
      if (!stage) return false;
      return getComputedStyle(stage).position === "sticky";
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          const next = el.dataset.chapter;
          if (next) setLabel(next);
          setStaged(isStaged(el));
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );

    scenes.forEach((scene) => io.observe(scene));
    return () => io.disconnect();
  }, []);

  return (
    <p className="chapter" data-staged={staged ? "on" : "off"} aria-hidden="true">
      <span className="chapter-dot" />
      <span className="chapter-label" key={label}>
        {label}
      </span>
    </p>
  );
}
