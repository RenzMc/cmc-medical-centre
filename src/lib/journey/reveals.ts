import type { Ctx } from "./core";

/**
 * Gerak kecil yang dipakai bersama di semua bab, dikendalikan atribut data pada markup:
 *
 *  data-reveal="up|wipe|stagger|image"  muncul sekali saat masuk layar
 *  data-rule                            garis pemisah ditarik dari kiri
 *  data-magnetic                        tombol mengikuti kursor (hanya mouse)
 *
 * Elemen di dalam panggung berpin (about, care) tidak memakainya: mereka dikendalikan
 * timeline bab masing-masing agar satu sistem.
 */
export function reveals(c: Ctx) {
  const { gsap } = c;
  const once = (trigger: Element, start = "top 88%") => ({ trigger, start, once: true });

  c.qa("[data-reveal='up']").forEach((el) =>
    gsap.from(el, { y: 36, autoAlpha: 0, duration: 1.1, ease: "power3.out", scrollTrigger: once(el) }),
  );

  c.qa("[data-reveal='wipe']").forEach((el) =>
    gsap.fromTo(
      el,
      { clipPath: "inset(0 0 100% 0)", y: 28 },
      {
        clipPath: "inset(0 0 -12% 0)",
        y: 0,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: once(el, "top 90%"),
        onComplete: () => {
          gsap.set(el, { clearProps: "clipPath" });
        },
      },
    ),
  );

  c.qa("[data-reveal='stagger']").forEach((el) =>
    gsap.from(el.children, {
      y: 28,
      autoAlpha: 0,
      duration: 1,
      ease: "power3.out",
      stagger: { each: 0.09, amount: 0.45 },
      scrollTrigger: once(el, "top 86%"),
    }),
  );

  c.qa("[data-reveal='image']").forEach((el) => {
    const inner = el.matches("img") ? null : el.querySelector("iframe, img");
    gsap.fromTo(
      el,
      { clipPath: "inset(14% 10% 14% 10%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "expo.out", scrollTrigger: once(el, "top 85%") },
    );
    gsap.from(inner ?? el, { scale: 1.14, duration: 1.8, ease: "expo.out", scrollTrigger: once(el, "top 85%") });
  });

  c.qa("[data-rule]").forEach((el) =>
    gsap.fromTo(el, { "--rule": 0 }, { "--rule": 1, duration: 1.3, ease: "expo.inOut", scrollTrigger: once(el, "top 92%") }),
  );

  if (c.fine) {
    c.qa("[data-magnetic]").forEach((el) => {
      const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3" });
      const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - (r.left + r.width / 2)) * 0.22);
        y((e.clientY - (r.top + r.height / 2)) * 0.3);
      };
      const leave = () => {
        x(0);
        y(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      c.dispose(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });
  }
}
