import { clinic } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { asset } from "@/lib/asset";

const tags = ["IGD 24 Jam", "Rawat Inap", "Poli Umum", "Poli KIA", "Farmasi", "Laboratorium"];

export function About() {
  return (
    <section id="tentang" className="section-pad relative overflow-hidden bg-paper">
      <div className="container-lux">
        <Reveal>
          <SectionHeading
            index="01"
            label="Tentang Klinik"
            title={
              <>
                Pelayanan kesehatan yang <span className="italic-accent">dekat</span> dengan
                masyarakat.
              </>
            }
            description="Berada di Desa Jalatrang, Kecamatan Cipaku, Kabupaten Ciamis — hadir untuk melayani kebutuhan kesehatan warga sekitar dengan alur yang jelas dan tenang."
          />
        </Reveal>

        <div className="mt-16 grid gap-12 md:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* Narasi */}
          <Reveal className="lg:col-span-5" delay={80}>
            <div className="body-text space-y-5">
              <p>
                <strong className="font-medium text-navy">Klinik CMC Medical Centre</strong> adalah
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
                Dengan motto{" "}
                <em className="font-display text-[1.05em] italic text-navy">
                  “{clinic.motto}”
                </em>
                , klinik berupaya menjadi tempat yang mudah dijangkau, ramah, dan terpercaya bagi
                masyarakat Ciamis dan sekitarnya.
              </p>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
              {tags.map((tag) => (
                <li key={tag} className="flex items-center gap-2 text-[0.78rem] text-ink-soft">
                  <span className="h-1 w-1 rounded-full bg-brass" />
                  {tag}
                </li>
              ))}
            </ul>

            <a href="#layanan" className="link-line mt-10">
              Lihat layanan kesehatan
              <Icon name="arrow" className="h-3.5 w-3.5" />
            </a>
          </Reveal>

          {/* Foto + akreditasi */}
          <Reveal className="lg:col-span-7" delay={160}>
            <figure className="group relative">
              <div className="relative overflow-hidden rounded-[1.75rem] bg-mist">
                <div className="relative aspect-[12/5] w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset("/images/clinic/facade.jpg")}
                    alt="Fasad Klinik CMC Medical Centre dengan panel hijau limau, rangka navy, dan kanopi hijau di atas pintu masuk"
                    className="h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(10,26,41,0.55),transparent_52%)]" />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-7">
                    <p className="max-w-[16rem] text-[0.72rem] leading-relaxed text-white/85">
                      Fasad klinik di Desa Jalatrang — panel limau, rangka navy, dan kanopi hijau.
                    </p>
                    <span className="hidden shrink-0 text-[0.6rem] uppercase tracking-[0.2em] text-white/60 sm:block">
                      Ciamis · Jawa Barat
                    </span>
                  </figcaption>
                </div>
              </div>

              {/* Kartu akreditasi menumpuk di sudut */}
              <div className="card-lux relative z-10 mx-4 -mt-10 p-5 md:mx-8 md:-mt-12 md:p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lime/15 text-lime-deep">
                      <Icon name="shield" className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="micro-label">Akreditasi · {clinic.accreditation.body}</p>
                      <p className="mt-1.5 font-display text-lg text-navy">
                        Status {clinic.accreditation.status}
                      </p>
                      <p className="mt-1 text-[0.75rem] text-ink-soft">
                        Kode Fasyankes {clinic.accreditation.code} · berlaku hingga{" "}
                        {clinic.accreditation.validUntil}
                      </p>
                    </div>
                  </div>
                  <a
                    href={clinic.accreditation.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-line shrink-0 text-[0.7rem]"
                  >
                    Sumber LASKESI
                    <Icon name="arrow" className="h-3 w-3" />
                  </a>
                </div>
                <p className="mt-4 border-t border-line pt-3 text-[0.68rem] leading-relaxed text-ink-faint">
                  Data tercatat pada publikasi hasil akreditasi LASKESI. Mohon konfirmasi status
                  terkini kepada pihak klinik sebelum digunakan sebagai klaim resmi.
                </p>
              </div>
            </figure>
          </Reveal>
        </div>

        {/* Statistik */}
        <Reveal className="mt-16 md:mt-24">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
            {clinic.stats.map((stat) => (
              <div key={stat.label} className="bg-paper p-6 md:p-8">
                <p className="font-display text-[1.9rem] font-light leading-none tracking-tight text-navy md:text-[2.6rem]">
                  {stat.value}
                  <span className="text-lime-deep">{stat.unit}</span>
                </p>
                <p className="mt-3 text-[0.7rem] uppercase tracking-[0.14em] text-ink-faint">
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
