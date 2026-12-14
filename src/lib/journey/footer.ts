import { type Ctx, SCRUB, depth, splitWords } from "./core";

/**
 * Bab 6, Kontak: tirai tersingkap.
 *
 * Di mode full, footer menempel di dasar layar (CSS sticky) dan tertutup halaman di
 * atasnya; saat halaman terangkat, footer tersingkap sambil isinya turun ke tempat
 * dan bayangan memudar. Kata merek raksasa naik dari bawah. Di mode lite footer
 * mengalir biasa dengan gerak masuk sekali.
 */
export function footer(c: Ctx) {
  const foot = c.q(".footer");
  if (!foot) return;
  const { gsap } = c;

  const inner = c.q(".footer-inner", foot)!;
  const shade = c.q(".footer-shade", foot);
  const mark = c.q(".footer-mark p", foot);
  const h2 = c.q("h2", foot)!;
  const lead = c.q(".footer-cta p", foot);
  const cta = c.q(".footer-cta .btn", foot);

  if (!c.full) {
    depth(c, foot);
    gsap.from([h2, lead, cta], {
      y: 30,
      autoAlpha: 0,
      duration: 1,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: { trigger: foot, start: "top 85%", once: true },
    });
    if (mark) {
      gsap.fromTo(
        mark,
        { yPercent: 45 },
        { yPercent: 0, ease: "none", scrollTrigger: { trigger: foot, start: "top bottom", end: "bottom bottom", scrub: SCRUB } },
      );
    }
    return;
  }

  const main = document.getElementById("konten")!;
  const st = {
    trigger: main,
    start: "bottom bottom",
    end: () => `bottom bottom-=${foot.offsetHeight}`,
    scrub: true,
    invalidateOnRefresh: true,
  };
  const words = splitWords(c, h2);

  // Footer menempel (sticky), jadi lapisannya mengikuti progres tirai: yang dekat menempuh jarak lebih jauh.
  c.qa("[data-depth]", foot).forEach((el) => {
    const d = parseFloat(el.dataset.depth ?? "0");
    gsap.fromTo(el, { y: () => -d * window.innerHeight * 0.6 }, { y: 0, ease: "none", scrollTrigger: st });
  });

  gsap.set(words, { yPercent: 112 });
  gsap.set([lead, cta], { y: 26, autoAlpha: 0 });
  gsap.fromTo(inner, { yPercent: -14 }, { yPercent: 0, ease: "none", scrollTrigger: st });
  if (shade) gsap.fromTo(shade, { autoAlpha: 0.8 }, { autoAlpha: 0, ease: "none", scrollTrigger: st });
  if (mark) gsap.fromTo(mark, { yPercent: 62 }, { yPercent: 0, ease: "none", scrollTrigger: st });
  gsap.fromTo(
    words,
    { yPercent: 112, immediateRender: false },
    { yPercent: 0, ease: "none", stagger: { each: 0.1, amount: 0.4 }, scrollTrigger: { ...st, end: () => `bottom bottom-=${foot.offsetHeight * 0.8}` } },
  );
  gsap.fromTo(
    [lead, cta],
    { y: 26, autoAlpha: 0, immediateRender: false },
    { y: 0, autoAlpha: 1, ease: "none", stagger: 0.15, scrollTrigger: { ...st, end: () => `bottom bottom-=${foot.offsetHeight * 0.9}` } },
  );
}
