import { clinic, navLinks } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-line bg-paper">
      <div className="container-cmc py-14 md:py-20">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-[0.7rem] bg-navy text-white">
                <span className="absolute inset-x-0 bottom-0 h-1 bg-lime" />
                <span className="font-display text-[0.68rem] font-extrabold">CMC</span>
              </span>
              <div className="leading-none">
                <p className="font-display text-base font-bold tracking-tight text-navy">
                  Klinik CMC Medical Centre
                </p>
                <p className="mt-1.5 text-[0.58rem] font-medium uppercase tracking-[0.22em] text-ink-soft/60">
                  {clinic.motto}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-[0.82rem] leading-relaxed text-ink-soft/80">
              Fasilitas pelayanan kesehatan di Desa Jalatrang, Kecamatan Cipaku, Kabupaten Ciamis,
              Jawa Barat. Melayani pasien umum dan peserta BPJS Kesehatan.
            </p>

            <div className="mt-5 flex items-center gap-2">
              <a
                href={clinic.links.linktree}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp resmi klinik"
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-navy hover:bg-navy hover:text-white"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
              </a>
              <a
                href={clinic.links.linktree}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram klinik"
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-navy hover:bg-navy hover:text-white"
              >
                <Icon name="instagram" className="h-4 w-4" />
              </a>
              <a
                href={clinic.links.linktree}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok klinik"
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-navy hover:bg-navy hover:text-white"
              >
                <Icon name="tiktok" className="h-4 w-4" />
              </a>
              <a
                href={clinic.links.maps}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lokasi klinik di Google Maps"
                className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-navy hover:bg-navy hover:text-white"
              >
                <Icon name="pin" className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigasi */}
          <div className="md:col-span-3">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-soft/45">
              Navigasi
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.82rem] text-ink-soft transition-colors hover:text-navy"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#alur"
                  className="text-[0.82rem] text-ink-soft transition-colors hover:text-navy"
                >
                  Alur Kunjungan
                </a>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div className="md:col-span-4">
            <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-soft/45">
              Kunjungi
            </p>
            <address className="mt-4 not-italic text-[0.82rem] leading-relaxed text-ink-soft">
              {clinic.address.street}
              <br />
              {clinic.address.district}
              <br />
              {clinic.address.regency}, {clinic.address.province}
            </address>

            <div className="mt-5 rounded-xl border border-line bg-mist p-4">
              <div className="flex items-center gap-2">
                <Icon name="shield" className="h-4 w-4 text-lime-deep" />
                <p className="text-[0.7rem] font-semibold text-navy">
                  Akreditasi {clinic.accreditation.status}
                </p>
              </div>
              <p className="mt-1.5 text-[0.68rem] leading-relaxed text-ink-soft/65">
                LASKESI · Kode {clinic.accreditation.code} · berlaku hingga{" "}
                {clinic.accreditation.validUntil}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-line pt-6">
          <div className="flex flex-col gap-3 text-[0.68rem] leading-relaxed text-ink-soft/50 md:flex-row md:items-start md:justify-between">
            <p>
              © {year} Klinik CMC Medical Centre. Seluruh hak atas nama, logo, dan identitas klinik
              dimiliki pihak klinik.
            </p>
            <p className="max-w-md md:text-right">
              Model 3D pada situs ini adalah aset berlisensi CC0 dan merupakan representasi
              konseptual, bukan foto bangunan sebenarnya. Informasi layanan dapat berubah — mohon
              konfirmasi kepada pihak klinik.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
