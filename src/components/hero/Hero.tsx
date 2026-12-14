"use client";

import { Fragment, useEffect, useRef } from "react";
import { clinic } from "@/config/site";
import { asset } from "@/lib/asset";

/** Posisi pintu masuk pada foto fasad (pecahan dari lebar dan tinggi foto). */
const DOOR = { left: 0.466, right: 0.537, top: 0.487, bottom: 0.78 };
const ORIGIN = `${((DOOR.left + DOOR.right) / 2) * 100}% ${((DOOR.top + DOOR.bottom) / 2) * 100}%`;

/** Pecah teks per huruf agar bisa naik satu per satu dari balik topeng garis. */
function Chars({ text }: { text: string }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, wi) => (
        <Fragment key={wi}>
          <span className="hero-word">
            {Array.from(word).map((c, ci) => (
              <span key={ci} className="hero-char">
                {c}
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

/**
 * Hero parallax berlapis: "masuk ke klinik".
 *
 * Susunan dari belakang ke depan: langit (matahari, awan jauh dan dekat),
 * bukit, judul, gedung, halaman depan, dua bingkai ruang, teks pembuka,
 * lalu interior yang muncul dari pintu.
 *
 * Tiga lapis gerak, masing-masing di simpul DOM sendiri agar tidak berebut:
 *  1. Intro saat dimuat: huruf judul naik, garis lime ditarik, gedung
 *     mengendap dan dilewati kilau cahaya satu kali.
 *  2. Satu timeline ScrollTrigger (scrub) yang menggerakkan semua lapisan.
 *  3. Gerak halus mengikuti kursor (hanya mouse) pada pembungkus dalam.
 *
 * Panggung memakai CSS sticky, bukan pin, sehingga tidak ada pergeseran
 * layout. Dengan reduced motion, hero tampil sebagai komposisi diam.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let cancelled = false;
    let revert = () => {};
    let introPlayed = false;

    void (async () => {
      try {
        const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);

        const mm = gsap.matchMedia(el);
        mm.add(
          {
            motion: "(prefers-reduced-motion: no-preference)",
            wide: "(min-width: 768px)",
            full: "(min-width: 900px) and (min-height: 620px)",
            fine: "(hover: hover) and (pointer: fine)",
          },
          (context) => {
            const { motion, wide, full, fine } = context.conditions as Record<string, boolean>;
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

            // ---------- 1. Intro: sekali saat dimuat ----------
            if (!introPlayed) {
              introPlayed = true;
              const glint = q(".hero-glint");
              const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
              intro
                .fromTo(q(".hero-sky"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.6, ease: "power2.out" }, 0)
                .fromTo(q(".hero-hills-inner"), { yPercent: 14, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 1.8 }, 0.1)
                .fromTo(
                  q(".hero-plate-inner"),
                  { scale: 1.14, y: 36, autoAlpha: 0 },
                  { scale: 1, y: 0, autoAlpha: 1, duration: 2 },
                  0.15,
                )
                .fromTo(
                  el.querySelectorAll(".hero-char"),
                  { yPercent: 118 },
                  { yPercent: 0, duration: 1.25, stagger: { each: 0.035, from: "start" } },
                  0.4,
                )
                .fromTo(q(".hero-rule"), { scaleX: 0 }, { scaleX: 1, duration: 1.5, ease: "expo.inOut" }, 0.85)
                .fromTo(q(".hero-deck-row"), { y: 32, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1 }, 1.1)
                .fromTo(q(".hero-cue-inner"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 1, ease: "power1.out" }, 1.7)
                .set(glint, { display: "block" }, 1.2)
                .fromTo(
                  q(".hero-glint-bar"),
                  { xPercent: -160, skewX: -18 },
                  { xPercent: 520, skewX: -18, duration: 1.6, ease: "power2.inOut" },
                  1.2,
                )
                .set(glint, { display: "none" }, 2.9);
            }

            // ---------- 2. Scroll: satu timeline untuk semua lapisan ----------
            const tl = gsap.timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: el,
                start: "top top",
                // Mode full: hero berpin sampai habis, lalu panggung Tentang menyala di atasnya
                // dengan bingkai yang sama. Mode lite: sisa satu layar dipakai Tentang naik menutup hero.
                end: () => `+=${el.offsetHeight - (full ? 1 : 2) * stage.clientHeight}`,
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            });

            // Babak 1: lapisan berpisah, kamera mendekati pintu.
            tl.to(q(".hero-deck"), { yPercent: -40, autoAlpha: 0, duration: 0.16 }, 0)
              .to(q(".hero-title"), { y: () => door().H * 0.2, scale: 0.92, duration: 0.5 }, 0)
              .to(q(".hero-title"), { autoAlpha: 0, duration: 0.2 }, 0.22)
              // Dua baris judul berpisah ke arah berlawanan: kedalaman pada teks.
              .to(q(".hero-line-a"), { xPercent: -7, duration: 0.5 }, 0)
              .to(q(".hero-line-b"), { xPercent: 7, duration: 0.5 }, 0)
              .to(plate, { scale: zoom, y: travel, duration: 0.55, ease: "power1.in" }, 0.05)
              .to(q(".hero-ground"), { scale: 1.1, duration: 0.55 }, 0.05)
              .fromTo(q(".hero-dusk"), { autoAlpha: 0 }, { autoAlpha: 0.6, duration: 0.4 }, 0.2)
              .fromTo(q(".hero-frame-l"), { y: 0 }, { y: () => -door().H * 1.75, rotation: -3, duration: 0.56 }, 0)
              .fromTo(q(".hero-frame-r"), { y: 0 }, { y: () => -door().H * 2.15, rotation: 3, duration: 0.56 }, 0.02);

            // Lapisan latar: bergerak lebih lambat dari gedung, itulah kedalamannya.
            tl.to(q(".hero-hills"), { yPercent: 9, scale: 1.08, duration: 0.55 }, 0)
              .to(q(".hero-clouds-far"), { xPercent: -8, duration: 1 }, 0)
              .to(q(".hero-sun"), { yPercent: 28, scale: 1.25, autoAlpha: 0, duration: 0.55 }, 0.05)
              .to(q(".hero-door"), { autoAlpha: 0, duration: 0.1 }, 0.1)
              .to(q(".hero-cue"), { autoAlpha: 0, duration: 0.05 }, 0);
            if (wide) tl.to(q(".hero-clouds-near"), { xPercent: 14, yPercent: -5, duration: 1 }, 0);

            // Lapisan terdepan: kusen membesar melewati kamera, memberi rasa melangkah maju.
            el.querySelectorAll(".hero-threshold i").forEach((frame, i) => {
              const at = 0.06 + i * 0.14;
              tl.fromTo(frame, { scale: 0.45 }, { scale: 2.6, duration: 0.42, ease: "power2.in" }, at)
                .fromTo(frame, { autoAlpha: 0 }, { autoAlpha: 0.75, duration: 0.14, immediateRender: false }, at)
                .to(frame, { autoAlpha: 0, duration: 0.12 }, at + 0.3);
            });

            // Babak 2: pintu terbuka menjadi ruang resepsionis.
            tl.fromTo(q(".hero-portal"), vars(closed), { ...vars(ajar), duration: 0.55, ease: "power1.in" }, 0.05)
              .fromTo(q(".hero-portal"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.14 }, 0.3)
              .fromTo(
                q(".hero-portal"),
                vars(ajar),
                { ...open, duration: 0.22, ease: "power2.inOut", immediateRender: false },
                0.6,
              )
              .fromTo(q(".hero-portal img"), { scale: 1.3 }, { scale: 1, duration: 0.7 }, 0.3)
              .to(plate, { scale: zoom * 1.5, duration: 0.22 }, 0.6)
              .fromTo(q(".hero-inside"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.74)
              .fromTo(
                el.querySelectorAll(".hero-inside-line > span"),
                { yPercent: 110 },
                { yPercent: 0, duration: 0.14, stagger: 0.05, ease: "power2.out" },
                0.76,
              )
              .fromTo(q(".hero-inside-note"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, 0.9)
              .to({}, { duration: 0.1 }, 0.9);

            // ---------- 3. Kursor: lapisan dalam bergeser sesuai kedalamannya ----------
            if (!fine) return;
            const layers = [
              { node: q(".hero-title-inner"), x: 10, y: 5 },
              { node: q(".hero-plate-inner"), x: -7, y: -3 },
              { node: q(".hero-frames"), x: -24, y: -8 },
              { node: q(".hero-hills-inner"), x: -14, y: -5 },
              { node: q(".hero-clouds-far-inner"), x: 12, y: 4 },
              { node: q(".hero-clouds-near-inner"), x: 26, y: 8 },
              { node: q(".hero-sun-inner"), x: -20, y: -10 },
            ].map(({ node, x, y }) => ({
              x,
              y,
              setX: gsap.quickTo(node, "x", { duration: 1.2, ease: "power3" }),
              setY: gsap.quickTo(node, "y", { duration: 1.2, ease: "power3" }),
            }));
            const move = (e: PointerEvent) => {
              const nx = e.clientX / window.innerWidth - 0.5;
              const ny = e.clientY / window.innerHeight - 0.5;
              layers.forEach((l) => {
                l.setX(nx * l.x);
                l.setY(ny * l.y);
              });
            };
            stage.addEventListener("pointermove", move);
            return () => stage.removeEventListener("pointermove", move);
          },
        );
        // Mode gerak dikurangi atau gagal memuat: jangan biarkan konten tersembunyi.
        el.dataset.intro = "done";

        // Ukuran pintu berubah setelah foto dan font selesai dimuat.
        const img = el.querySelector<HTMLImageElement>(".hero-plate img");
        if (img && !img.complete) img.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
        void document.fonts?.ready.then(() => !cancelled && ScrollTrigger.refresh());
        revert = () => mm.revert();
      } catch {
        el.dataset.intro = "done";
      }
    })();

    return () => {
      cancelled = true;
      revert();
    };
  }, []);

  const facade = asset("/images/clinic/facade-cut.webp");
  const [tagA, tagB] = clinic.tagline.split(", ");

  return (
    <section ref={root} id="beranda" className="hero" aria-labelledby="hero-title" data-intro="pending">
      <div className="hero-stage">
        {/* Langit: matahari, awan jauh, awan dekat. */}
        <div className="hero-sky" aria-hidden="true">
          <div className="hero-sun">
            <div className="hero-sun-inner" />
          </div>
          <div className="hero-clouds hero-clouds-far">
            <div className="hero-clouds-far-inner" />
          </div>
          <div className="hero-clouds hero-clouds-near">
            <div className="hero-clouds-near-inner" />
          </div>
        </div>

        <div className="hero-hills" aria-hidden="true">
          <div className="hero-hills-inner">
            <svg viewBox="0 0 1600 400" preserveAspectRatio="none" focusable="false">
              <path
                className="hill-far"
                d="M0 150 C 160 80, 340 110, 520 140 S 860 40, 1080 110 S 1420 70, 1600 130 L1600 400 L0 400 Z"
              />
              <path
                className="hill-near"
                d="M0 240 C 220 170, 420 220, 640 195 S 1020 140, 1250 205 S 1500 180, 1600 215 L1600 400 L0 400 Z"
              />
            </svg>
          </div>
        </div>

        <div className="hero-title">
          <div className="hero-title-inner">
            <h1 id="hero-title" lang="en" aria-label={clinic.motto}>
              <span className="hero-line hero-line-a" aria-hidden="true">
                <Chars text="Be Healthy" />
              </span>
              <span className="hero-line hero-line-b" aria-hidden="true">
                <Chars text="With Us" />
              </span>
            </h1>
            <span className="hero-rule" aria-hidden="true" />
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
            {/* Cahaya di pintu: undangan untuk masuk, memudar begitu pengguna menggulir. */}
            <div
              className="hero-door"
              aria-hidden="true"
              style={{
                left: `${DOOR.left * 100}%`,
                top: `${DOOR.top * 100}%`,
                width: `${(DOOR.right - DOOR.left) * 100}%`,
                height: `${(DOOR.bottom - DOOR.top) * 100}%`,
              }}
            >
              <span />
            </div>
            {/* Kilau melintas satu kali, dipotong mengikuti siluet foto. */}
            <div
              className="hero-glint"
              aria-hidden="true"
              style={{ WebkitMaskImage: `url(${facade})`, maskImage: `url(${facade})` }}
            >
              <span className="hero-glint-bar" />
            </div>
          </div>
        </div>

        {/* Ambang: dua kusen tipis yang melintasi kamera saat mendekati pintu. */}
        <div className="hero-threshold" aria-hidden="true">
          <i />
          <i />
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
            <div className="hero-cue" aria-hidden="true">
              <div className="hero-cue-inner">
                <span>Gulir untuk masuk</span>
                <i className="hero-cue-line" />
              </div>
            </div>
            <div className="hero-actions">
              <a
                className="btn btn-solid"
                data-magnetic
                href={clinic.links.linktree}
                target="_blank"
                rel="noopener noreferrer"
              >
                Hubungi klinik
              </a>
              <a
                className="btn btn-line"
                data-magnetic
                href={clinic.links.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                Petunjuk arah
              </a>
            </div>
          </div>
        </div>

        <div className="hero-portal" aria-hidden="true">
          <img src={asset("/images/interior/resepsionis.webp")} alt="" width={1600} height={1067} />
          <div className="hero-inside">
            <div className="wrap">
              <p className="hero-inside-title">
                <span className="hero-inside-line">
                  <span>{tagA},</span>
                </span>
                <span className="hero-inside-line">
                  <span>{tagB}</span>
                </span>
              </p>
              <p className="hero-inside-note">Gambar interior adalah ilustrasi.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
