import { clinic } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { asset } from "@/lib/asset";

export function About() {
  return (
    <section id="tentang" className="section-pad relative overflow-hidden bg-paper">
      <div className="container-cmc">
        <Reveal>
          <SectionHeading
            index="01"
            label="Tentang Klinik"
            title={
              <>
                Pelayanan kesehatan yang
                <br className="hidden sm:block" /> dekat dengan masyarakat.
              </>
            }
            description="Berada di Desa Jalatrang, Kecamatan Cipaku, Kabupaten Ciamis — hadir untuk melayani kebutuhan kesehatan warga sekitar dengan alur yang jelas dan tenang."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* Narasi */}
          <Reveal className="lg:col-span-5" delay={80}>
            <div className="space-y-5 text-[0.95rem] leading-[1.75] text-ink-soft md:text-base">
              <p>
                <strong className="font-semibold text-navy">Klinik CMC Medical Centre</strong> adalah
                fasilitas pelayanan kesehatan yang berlokasi di wilayah Desa Jalatrang. Layanan yang
                tersedia mencakup pemeriksaan dokter umum, rawat jalan, rawat inap, instalasi gawat
                darurat 24 jam, layanan kesehatan ibu dan anak, laboratorium, serta instalasi farmasi.
              </p>
              <p>
                Kami memahami bahwa datang ke fasilitas kesehatan sering kali diawali rasa khawatir.
                Karena itu, pelayanan diarahkan agar pasien dan keluarga memahami setiap langkah:
                dari pendaftaran, pemeriksaan awal, konsultasi dokter, hingga pengambilan obat dan
                jadwal kontrol.
              </p>
              <p>
                Dengan motto <em className="not-italic font-semibold text-navy">“Be Healthy With Us”</em>,
                klinik berupaya menjadi tempat yang mudah dijangkau, ramah, dan terpercaya bagi
                masyarakat Ciamis dan sekitarnya.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {["IGD 24 Jam", "Rawat Inap", "Poli Umum", "Poli KIA", "Farmasi", "Laboratorium"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line bg-mist px-3 py-1.5 text-[0.7rem] font-medium text-ink-soft"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a href="#layanan" className="btn btn-outline mt-8 w-full sm:w-auto">
              Lihat layanan kesehatan
              <Icon name="arrow" className="h-4 w-4" />
            </a>
          </Reveal>

          {/* Visual + akreditasi */}
          <Reveal className="lg:col-span-7" delay={160}>
            <figure className="relative overflow-hidden rounded-[1.5rem] border border-line bg-mist">
              <div className="relative aspect-[16/11] w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={asset("/images/clinic/aerial.jpg")}
                  alt="Visualisasi 3D konseptual bangunan klinik dengan taman dan area parkir"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(14,35,64,0.72),transparent_55%)]" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                  <div>
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-lime-soft">
                      Visualisasi 3D
                    </p>
                    <p className="mt-1 max-w-xs text-[0.78rem] leading-snug text-white/85">
                      Representasi konseptual, bukan foto bangunan sebenarnya.
                    </p>
                  </div>
                  <span className="hidden shrink-0 rounded-full border border-white/25 px-3 py-1 text-[0.6rem] uppercase tracking-[0.14em] text-white/70 sm:block">
                    Ciamis · Jawa Barat
                  </span>
                </figcaption>
              </div>
            </figure>

            {/* Kartu akreditasi */}
            <div className="card mt-5 overflow-hidden">
              <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between md:p-6">
                <div className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime/15 text-lime-deep">
                    <Icon name="shield" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-soft/60">
                      Akreditasi · LASKESI
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-navy">
                      Status {clinic.accreditation.status}
                    </p>
                    <p className="mt-0.5 text-[0.75rem] text-ink-soft">
                      Kode Fasyankes {clinic.accreditation.code} · berlaku hingga{" "}
                      {clinic.accreditation.validUntil}
                    </p>
                  </div>
                </div>
                <a
                  href={clinic.accreditation.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[0.72rem] font-semibold text-blue hover:text-navy"
                >
                  Sumber LASKESI
                  <Icon name="arrow" className="h-3.5 w-3.5" />
                </a>
              </div>
              <div className="flex gap-2.5 border-t border-line bg-mist px-5 py-3 md:px-6">
                <Icon name="info" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-soft/50" />
                <p className="text-[0.7rem] leading-relaxed text-ink-soft/75">
                  Data akreditasi tercatat pada publikasi hasil akreditasi LASKESI. Mohon konfirmasi
                  status terkini kepada pihak klinik sebelum digunakan sebagai klaim resmi.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Statistik */}
        <Reveal className="mt-14 md:mt-20">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line md:grid-cols-4">
            {clinic.stats.map((stat) => (
              <div key={stat.label} className="bg-paper p-5 md:p-7">
                <p className="font-display text-2xl font-bold tracking-tight text-navy md:text-4xl">
                  {stat.value}
                  <span className="text-lime-deep">{stat.unit}</span>
                </p>
                <p className="mt-2 text-[0.72rem] leading-snug text-ink-soft/80 md:text-[0.8rem]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
