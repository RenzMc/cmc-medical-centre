import { clinic, navLinks } from "@/config/site";
import { Icon, type IconName } from "@/components/ui/Icon";

const socials: { icon: IconName; label: string; href: string }[] = [
  { icon: "whatsapp", label: "WhatsApp", href: clinic.links.linktree },
  { icon: "instagram", label: "Instagram", href: clinic.links.linktree },
  { icon: "tiktok", label: "TikTok", href: clinic.links.linktree },
  { icon: "pin", label: "Google Maps", href: clinic.links.maps },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="kontak" className="relative overflow-hidden bg-navy-deep text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_-10%,rgba(156,203,74,0.14),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime/40 to-transparent" />

      <div className="container-lux relative">
        {/* Ajakan berkunjung + ikon sosial */}
        <div className="flex flex-col items-start gap-10 py-20 md:py-28">
          <div className="eyebrow eyebrow-light">
            <span className="tabular-nums text-brass-soft">08</span>
            <span className="h-3 w-px bg-current opacity-25" />
            <span>Kontak &amp; Kunjungan</span>
          </div>

          <div className="flex w-full flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="display-2 max-w-2xl text-white">
              Mari <span className="italic-accent">berkunjung.</span>
            </h2>
            <p className="max-w-md text-[0.95rem] leading-relaxed text-white/55 lg:pb-3">
              IGD kami buka 24 jam setiap hari. Untuk pendaftaran, jadwal poli, dan pertanyaan
              layanan, hubungi kami melalui kanal resmi di bawah ini.
            </p>
          </div>

          {/* Ikon sosial — logo saja, langsung membuka layanan */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                className="group grid h-14 w-14 place-items-center rounded-full border border-white/15 bg-white/[0.04] text-white/70 transition-all duration-400 hover:-translate-y-1 hover:border-lime/50 hover:bg-lime hover:text-navy-deep hover:shadow-[0_14px_34px_-14px_rgba(156,203,74,0.8)] sm:h-16 sm:w-16"
              >
                <Icon name={social.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
              </a>
            ))}
            <span className="ml-1 hidden h-px w-16 bg-white/15 sm:block" />
            <a
              href={clinic.links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 text-[0.78rem] text-white/45 transition-colors hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-lime" />
              Petunjuk arah
              <Icon
                name="arrow"
                className="h-3.5 w-3.5 transition-transform duration-400 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* Info ringkas */}
        <div className="grid gap-10 border-t border-white/10 py-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo-cmc.png"
                alt="Logo Klinik CMC Medical Centre"
                width={48}
                height={48}
                className="h-11 w-11 object-contain"
              />
              <div className="leading-tight">
                <p className="font-display text-[1.05rem] text-white">Klinik CMC Medical Centre</p>
                <p className="mt-1 text-[0.55rem] uppercase tracking-[0.26em] text-white/40">
                  {clinic.motto}
                </p>
              </div>
            </div>

            <address className="mt-7 not-italic text-[0.85rem] leading-relaxed text-white/60">
              {clinic.address.street}
              <br />
              {clinic.address.district}
              <br />
              {clinic.address.regency}, {clinic.address.province}
            </address>
          </div>

          <div className="md:col-span-3">
            <p className="text-[0.56rem] uppercase tracking-[0.24em] text-white/35">Jam Layanan</p>
            <ul className="mt-5 space-y-3 text-[0.82rem]">
              <li className="flex items-center gap-2.5 text-white/75">
                <span className="h-1.5 w-1.5 rounded-full bg-lime" />
                IGD · 24 jam setiap hari
              </li>
              <li className="flex items-center gap-2.5 text-white/55">
                <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                Poli · buka setiap hari
              </li>
              <li className="flex items-center gap-2.5 text-white/55">
                <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                Rawat inap · tersedia
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[0.56rem] uppercase tracking-[0.24em] text-white/35">Navigasi</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.82rem] text-white/55 transition-colors hover:text-lime"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-2 border-t border-white/10 py-7 text-[0.66rem] text-white/30 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Klinik CMC Medical Centre. Seluruh hak atas nama dan identitas klinik.</p>
          <p className="text-white/40">
            Akreditasi {clinic.accreditation.status} · {clinic.accreditation.body}{" "}
            {clinic.accreditation.code}
          </p>
        </div>
      </div>
    </footer>
  );
}
