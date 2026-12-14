import type { gsap as Gsap } from "gsap";
import type { ScrollTrigger as ST } from "gsap/ScrollTrigger";

/**
 * Fondasi bersama seluruh perjalanan scroll.
 *
 * Semua bab (about, rooms, care, visit, footer) memakai bahasa gerak yang sama:
 *  - satu nilai SCRUB dan satu set easing,
 *  - kedalaman lewat atribut data-depth (positif = jauh/lambat, negatif = dekat/cepat),
 *  - `recede`: bab sebelumnya mundur (mengecil, menggelap) saat bab berikutnya menutupinya,
 *  - mode: "full" (desktop, gerak penuh), "lite" (ponsel, ringan), "off" (reduced motion).
 */
export const SCRUB = 0.55;
export const EASE = { out: "expo.out", inOut: "power2.inOut", soft: "power3.out" } as const;

export const QUERY = {
  reduce: "(prefers-reduced-motion: reduce)",
  full: "(prefers-reduced-motion: no-preference) and (min-width: 900px) and (min-height: 620px)",
  lite: "(prefers-reduced-motion: no-preference) and (max-width: 899px), (prefers-reduced-motion: no-preference) and (max-height: 619px)",
  fine: "(hover: hover) and (pointer: fine)",
} as const;

export type Mode = "full" | "lite" | "off";

export function currentMode(): Mode {
  if (window.matchMedia(QUERY.reduce).matches) return "off";
  return window.matchMedia("(min-width: 900px) and (min-height: 620px)").matches ? "full" : "lite";
}

export type Ctx = {
  gsap: typeof Gsap;
  ST: typeof ST;
  full: boolean;
  fine: boolean;
  q: <T extends HTMLElement = HTMLElement>(selector: string, root?: ParentNode) => T | null;
  qa: <T extends HTMLElement = HTMLElement>(selector: string, root?: ParentNode) => T[];
  /** Daftarkan pembersihan (listener, DOM yang diubah) yang dijalankan saat konteks dibatalkan. */
  dispose: (fn: () => void) => void;
};

/** Pecah teks menjadi kata-kata bertopeng agar bisa naik satu per satu. Kembalikan fungsi pemulih. */
export function splitWords(c: Ctx, el: HTMLElement) {
  const original = el.innerHTML;
  const words = (el.textContent ?? "").split(/\s+/).filter(Boolean);
  el.textContent = "";
  const inner: HTMLElement[] = [];
  words.forEach((word, i) => {
    const mask = document.createElement("span");
    mask.className = "w";
    const span = document.createElement("span");
    span.className = "wi";
    span.textContent = word;
    mask.appendChild(span);
    el.appendChild(mask);
    if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    inner.push(span);
  });
  c.dispose(() => {
    el.innerHTML = original;
  });
  return inner;
}

/**
 * Kedalaman bersama. Setiap [data-depth] di dalam scene bergerak sepanjang scene
 * melintasi layar: nilai d berarti simpangan +-d x setengah tinggi layar.
 * Pada mode lite hanya elemen ber-[data-depth-lite] yang ikut.
 */
export function depth(c: Ctx, scene: HTMLElement) {
  c.qa<HTMLElement>("[data-depth]", scene).forEach((el) => {
    if (!c.full && el.dataset.depthLite === undefined) return;
    const d = parseFloat(el.dataset.depth ?? "0");
    if (!d) return;
    const amp = () => d * window.innerHeight * 0.5;
    c.gsap.fromTo(
      el,
      { y: () => -amp() },
      {
        y: () => amp(),
        ease: "none",
        scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: SCRUB, invalidateOnRefresh: true },
      },
    );
  });
}

/**
 * Bab sebelumnya mundur ke belakang selagi `next` naik menutupinya:
 * isi mengecil sedikit dan bayangan menggelapkan, sehingga terasa bertumpuk, bukan berderet.
 */
export function recede(c: Ctx, targets: Array<HTMLElement | null>, next: HTMLElement, shade: HTMLElement | null, strength = 0.06) {
  const scrollTrigger = { trigger: next, start: "top bottom", end: "top top", scrub: true, invalidateOnRefresh: true };
  const list = targets.filter((t): t is HTMLElement => t !== null);
  if (list.length) c.gsap.fromTo(list, { scale: 1, yPercent: 0 }, { scale: 1 - strength, yPercent: -2, ease: "none", transformOrigin: "50% 40%", scrollTrigger });
  if (shade) c.gsap.fromTo(shade, { autoAlpha: 0 }, { autoAlpha: 0.62, ease: "none", scrollTrigger });
}

/** Garis lime di tepi atas bab ditarik dari kiri saat bab memasuki layar. */
export function drawSeam(c: Ctx, section: HTMLElement) {
  const seam = c.q<HTMLElement>(".seam", section);
  if (!seam) return;
  c.gsap.fromTo(
    seam,
    { scaleX: 0 },
    { scaleX: 1, ease: "none", scrollTrigger: { trigger: section, start: "top 100%", end: "top 55%", scrub: true } },
  );
}

/** Posisi (px) sebuah elemen relatif terhadap `stage`, bebas dari transform. */
export function offsetIn(el: HTMLElement, stage: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== stage) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

type Vars = Record<string, unknown>;

/**
 * Menambahkan tween "dari -> ke" ke timeline scrub dengan keadaan awal yang PASTI terpasang.
 * `fromTo` bersusun dengan stagger hanya me-render keadaan awal elemen pertama sebelum
 * playhead tiba, sehingga elemen lain tampak sebelum waktunya. Di sini keadaan awal
 * ditetapkan eksplisit lewat `set`, lalu tween berjalan tanpa render-segera.
 */
export function enter(c: Ctx, tl: gsap.core.Timeline, targets: gsap.TweenTarget, from: Vars, to: Vars, at: number | string) {
  c.gsap.set(targets, from);
  return tl.fromTo(targets, { ...from, immediateRender: false }, to, at);
}
