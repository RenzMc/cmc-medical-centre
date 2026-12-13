/**
 * Satu pintu masuk untuk GSAP.
 *
 * Bila setiap komponen mengimpor gsap sendiri, plugin ScrollTrigger bisa
 * terdaftar berkali-kali dan tiap modul menunggu impor dinamisnya sendiri.
 * Promise di bawah dipakai bersama, jadi bundel hanya memuat GSAP sekali dan
 * pendaftaran plugin terjadi tepat satu kali.
 */

type Gsap = (typeof import("gsap"))["gsap"];
type ScrollTriggerPlugin = (typeof import("gsap/ScrollTrigger"))["ScrollTrigger"];

export type Motion = { gsap: Gsap; ScrollTrigger: ScrollTriggerPlugin };

let pending: Promise<Motion> | null = null;

export function loadMotion(): Promise<Motion> {
  if (!pending) {
    pending = Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([core, plugin]) => {
      core.gsap.registerPlugin(plugin.ScrollTrigger);
      return { gsap: core.gsap, ScrollTrigger: plugin.ScrollTrigger };
    });
  }
  return pending;
}

const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);

/** Kurva halus untuk peralihan warna: datar di kedua ujung, cepat di tengah. */
export function smoothstep(t: number): number {
  const k = clamp01(t);
  return k * k * (3 - 2 * k);
}

function parseHex(hex: string): [number, number, number] {
  let h = hex.trim().replace("#", "");
  if (h.length === 3) {
    h = h
      .split("")
      .map((c) => c + c)
      .join("");
  }
  const n = Number.parseInt(h, 16);
  if (Number.isNaN(n)) return [246, 248, 247];
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/**
 * Campur dua warna heksadesimal. Hasilnya `rgb(r g b)` supaya bisa langsung
 * ditulis ke variabel CSS tanpa bergantung pada `color-mix()`.
 */
export function mixHex(a: string, b: string, t: number): string {
  const [ar, ag, ab] = parseHex(a);
  const [br, bg, bb] = parseHex(b);
  const k = clamp01(t);
  const r = Math.round(ar + (br - ar) * k);
  const g = Math.round(ag + (bg - ag) * k);
  const bl = Math.round(ab + (bb - ab) * k);
  return `rgb(${r} ${g} ${bl})`;
}
