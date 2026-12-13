"use client";

import { useEffect, useState } from "react";
import { clinic, navLinks } from "@/config/site";
import { asset } from "@/lib/asset";

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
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
    <header className={`nav${solid || open ? " is-solid" : ""}`}>
      <div className="wrap nav-row">
        <a href="#beranda" className="nav-brand" onClick={() => setOpen(false)}>
          <img src={asset("/images/logo-cmc.webp")} alt="" width={40} height={40} />
          <span>
            Klinik CMC <small>Medical Centre</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Navigasi utama">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <a className="btn btn-solid nav-cta" href={clinic.links.linktree} target="_blank" rel="noopener noreferrer">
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
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a className="btn btn-solid" href={clinic.links.linktree} target="_blank" rel="noopener noreferrer">
            Hubungi klinik
          </a>
        </nav>
      </div>
    </header>
  );
}
