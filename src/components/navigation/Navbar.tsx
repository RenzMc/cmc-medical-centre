"use client";

import { useEffect, useState } from "react";
import { clinic, navLinks } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

export function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#tentang"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:text-sm focus:text-white"
      >
        Lewati ke konten utama
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? "border-b border-line bg-paper/92 py-2.5 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent py-4"
        }`}
      >
        <div className="container-lux flex items-center justify-between gap-6">
          <a
            href="#jelajah"
            className="group flex items-center gap-3"
            aria-label="Klinik CMC Medical Centre — kembali ke atas"
          >
            <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-[0.65rem] bg-navy text-white md:h-11 md:w-11">
              <span className="absolute inset-x-0 bottom-0 h-1 bg-lime" />
              <span className="font-display text-[0.62rem] font-medium tracking-[0.02em] md:text-[0.68rem]">
                CMC
              </span>
            </span>
            <span className="flex flex-col leading-none">
              <span
                className={`font-display text-[0.98rem] tracking-tight transition-colors md:text-[1.05rem] ${
                  solid ? "text-navy" : "text-white"
                }`}
              >
                Klinik CMC
              </span>
              <span
                className={`mt-1 text-[0.52rem] uppercase tracking-[0.26em] transition-colors ${
                  solid ? "text-ink-faint" : "text-white/60"
                }`}
              >
                Medical Centre
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-2 text-[0.8rem] transition-colors ${
                  solid
                    ? "text-ink-soft hover:bg-mist hover:text-navy"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={clinic.links.linktree}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden items-center gap-2 rounded-full px-5 py-2.5 text-[0.78rem] transition-all sm:inline-flex ${
                solid
                  ? "bg-navy text-white hover:bg-navy-deep"
                  : "bg-white/10 text-white ring-1 ring-inset ring-white/30 backdrop-blur hover:bg-white/20"
              }`}
            >
              Hubungi Kami
              <Icon name="arrow" className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Tutup menu" : "Buka menu"}
              className={`grid h-10 w-10 place-items-center rounded-full transition-colors lg:hidden ${
                solid
                  ? "bg-mist text-navy"
                  : "bg-white/10 text-white ring-1 ring-inset ring-white/25"
              }`}
            >
              <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-40 lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-navy-deep/60 backdrop-blur-sm transition-opacity duration-400 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute inset-x-0 top-0 origin-top bg-paper px-6 pb-8 pt-24 shadow-2xl transition-all duration-500 ${
            open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0"
          }`}
        >
          <nav className="flex flex-col" aria-label="Navigasi seluler">
            {navLinks.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-line py-4"
              >
                <span className="font-display text-lg text-navy">{link.label}</span>
                <span className="text-[0.6rem] tabular-nums tracking-[0.2em] text-ink-faint">
                  0{i + 1}
                </span>
              </a>
            ))}
          </nav>
          <a
            href={clinic.links.linktree}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="btn btn-primary mt-6 w-full"
          >
            Hubungi Kami
            <Icon name="arrow" className="h-4 w-4" />
          </a>
          <p className="mt-4 text-center text-[0.7rem] leading-relaxed text-ink-faint">
            {clinic.address.full}
          </p>
        </div>
      </div>
    </>
  );
}
