import { clinic } from "@/config/site";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

const channels: { icon: IconName; label: string; value: string; href: string; note: string }[] = [
  {
    icon: "whatsapp",
    label: "WhatsApp",
    value: "Chat melalui tautan resmi",
    href: clinic.links.linktree,
    note: "Tautan menuju kumpulan kontak resmi klinik.",
  },
  {
    icon: "instagram",
    label: "Instagram",
    value: "@klinikcmcmedicalcentre",
    href: clinic.links.linktree,
    note: "Informasi dan aktivitas terbaru klinik.",
  },
  {
    icon: "tiktok",
    label: "TikTok",
    value: "Klinik CMC Medical Centre",
    href: clinic.links.linktree,
    note: "Konten edukasi dan kegiatan klinik.",
  },
  {
    icon: "map",
    label: "Lokasi",
    value: "Jalatrang, Cipaku, Ciamis",
    href: clinic.links.maps,
    note: "Navigasi langsung ke titik lokasi.",
  },
];

export function Contact() {
  return (
    <section id="kontak" className="relative overflow-hidden bg-[#0b1d33] py-20 text-white md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_20%_0%,rgba(38,117,185,0.28),transparent_55%)]" />
      <div className="pointer-events-none absolute -right-20 top-1/3 h-[26rem] w-[26rem] rounded-full bg-lime/10 blur-[110px]" />

      <div className="container-cmc relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="num-label text-lime">08</span>
              <span className="h-px w-8 bg-white/20" />
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/55">
                Kontak
              </span>
            </div>

            <h2 className="display-lg mt-6">
              Mari mulai dari
              <br />
              satu percakapan.
            </h2>

            <p className="mt-5 max-w-md text-[0.95rem] leading-relaxed text-white/60">
              Punya pertanyaan tentang layanan, jadwal poli, program khitan, atau ambulans?
              Hubungi kami melalui kanal resmi di bawah ini.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={clinic.links.linktree}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-lime w-full sm:w-auto"
              >
                <Icon name="whatsapp" className="h-4 w-4" />
                Hubungi Kami
              </a>
              <a
                href={clinic.links.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost w-full sm:w-auto"
              >
                <Icon name="pin" className="h-4 w-4" />
                Lihat Lokasi
              </a>
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
              <p className="text-[0.72rem] leading-relaxed text-white/50">{clinic.contactNote}</p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-white/35">
                Alamat
              </p>
              <p className="mt-2 text-[0.85rem] leading-relaxed text-white/70">
                {clinic.address.street}
                <br />
                {clinic.address.district}, {clinic.address.regency}, {clinic.address.province}
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <div className="grid gap-3 sm:grid-cols-2">
              {channels.map((channel, i) => (
                <Reveal key={channel.label} delay={i * 70}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-400 hover:-translate-y-1 hover:border-lime/35 hover:bg-white/[0.07]"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/[0.07] text-lime transition-colors group-hover:bg-lime group-hover:text-navy-deep">
                      <Icon name={channel.icon} className="h-[1.1rem] w-[1.1rem]" />
                    </span>
                    <p className="mt-4 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-white/35">
                      {channel.label}
                    </p>
                    <p className="mt-1 font-display text-[0.95rem] font-semibold leading-snug text-white">
                      {channel.value}
                    </p>
                    <p className="mt-2 flex-1 text-[0.7rem] leading-relaxed text-white/40">
                      {channel.note}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[0.7rem] font-semibold text-lime/80">
                      Buka
                      <Icon name="arrow" className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>

            <Reveal delay={300}>
              <div className="mt-4 rounded-2xl border border-lime/20 bg-lime/[0.07] p-5">
                <div className="flex items-start gap-3">
                  <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime/15 text-lime">
                    <Icon name="emergency" className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-display text-[0.95rem] font-bold text-white">
                      Kondisi darurat?
                    </p>
                    <p className="mt-1 text-[0.75rem] leading-relaxed text-white/55">
                      Datang langsung ke IGD klinik yang beroperasi 24 jam. Untuk kondisi yang
                      mengancam nyawa, hubungi layanan gawat darurat terdekat.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
