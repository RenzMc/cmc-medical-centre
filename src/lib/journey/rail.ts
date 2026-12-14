import type { Ctx } from "./core";

/**
 * Rel bab: benang lime yang menyambung seluruh perjalanan.
 *
 * Satu ScrollTrigger global menghitung bab aktif dan seberapa jauh bab itu dilalui,
 * lalu mengisi benang secara linear per bab. Hanya satu penulisan transform per frame.
 */
export function rail(c: Ctx) {
  const nav = c.q(".rail");
  const fill = c.q(".rail-fill", nav ?? undefined);
  const main = document.getElementById("konten");
  if (!nav || !fill || !main) return;

  const links = c.qa<HTMLAnchorElement>("a", nav);
  const els = links.map((a) => document.getElementById((a.getAttribute("href") ?? "").slice(1)));
  const n = links.length;
  const setFill = c.gsap.quickSetter(fill, "scaleY");
  let tops: number[] = [];
  let active = -1;
  let shown = false;
  let tone = "";

  const measure = () => {
    const vh = window.innerHeight;
    tops = els.map((el, i) => {
      if (!el) return 0;
      if (el.id === "kontak") return main.offsetTop + main.offsetHeight - vh * 0.6;
      return el.getBoundingClientRect().top + window.scrollY - (i === 0 ? 0 : 0);
    });
  };

  const update = () => {
    if (!tops.length) return;
    const vh = window.innerHeight;
    const y = window.scrollY;
    const probe = y + vh * 0.4;

    let idx = 0;
    for (let i = 0; i < n; i++) if (tops[i] <= probe) idx = i;
    const end = idx + 1 < n ? tops[idx + 1] : document.documentElement.scrollHeight - vh * 0.6;
    const span = Math.max(1, end - tops[idx]);
    const local = Math.min(1, Math.max(0, (probe - tops[idx]) / span));
    setFill(Math.min(1, (idx + local) / (n - 1)));

    if (idx !== active) {
      active = idx;
      links.forEach((a, i) => (i === idx ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current")));
    }
    const nextTone = idx === 3 || idx === 5 ? "dark" : "light";
    if (nextTone !== tone) {
      tone = nextTone;
      nav.dataset.tone = nextTone;
    }
    const nextShown = y > tops[1] + vh * 0.5;
    if (nextShown !== shown) {
      shown = nextShown;
      nav.classList.toggle("is-on", shown);
    }
  };

  const onRefresh = () => {
    measure();
    update();
  };
  c.ST.addEventListener("refresh", onRefresh);
  const trigger = c.ST.create({ start: 0, end: "max", onUpdate: update });
  onRefresh();
  c.dispose(() => {
    c.ST.removeEventListener("refresh", onRefresh);
    trigger.kill();
    nav.classList.remove("is-on");
    nav.removeAttribute("data-tone");
    links.forEach((a) => a.removeAttribute("aria-current"));
  });
}
