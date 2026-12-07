import { services } from "@/config/site";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function Services() {
  return (
    <section id="layanan" className="section-pad relative bg-mist">
      <div className="container-cmc">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Kolom kiri */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="num-label">02</span>
                  <span className="h-px w-8 bg-line" />
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/70">
                    Layanan Kesehatan
                  </span>
                </div>
                <h2 className="display-lg mt-6 text-navy">
                  Satu lokasi,
                  <br />
                  banyak kebutuhan.
                </h2>
                <p className="lede mt-5 max-w-md">
                  Layanan disusun untuk kebutuhan sehari-hari hingga kondisi yang memerlukan
                  penanganan lebih lanjut. Ketersediaan tenaga dan jadwal mengikuti ketentuan klinik.
                </p>

                <div className="mt-8 rounded-2xl border border-line bg-paper p-5">
                  <div className="flex items-start gap-3">
                    <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                    <p className="text-[0.78rem] leading-relaxed text-ink-soft">
                      Untuk kondisi darurat, datang langsung ke IGD yang beroperasi 24 jam. Untuk
                      layanan poli, konfirmasikan jadwal melalui kontak resmi klinik.
                    </p>
                  </div>
                </div>

                <a href="#kontak" className="btn btn-primary mt-6 w-full sm:w-auto">
                  Tanyakan layanan
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
              </Reveal>
            </div>
          </div>

          {/* Daftar layanan */}
          <div className="lg:col-span-8">
            <ul className="border-t border-line">
              {services.map((service, i) => (
                <Reveal as="li" key={service.id} delay={Math.min(i * 40, 240)}>
                  <div className="group relative grid grid-cols-[auto_1fr] items-start gap-4 border-b border-line py-5 transition-colors hover:bg-paper/70 sm:gap-6 sm:py-6 md:grid-cols-[auto_1fr_auto]">
                    <span className="mt-1 font-display text-[0.7rem] font-semibold tabular-nums text-ink-soft/40 transition-colors group-hover:text-lime-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <div className="flex items-start gap-4">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-paper text-navy transition-all duration-300 group-hover:border-lime/40 group-hover:bg-lime/10 group-hover:text-lime-deep">
                        <Icon name={service.icon as IconName} className="h-[1.15rem] w-[1.15rem]" />
                      </span>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-display text-[1.02rem] font-bold tracking-tight text-navy sm:text-[1.1rem]">
                            {service.title}
                          </h3>
                          <span className="rounded-full bg-paper px-2 py-0.5 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-ink-soft/55 ring-1 ring-inset ring-line">
                            {service.group}
                          </span>
                        </div>
                        <p className="mt-2 max-w-xl text-[0.85rem] leading-relaxed text-ink-soft/90 sm:text-[0.9rem]">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <span className="mt-2 hidden h-8 w-8 place-items-center rounded-full border border-line text-ink-soft/40 transition-all duration-300 group-hover:border-navy group-hover:bg-navy group-hover:text-white md:grid">
                      <Icon name="arrow" className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Reveal>
              ))}
            </ul>

            <p className="mt-5 text-[0.72rem] leading-relaxed text-ink-soft/60">
              Daftar layanan disusun dari informasi publik mengenai Klinik CMC Medical Centre.
              Jenis pemeriksaan, ketersediaan dokter spesialis, dan jadwal dapat berubah — mohon
              dikonfirmasi kepada pihak klinik.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
