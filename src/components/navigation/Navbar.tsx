"use client";

import { useEffect, useState } from "react";
import { clinic, navLinks } from "@/config/site";
import { asset } from "@/lib/asset";

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");

  // Latar padat setelah digulir; bar menyingkir saat membaca ke bawah, kembali saat naik.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      const delta = y - last;
      if (Math.abs(delta) > 6) {
        setHidden(y > 520 && delta > 0);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tautan aktif mengikuti section yang sedang dibaca.
  useEffect(() => {
    const ids = ["beranda", ...navLinks.map((l) => l.href.slice(1))];
    const nodes = ids.map((id) => document.getElementById(id)).filter((n): n is HTMLElement => n !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 900px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className={`nav${solid || open ? " is-solid" : ""}${hidden && !open ? " is-hidden" : ""}`}>
      <div className="wrap nav-row">
        <a href="#beranda" className="nav-brand" onClick={() => setOpen(false)}>
          <img src={asset("/images/logo-cmc.webp")} alt="" width={40} height={40} />
          <span>
            Klinik CMC <small>Medical Centre</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Navigasi utama">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} aria-current={current === l.href.slice(1) ? "location" : undefined}>
              {l.label}
            </a>
          ))}
        </nav>

        <a
          className="btn btn-solid nav-cta"
          data-magnetic
          href={clinic.links.linktree}
          target="_blank"
          rel="noopener noreferrer"
        >
          Hubungi
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Tutup" : "Menu"}
        </button>
      </div>

      <div id="menu" className={`menu${open ? " is-open" : ""}`} inert={!open}>
        <nav className="wrap" aria-label="Navigasi seluler">
          {navLinks.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              style={{ "--i": i } as React.CSSProperties}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            className="btn btn-solid"
            style={{ "--i": navLinks.length } as React.CSSProperties}
            href={clinic.links.linktree}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hubungi klinik
          </a>
        </nav>
      </div>
    </header>
  );
}
