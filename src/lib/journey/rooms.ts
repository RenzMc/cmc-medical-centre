import { type Ctx, SCRUB, depth, drawSeam, portal } from "./core";

/**
 * Bab 3, Layanan: foto ruang tersingkap mengikuti bacaan.
 *
 * Panggung kiri tetap di tempat. Setiap foto naik dari bawah lewat clip-path yang
 * di-scrub oleh posisi ruangnya di daftar (bukan sekadar berganti), dan tiap foto
 * mengendap dari skala besar. Kata besar "Layanan" di belakang bergeser ke samping
 * dengan kecepatan berbeda dari isi, menjadi lapisan latar.
 */
export function rooms(c: Ctx) {
  const root = c.q(".rooms");
  if (!root) return;
  const { gsap } = c;

  drawSeam(c, root);
  depth(c, root);
  portal(c, root);

  // Isi tiap ruang datang dari kedalaman berbeda, lalu sejajar saat dibaca.
  c.qa(".rooms-list > li", root).forEach((li) => {
    [c.q("h3", li), c.q(".room-summary", li), c.q("dl", li)].forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { y: (c.full ? 40 : 14) * (i + 1) },
        { y: 0, ease: "none", scrollTrigger: { trigger: li, start: "top bottom", end: c.full ? "center 55%" : "top 45%", scrub: SCRUB } },
      );
    });
  });

  // Ponsel: foto bergerak di dalam bingkainya.
  if (!c.full) {
    c.qa(".room-media", root).forEach((box) =>
      gsap.fromTo(
        c.q("img", box),
        { yPercent: -6 },
        { yPercent: 6, ease: "none", scrollTrigger: { trigger: box, start: "top bottom", end: "bottom top", scrub: SCRUB } },
      ),
    );
  }

  const stage = c.q(".rooms-stage", root);
  const imgs = c.qa<HTMLImageElement>(".rooms-stage img", root);
  const items = c.qa(".rooms-list > li", root);
  const ghost = c.q(".rooms-ghost", root);

  if (ghost) {
    gsap.fromTo(
      ghost,
      { xPercent: 8 },
      { xPercent: -34, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: SCRUB } },
    );
  }

  if (!stage || !c.full) return;

  imgs.forEach((img, i) => {
    if (i === 0) {
      gsap.fromTo(
        img,
        { clipPath: "inset(16% 12% 16% 12%)", scale: 1.18 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: stage, start: "top 92%", end: "top 28%", scrub: SCRUB },
        },
      );
      return;
    }
    gsap.fromTo(
      img,
      { clipPath: "inset(100% 0% 0% 0%)", scale: 1.22 },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        scale: 1,
        ease: "none",
        scrollTrigger: { trigger: items[i], start: "top 88%", end: "top 16%", scrub: SCRUB },
      },
    );
  });

  // Rooms mundur ke belakang saat bab BPJS naik menutupinya (lihat care.ts).
}

