"use client";

import { useEffect, useRef } from "react";
import { clinic } from "@/config/site";
import { asset } from "@/lib/asset";

/** Posisi pintu masuk pada foto fasad (pecahan dari lebar dan tinggi foto). */
const DOOR = { left: 0.466, right: 0.537, top: 0.487, bottom: 0.78 };
const ORIGIN = `${((DOOR.left + DOOR.right) / 2) * 100}% ${((DOOR.top + DOOR.bottom) / 2) * 100}%`;

/**
 * Hero parallax berlapis: "masuk ke klinik".
 *
 * Susunan dari belakang ke depan: langit, motto, gedung, halaman depan,
 * dua bingkai ruang, teks pembuka, lalu interior yang muncul dari pintu.
 * Satu timeline ScrollTrigger (scrub) menggerakkan semuanya. Panggung
 * memakai CSS sticky, bukan pin, sehingga tidak ada pergeseran layout.
 * Dengan reduced motion, hero tampil sebagai komposisi diam.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let revert = () => {};

    void (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const mm = gsap.matchMedia(el);
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          wide: "(min-width: 768px)",
          fine: "(hover: hover) and (pointer: fine)",
        },
        (context) => {
          const { motion, wide, fine } = context.conditions as Record<string, boolean>;
          if (!motion) return;

          const q = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
          const stage = q(".hero-stage");
          const plate = q(".hero-plate");

          // Geometri pintu dibaca dari ukuran layout, bebas dari transform.
          const door = () => {
            const W = stage.clientWidth;
            const H = stage.clientHeight;
            const w = plate.offsetWidth;
            const h = plate.offsetHeight;
            const x = plate.offsetLeft;
            const y = plate.offsetTop;
            const cx = x + (w * (DOOR.left + DOOR.right)) / 2;
            const cy = y + (h * (DOOR.top + DOOR.bottom)) / 2;
            const dw = w * (DOOR.right - DOOR.left);
            const dh = h * (DOOR.bottom - DOOR.top);
            return { W, H, cx, cy, dw, dh };
          };
          const zoom = wide ? 2.4 : 3.4;
          const travel = () => door().H * 0.55 - door().cy;
          // Celah portal dianimasikan lewat variabel CSS (atas, kanan, bawah, kiri).
          const clip = (scale: number, shift: number) => {
            const { W, H, cx, cy, dw, dh } = door();
            const top = cy + shift - (dh * scale) / 2;
            const left = cx - (dw * scale) / 2;
            return {
              "--t": () => `${top}px`,
              "--r": () => `${W - left - dw * scale}px`,
              "--b": () => `${H - top - dh * scale}px`,
              "--l": () => `${left}px`,
            };
          };
          const vars = (get: () => Record<string, () => string>) =>
            Object.fromEntries(["--t", "--r", "--b", "--l"].map((k) => [k, () => get()[k]()]));
          const closed = () => clip(1, 0);
          const ajar = () => clip(zoom, travel());
          const open = { "--t": "0px", "--r": "0px", "--b": "0px", "--l": "0px" };

          const tl = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              // Sisa satu layar dipakai section berikutnya untuk naik menutup hero.
              end: () => `+=${el.offsetHeight - 2 * stage.clientHeight}`,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });

          // Babak 1: lapisan berpisah, kamera mendekati pintu.
          tl.to(q(".hero-deck"), { yPercent: -40, autoAlpha: 0, duration: 0.16 }, 0)
            .to(q(".hero-title"), { y: () => door().H * 0.2, scale: 0.92, duration: 0.5 }, 0)
            .to(q(".hero-title"), { autoAlpha: 0, duration: 0.2 }, 0.22)
            .to(plate, { scale: zoom, y: travel, duration: 0.55, ease: "power1.in" }, 0.05)
            .to(q(".hero-ground"), { scale: 1.1, duration: 0.55 }, 0.05)
            .fromTo(q(".hero-dusk"), { autoAlpha: 0 }, { autoAlpha: 0.6, duration: 0.4 }, 0.2)
            .fromTo(q(".hero-frame-l"), { y: 0 }, { y: () => -door().H * 1.75, rotation: -3, duration: 0.56 }, 0)
            .fromTo(q(".hero-frame-r"), { y: 0 }, { y: () => -door().H * 2.15, rotation: 3, duration: 0.56 }, 0.02);

          // Babak 2: pintu terbuka menjadi ruang resepsionis.
          tl.fromTo(
            q(".hero-portal"),
            vars(closed),
            { ...vars(ajar), duration: 0.55, ease: "power1.in" },
            0.05,
          )
            .fromTo(q(".hero-portal"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.14 }, 0.3)
            .fromTo(q(".hero-portal"), vars(ajar), { ...open, duration: 0.22, ease: "power2.inOut", immediateRender: false }, 0.6)
            .fromTo(q(".hero-portal img"), { scale: 1.3 }, { scale: 1, duration: 0.7 }, 0.3)
            .to(plate, { scale: zoom * 1.5, duration: 0.22 }, 0.6)
            .fromTo(q(".hero-inside"), { y: 48, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.14 }, 0.76)
            .to({}, { duration: 0.1 }, 0.9);

          // Gerak halus mengikuti kursor, hanya untuk mouse.
          if (!fine) return;
          const layers = [
            { node: q(".hero-title-inner"), depth: 8 },
            { node: q(".hero-plate-inner"), depth: -6 },
            { node: q(".hero-frames"), depth: -22 },
          ].map(({ node, depth }) => ({ depth, x: gsap.quickTo(node, "x", { duration: 1.1, ease: "power3" }) }));
          const move = (e: PointerEvent) => {
            const n = e.clientX / window.innerWidth - 0.5;
            layers.forEach((l) => l.x(n * l.depth));
          };
          stage.addEventListener("pointermove", move);
          return () => stage.removeEventListener("pointermove", move);
        },
      );

      // Ukuran pintu berubah setelah foto selesai dimuat.
      const img = el.querySelector<HTMLImageElement>(".hero-plate img");
      if (img && !img.complete) img.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
      revert = () => mm.revert();
    })();

    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  const facade = asset("/images/clinic/facade-cut.webp");

  return (
    <section ref={root} id="beranda" className="hero" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-title">
          <div className="hero-title-inner">
            <h1 id="hero-title" lang="en">
              Be Healthy <span>With Us</span>
            </h1>
          </div>
        </div>

        <div className="hero-plate" style={{ transformOrigin: ORIGIN }}>
          <div className="hero-plate-inner">
            <img
              src={facade}
              alt="Fasad Klinik CMC Medical Centre dengan dinding hijau lime, pilar navy, dan pintu masuk di tengah"
              width={1612}
              height={538}
              fetchPriority="high"
            />
            <img className="hero-ground" src={facade} alt="" aria-hidden="true" width={1612} height={538} />
          </div>
        </div>

        <div className="hero-frames" aria-hidden="true">
          <figure className="hero-frame hero-frame-l">
            <img src={asset("/images/interior/igd.webp")} alt="" width={1600} height={1067} />
          </figure>
          <figure className="hero-frame hero-frame-r">
            <img src={asset("/images/interior/rawat-inap.webp")} alt="" width={1600} height={1067} />
          </figure>
        </div>

        <div className="hero-dusk" aria-hidden="true" />

        <div className="hero-deck">
          <div className="wrap hero-deck-row">
            <p>
              Klinik di Desa Jalatrang, Cipaku, Ciamis. <strong>IGD buka 24 jam.</strong>
            </p>
            <div className="hero-actions">
              <a className="btn btn-solid" href={clinic.links.linktree} target="_blank" rel="noopener noreferrer">
                Hubungi klinik
              </a>
              <a className="btn btn-line" href={clinic.links.maps} target="_blank" rel="noopener noreferrer">
                Petunjuk arah
              </a>
            </div>
          </div>
        </div>

        <div className="hero-portal" aria-hidden="true">
          <img src={asset("/images/interior/resepsionis.webp")} alt="" width={1600} height={1067} />
          <div className="hero-inside">
            <div className="wrap">
              <p className="hero-inside-title">{clinic.tagline}</p>
              <p className="hero-inside-note">Gambar interior adalah ilustrasi.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
