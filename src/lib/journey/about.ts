import { type Ctx, SCRUB, depth, enter, offsetIn, recede, splitWords } from "./core";

/** Versi ringan (ponsel): foto bergeser di dalam bingkainya dan pernyataan naik per kata. */
export function aboutLite(c: Ctx) {
  const root = c.q(".about");
  if (!root) return;
  const { gsap } = c;
  depth(c, root);

  const plate = c.q(".about-plate", root)!;
  gsap.fromTo(
    c.q("img", plate),
    { yPercent: -6 },
    { yPercent: 6, ease: "none", scrollTrigger: { trigger: plate, start: "top bottom", end: "bottom top", scrub: SCRUB } },
  );

  const statement = c.q(".about-statement", root)!;
  gsap.fromTo(
    splitWords(c, statement),
    { yPercent: 112 },
    { yPercent: 0, ease: "none", stagger: { amount: 0.5 }, scrollTrigger: { trigger: statement, start: "top 92%", end: "top 45%", scrub: SCRUB } },
  );
}

/**
 * Bab 2, Tentang: kelanjutan langsung dari hero.
 *
 * Panggung ini menyala tepat saat hero selesai membuka pintu, dengan foto dan
 * tagline yang sama persis. Lalu foto resepsionis menyusut dari layar penuh menjadi
 * jendela di kanan (clip-path), porselen terbuka di belakangnya, pernyataan naik
 * kata demi kata, dan tiang navy bergerak lebih cepat di depan jendela.
 */
export function about(c: Ctx) {
  const root = c.q(".about");
  const stage = c.q(".about-stage", root ?? undefined);
  if (!root || !stage) return;

  const plate = c.q(".about-plate", stage)!;
  const img = c.q("img", plate)!;
  const tag = c.q(".about-tag", stage)!;
  const statement = c.q(".about-statement", stage)!;
  const accred = c.q(".about-accred", stage)!;
  const slot = c.q(".about-slot", stage)!;
  const rule = c.q(".about-rule", stage)!;
  const pillar = c.q(".about-pillar", stage)!;
  const shade = c.q(".shade", stage);
  const { gsap } = c;

  const words = splitWords(c, statement);
  const rows = c.qa(".about-status, .about-accred > p:not(.about-status), .about-accred > a", accred);

  // Jendela tujuan = sel kosong di kolom kanan grid, dibaca dari layout (bebas transform).
  const geo = () => {
    const { x, y } = offsetIn(slot, stage);
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    return { t: y, l: x, r: W - x - slot.offsetWidth, b: H - y - slot.offsetHeight };
  };
  const px = (k: "t" | "r" | "b" | "l") => () => `${geo()[k]}px`;

  // Panggung baru terlihat setelah hero selesai; sebelumnya ia tersembunyi di bawahnya.
  const sync = (self: { progress: number }) => {
    stage.style.visibility = self.progress > 0 ? "visible" : "hidden";
  };

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: () => `+=${window.innerHeight * 1.4}`,
      scrub: SCRUB,
      invalidateOnRefresh: true,
      onUpdate: sync,
      onToggle: sync,
      onRefresh: sync,
    },
  });

  // Jendela: dari layar penuh menjadi bingkai.
  enter(
    c,
    tl,
    plate,
    { "--t": "0px", "--r": "0px", "--b": "0px", "--l": "0px" },
    { "--t": px("t"), "--r": px("r"), "--b": px("b"), "--l": px("l"), duration: 0.36, ease: "power3.inOut" },
    0.05,
  );
  enter(c, tl, img, { scale: 1 }, { scale: 1.1, duration: 0.5, ease: "power2.out" }, 0.05);
  tl.to(img, { yPercent: -4, duration: 0.95 }, 0.05)
    // Tagline dari hero terangkat dan memudar lebih dulu.
    .to(tag, { yPercent: -35, autoAlpha: 0, duration: 0.16, ease: "power2.in" }, 0.03);
  // Kata-kata pernyataan naik dari balik topengnya.
  enter(c, tl, words, { yPercent: 112 }, { yPercent: 0, duration: 0.2, stagger: { each: 0.014 }, ease: "power3.out" }, 0.34);
  enter(c, tl, rows, { y: 44, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.14, stagger: 0.05, ease: "power3.out" }, 0.52);
  enter(c, tl, rule, { scaleX: 0 }, { scaleX: 1, duration: 0.2, ease: "power2.inOut" }, 0.4);
  // Tiang navy di depan jendela: lapisan terdekat, bergerak paling cepat.
  enter(c, tl, pillar, { yPercent: 38 }, { yPercent: -26, duration: 1 }, 0);
  // Tiang baru tampak setelah jendela hampir mengatup, agar handoff dari hero tetap bersih.
  enter(c, tl, pillar, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.3);
  tl.to({}, { duration: 0.001 }, 1);

  depth(c, root);
  recede(c, [plate, c.q(".about-grid", stage)], c.q(".rooms")!, shade, 0.05);
}
