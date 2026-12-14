import { type Ctx, SCRUB, depth, drawSeam, enter, portal, recede, splitWords } from "./core";

/**
 * Bab 4, BPJS dan program: dua kelompok pasien bertemu di satu pintu.
 *
 * Kata raksasa "BPJS" masuk dari kiri dan "Umum" dari kanan, bertemu di tengah,
 * lalu mundur menjadi tekstur latar sementara judul sebenarnya naik. Setelah itu
 * sebuah jalan lime tergambar mengikuti scroll dan titik ambulans menempuhnya
 * menuju klinik: gambaran program antar-jemput.
 *
 * Mode lite hanya menggambar jalan tanpa pin.
 */
export function care(c: Ctx) {
  const root = c.q(".care");
  const stage = c.q(".care-stage", root ?? undefined);
  if (!root || !stage) return;
  const { gsap } = c;

  const road = setupRoad(c, stage);

  depth(c, root);
  portal(c, root);

  if (!c.full) {
    const [a, b] = [c.q(".g-a", stage), c.q(".g-b", stage)];
    const scrollTrigger = { trigger: root, start: "top bottom", end: "bottom top", scrub: SCRUB };
    gsap.fromTo(a, { xPercent: -35 }, { xPercent: 12, ease: "none", scrollTrigger });
    gsap.fromTo(b, { xPercent: 35 }, { xPercent: -12, ease: "none", scrollTrigger });
    gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: road.box, start: "top 92%", end: "top 40%", scrub: SCRUB },
    }).to(road.proxy, { p: 1, duration: 1, onUpdate: road.place });
    return;
  }

  drawSeam(c, root);

  const grid = c.q(".care-grid", stage)!;
  const heading = c.q("h2", grid)!;
  const lead = c.q("h2 + p", grid)!;
  const programs = c.qa(".care-programs > *", grid);
  const ghost = c.q(".care-ghost", stage)!;
  const ga = c.q(".g-a", ghost)!;
  const gb = c.q(".g-b", ghost)!;
  const shade = c.q(".shade", stage);
  const words = splitWords(c, heading);

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: () => `+=${window.innerHeight * 1.3}`,
      scrub: SCRUB,
      invalidateOnRefresh: true,
    },
  });

  // Babak 1: dua kelompok datang dari sisi berlawanan dan bertemu.
  enter(c, tl, ga, { xPercent: -120, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.26, ease: "power3.out" }, 0);
  enter(c, tl, gb, { xPercent: 120, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.26, ease: "power3.out" }, 0);
  // Babak 2: mundur menjadi latar, judul sebenarnya naik.
  tl.to(ghost, { scale: 0.66, duration: 0.3, ease: "power2.inOut" }, 0.32).to([ga, gb], { autoAlpha: 0.07, duration: 0.24 }, 0.32);
  enter(c, tl, words, { yPercent: 112 }, { yPercent: 0, duration: 0.18, stagger: { each: 0.012 }, ease: "power3.out" }, 0.4);
  enter(c, tl, lead, { y: 32, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.14, ease: "power3.out" }, 0.5);
  enter(c, tl, programs, { y: 44, autoAlpha: 0, "--rule": 0 }, { y: 0, autoAlpha: 1, "--rule": 1, duration: 0.16, stagger: 0.07, ease: "power3.out" }, 0.54);
  // Babak 3: jalan tergambar, ambulans menempuhnya.
  enter(c, tl, road.box, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, 0.6);
  tl.to(road.proxy, { p: 1, duration: 0.34, onUpdate: road.place }, 0.64).to({}, { duration: 0.001 }, 1);

  recede(c, [grid, road.box, ghost], c.q(".visit")!, shade, 0.05);
  // Rooms mundur ke belakang saat bab ini naik menutupinya.
  const rooms = c.q(".rooms");
  if (rooms) recede(c, [c.q(".rooms > .wrap", rooms)], root, c.q(".shade", rooms), 0.05);
}

/** Jalan SVG + titik ambulans. `place(p)` menggambar jalan sampai p (0..1) dan menaruh titiknya. */
function setupRoad(c: Ctx, stage: HTMLElement) {
  const box = c.q(".care-road", stage)!;
  const svg = c.q<HTMLElement>("svg", box)!;
  const path = box.querySelector<SVGPathElement>(".road-run")!;
  const dot = c.q(".road-dot", box)!;
  const len = path.getTotalLength();
  const [vw, vh] = (svg.getAttribute("viewBox") ?? "0 0 1200 120").split(" ").slice(2).map(Number);
  const proxy = { p: 0 };

  path.style.strokeDasharray = String(len);
  const place = () => {
    const p = proxy.p;
    path.style.strokeDashoffset = String(len * (1 - p));
    const pt = path.getPointAtLength(len * p);
    c.gsap.set(dot, { x: (pt.x / vw) * svg.clientWidth, y: (pt.y / vh) * svg.clientHeight, autoAlpha: p > 0.001 ? 1 : 0 });
  };
  place();
  c.dispose(() => {
    path.style.strokeDasharray = "";
    path.style.strokeDashoffset = "";
  });
  return { box, proxy, place };
}
