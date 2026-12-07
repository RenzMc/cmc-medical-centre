import { facilities } from "@/config/site";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { MedicalShowcase } from "@/components/3d/MedicalShowcase";

export function Facilities() {
  return (
    <section id="fasilitas" className="relative overflow-hidden bg-navy py-20 text-white md:py-28 lg:py-32">
      {/* Latar dekoratif */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_85%_0%,rgba(38,117,185,0.35),transparent_60%)]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-[28rem] w-[28rem] rounded-full bg-lime/10 blur-[100px]" />

      <div className="container-cmc relative">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="num-label text-lime">03</span>
            <span className="h-px w-8 bg-white/20" />
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/55">
              Fasilitas
            </span>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
            <h2 className="display-lg md:col-span-7">
              Ruang yang mendukung
              <br className="hidden sm:block" /> proses penyembuhan.
            </h2>
            <p className="lede text-white/65 md:col-span-5 md:pb-1.5">
              Fasilitas klinik dirancang untuk kebutuhan pemeriksaan, perawatan, dan penunjang
              diagnosis — dalam satu alur yang mudah dipahami pasien.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Daftar fasilitas */}
          <div className="lg:col-span-5">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {facilities.map((facility, i) => (
                <Reveal as="li" key={facility.id} delay={i * 50}>
                  <div className="group flex items-start gap-4 py-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/[0.06] text-lime transition-colors group-hover:border-lime/40 group-hover:bg-lime/10">
                      <Icon name={facility.icon as IconName} className="h-[1.1rem] w-[1.1rem]" />
                    </span>
                    <div>
                      <h3 className="font-display text-[0.98rem] font-semibold tracking-tight text-white">
                        {facility.title}
                      </h3>
                      <p className="mt-1 text-[0.82rem] leading-relaxed text-white/55">
                        {facility.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4">
              <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
              <p className="text-[0.72rem] leading-relaxed text-white/55">
                Ketersediaan ruang dan peralatan dapat berbeda pada waktu tertentu. Hubungi klinik
                untuk memastikan layanan yang Anda butuhkan.
              </p>
            </div>
          </div>

          {/* Showcase 3D */}
          <div className="lg:col-span-7">
            <Reveal delay={120}>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-2.5 backdrop-blur-sm md:p-3">
                <MedicalShowcase />
                <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-1 pt-3">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-white/45">
                    Scene 05 — Lingkungan Medis
                  </p>
                  <p className="text-[0.62rem] text-white/35">Model 3D konseptual · lisensi CC0</p>
                </div>
              </div>
            </Reveal>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { k: "Pemantauan", v: "Monitor pasien" },
                { k: "Tindakan", v: "Meja pemeriksaan" },
                { k: "Mobilitas", v: "Kursi roda" },
              ].map((item) => (
                <div key={item.k} className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3">
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-white/35">
                    {item.k}
                  </p>
                  <p className="mt-1 text-[0.75rem] font-medium text-white/80">{item.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
