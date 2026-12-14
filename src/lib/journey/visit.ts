import { type Ctx, SCRUB, drawSeam, enter, splitWords } from "./core";

/**
 * Bab 5, Kunjungan: alur menyala di sepanjang satu benang lime, lalu peta terbuka.
 *
 * Empat langkah menyala berurutan mengikuti benang yang memanjang (horizontal di
 * layar lebar, vertikal di layar sempit). Peta tersingkap saat tirai navy di
 * atasnya terangkat, murni transform sehingga ringan.
 */
export function visit(c: Ctx) {
  const root = c.q(".visit");
  if (!root) return;
  const { gsap } = c;
  drawSeam(c, root);

  // Judul: kata demi kata mengikuti scroll (full) atau muncul sekali (lite).
  const h2 = c.q("[data-scrub='words']", root);
  if (h2) {
    if (c.full) {
      const words = splitWords(c, h2);
      gsap.set(words, { yPercent: 112 });
      gsap.fromTo(
        words,
        { yPercent: 112, immediateRender: false },
        {
          yPercent: 0,
          ease: "none",
          stagger: { each: 0.05, amount: 0.3 },
          scrollTrigger: { trigger: h2, start: "top 92%", end: "top 52%", scrub: SCRUB },
        },
      );
    } else {
      gsap.from(h2, { y: 28, autoAlpha: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: h2, start: "top 90%", once: true } });
    }
  }

  // Benang alur.
  const flow = c.q(".flow", root);
  const steps = c.qa(".flow > li", root);
  if (flow && steps.length) {
    const horizontal = window.matchMedia("(min-width: 1000px)").matches;
    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: flow, start: "top 74%", end: horizontal ? "bottom 52%" : "bottom 58%", scrub: SCRUB },
    });
    enter(c, tl, flow, { "--flow": 0 }, { "--flow": 1, duration: 1 }, 0);
    steps.forEach((li, i) => {
      const at = (i / steps.length) * 0.82;
      enter(c, tl, li, { opacity: 0.28 }, { opacity: 1, duration: 0.14 }, at);
    });
  }

  // Peta: tirai terangkat.
  const map = c.q(".place-map", root);
  const veil = c.q(".place-veil", root);
  if (map && veil) {
    gsap.fromTo(
      veil,
      { scaleY: 1 },
      {
        scaleY: 0,
        ease: "none",
        transformOrigin: "50% 0%",
        scrollTrigger: { trigger: map, start: "top 92%", end: c.full ? "top 30%" : "top 50%", scrub: SCRUB },
      },
    );
  }
}
