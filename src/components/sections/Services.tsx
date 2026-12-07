import { services } from "@/config/site";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function Services() {
  return (
    <section id="layanan" className="section-pad relative bg-paper-2">
      <div className="container-lux">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Kolom kiri */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="eyebrow">
                  <span className="tabular-nums text-brass">02</span>
                  <span className="h-3 w-px bg-current opacity-25" />
                  <span>Layanan Kesehatan</span>
                </div>

                <h2 className="display-2 mt-7 text-navy">
                  Satu lokasi,
                  <br />
                  <span className="italic-accent">banyak</span> kebutuhan.
                </h2>

                <p className="lede mt-6 max-w-sm">
                  Layanan disusun untuk kebutuhan sehari-hari hingga kondisi yang memerlukan
                  penanganan lebih lanjut. Ketersediaan tenaga dan jadwal mengikuti ketentuan klinik.
                </p>

                <div className="mt-9 border-l border-brass/50 pl-5">
                  <p className="text-[0.8rem] leading-relaxed text-ink-soft">
                    Untuk kondisi darurat, datang langsung ke IGD yang beroperasi 24 jam. Untuk
                    layanan poli, konfirmasikan jadwal melalui kontak resmi klinik.
                  </p>
                </div>

                <a href="#kontak" className="btn btn-primary mt-9 w-full sm:w-auto">
                  Tanyakan layanan
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
              </Reveal>
            </div>
          </div>

          {/* Daftar layanan */}
          <div className="lg:col-span-8">
            <ul className="border-t border-line-strong">
              {services.map((service, i) => (
                <Reveal as="li" key={service.id} delay={Math.min(i * 35, 210)}>
                  <div className="group relative grid grid-cols-[2.2rem_1fr_auto] items-start gap-4 border-b border-line py-6 transition-colors duration-500 hover:bg-paper sm:gap-6 sm:py-7">
                    <span className="pt-1 font-display text-[0.72rem] tabular-nums text-ink-faint transition-colors duration-500 group-hover:text-brass">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div className="flex items-start gap-4">
                      <span className="mt-0.5 hidden h-10 w-10 shrink-0 place-items-center rounded-full border border-line-strong text-navy transition-all duration-500 group-hover:border-lime group-hover:bg-lime group-hover:text-navy-deep sm:grid">
                        <Icon name={service.icon as IconName} className="h-[1.1rem] w-[1.1rem]" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                          <h3 className="font-display text-[1.15rem] leading-tight text-navy sm:text-[1.28rem]">
                            {service.title}
                          </h3>
                          <span className="text-[0.58rem] uppercase tracking-[0.18em] text-ink-faint">
                            {service.group}
                          </span>
                        </div>
                        <p className="mt-2 max-w-xl text-[0.85rem] leading-relaxed text-ink-soft sm:text-[0.88rem]">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <span className="mt-1 grid h-8 w-8 place-items-center rounded-full text-ink-faint transition-all duration-500 group-hover:bg-navy group-hover:text-white">
                      <Icon name="arrow" className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Reveal>
              ))}
            </ul>

            <p className="mt-6 max-w-2xl text-[0.72rem] leading-relaxed text-ink-faint">
              Daftar layanan disusun dari informasi publik mengenai Klinik CMC Medical Centre. Jenis
              pemeriksaan, ketersediaan dokter spesialis, dan jadwal dapat berubah — mohon
              dikonfirmasi kepada pihak klinik.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
