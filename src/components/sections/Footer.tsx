import { clinic, navLinks } from "@/config/site";
import { Icon, type IconName } from "@/components/ui/Icon";

const channels: { icon: IconName; label: string; href: string; note: string }[] = [
  { icon: "whatsapp", label: "WhatsApp", href: clinic.links.linktree, note: "Chat & pendaftaran" },
  { icon: "instagram", label: "Instagram", href: clinic.links.linktree, note: "Kabar & kegiatan" },
  { icon: "tiktok", label: "TikTok", href: clinic.links.linktree, note: "Video singkat" },
  { icon: "pin", label: "Google Maps", href: clinic.links.maps, note: "Rute & navigasi" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="kontak" className="relative overflow-hidden bg-navy-deep text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_50%_at_15%_0%,rgba(156,203,74,0.12),transparent_60%)]" />

      <div className="container-lux relative">
        {/* Ajakan berkunjung */}
        <div className="grid gap-10 border-b border-white/10 py-20 md:grid-cols-12 md:items-end md:py-24">
          <div className="md:col-span-7">
            <div className="eyebrow eyebrow-light">
              <span className="tabular-nums text-brass-soft">08</span>
              <span className="h-3 w-px bg-current opacity-25" />
              <span>Kontak &amp; Kunjungan</span>
            </div>
            <h2 className="display-2 mt-7 text-white">
              Mari <span className="italic-accent">berkunjung.</span>
            </h2>
            <p className="lede mt-6 max-w-lg text-white/55">
              Satu tautan resmi menghubungkan Anda dengan WhatsApp, Instagram, TikTok, dan lokasi
              klinik. Untuk kondisi darurat, datang langsung ke IGD yang buka 24 jam.
            </p>
          </div>

          <div className="flex flex-col gap-3 md:col-span-5 md:items-end">
            <a
              href={clinic.links.linktree}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-lime sheen w-full md:w-auto"
            >
              Buka tautan resmi
              <Icon name="arrow" className="h-4 w-4" />
            </a>
            <a
              href={clinic.links.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost w-full md:w-auto"
            >
              Lihat rute ke klinik
              <Icon name="pin" className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Kanal kontak */}
        <div className="grid gap-px overflow-hidden border-b border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 bg-navy-deep px-6 py-6 transition-colors duration-500 hover:bg-navy"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-white/70 transition-colors duration-500 group-hover:border-lime/60 group-hover:text-lime">
                <Icon name={channel.icon} className="h-4 w-4" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[1.02rem] leading-tight text-white">
                  {channel.label}
                </span>
                <span className="mt-0.5 block text-[0.68rem] text-white/40">{channel.note}</span>
              </span>
              <Icon
                name="arrow"
                className="ml-auto h-3.5 w-3.5 shrink-0 text-white/25 transition-all duration-500 group-hover:translate-x-1 group-hover:text-lime"
              />
            </a>
          ))}
        </div>

        {/* Info */}
        <div className="grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-20">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-[0.7rem] bg-white/10 ring-1 ring-inset ring-white/15">
                <span className="absolute inset-x-0 bottom-0 h-1 bg-lime" />
                <span className="font-display text-[0.68rem] font-semibold text-white">CMC</span>
              </span>
              <div className="leading-none">
                <p className="font-display text-[1rem] text-white">Klinik CMC Medical Centre</p>
                <p className="mt-1.5 text-[0.55rem] uppercase tracking-[0.24em] text-white/45">
                  {clinic.motto}
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-xs text-[0.82rem] leading-relaxed text-white/50">
              Fasilitas pelayanan kesehatan di Desa Jalatrang, Kecamatan Cipaku, Kabupaten Ciamis,
              Jawa Barat. Melayani pasien umum dan peserta BPJS Kesehatan.
            </p>

            <p className="mt-6 max-w-xs text-[0.68rem] leading-relaxed text-white/30">
              {clinic.contactNote}
            </p>
          </div>

          {/* Alamat & jam */}
          <div className="md:col-span-4">
            <p className="text-[0.58rem] uppercase tracking-[0.22em] text-white/35">Kunjungi</p>
            <address className="mt-5 not-italic text-[0.85rem] leading-relaxed text-white/70">
              {clinic.address.street}
              <br />
              {clinic.address.district}
              <br />
              {clinic.address.regency}, {clinic.address.province}
            </address>

            <div className="mt-6 flex items-start gap-3 border-t border-white/10 pt-5">
              <Icon name="clock" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
              <div>
                <p className="text-[0.8rem] text-white/75">IGD buka 24 jam, setiap hari</p>
                <p className="mt-1 text-[0.7rem] leading-relaxed text-white/35">
                  Layanan poli mengikuti jadwal yang ditetapkan klinik.
                </p>
              </div>
            </div>
          </div>

          {/* Navigasi + akreditasi */}
          <div className="md:col-span-4">
            <p className="text-[0.58rem] uppercase tracking-[0.22em] text-white/35">Navigasi</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.82rem] text-white/55 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <div className="flex items-center gap-2">
                <Icon name="shield" className="h-4 w-4 text-lime" />
                <p className="text-[0.72rem] text-white/80">
                  Akreditasi {clinic.accreditation.status}
                </p>
              </div>
              <p className="mt-1.5 text-[0.66rem] leading-relaxed text-white/35">
                {clinic.accreditation.body} · Kode {clinic.accreditation.code} · berlaku hingga{" "}
                {clinic.accreditation.validUntil}
              </p>
            </div>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-7 text-[0.66rem] leading-relaxed text-white/30 md:flex-row md:items-start md:justify-between">
          <p>
            © {year} Klinik CMC Medical Centre. Seluruh hak atas nama, logo, dan identitas klinik
            dimiliki pihak klinik.
          </p>
          <p className="max-w-md md:text-right">
            Model 3D pada bagian pembuka adalah representasi konseptual bangunan. Informasi layanan
            dapat berubah — mohon konfirmasi kepada pihak klinik.
          </p>
        </div>
      </div>
    </footer>
  );
}
