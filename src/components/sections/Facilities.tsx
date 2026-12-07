import { facilities } from "@/config/site";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Parallax } from "@/components/ui/Parallax";

export function Facilities() {
  return (
    <section id="fasilitas" className="relative overflow-hidden bg-navy py-24 text-white md:py-32">
      {/* Cahaya lembut */}
      <Parallax
        speed={16}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_60%_at_80%_-10%,rgba(156,203,74,0.16),transparent_62%)]"
      />
      <Parallax
        speed={-22}
        className="pointer-events-none absolute -left-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-navy-soft/40 blur-[120px]"
      />

      <div className="container-lux relative">
        <Reveal>
          <SectionHeading
            tone="dark"
            index="03"
            label="Fasilitas"
            title={
              <>
                Ruang yang mendukung <span className="italic-accent">proses</span> penyembuhan.
              </>
            }
            description="Fasilitas klinik dirancang untuk kebutuhan pemeriksaan, perawatan, dan penunjang diagnosis — dalam satu alur yang mudah dipahami pasien."
          />
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility, i) => (
            <Reveal key={facility.id} delay={i * 60}>
              <article className="group relative h-full bg-navy p-7 transition-colors duration-500 hover:bg-navy-soft md:p-9">
                <div className="flex items-start justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-lime transition-colors duration-500 group-hover:border-lime/60 group-hover:bg-lime/10">
                    <Icon name={facility.icon as IconName} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-[0.72rem] tabular-nums text-white/25">
                    0{i + 1}
                  </span>
                </div>

                <h3 className="mt-7 font-display text-[1.2rem] leading-snug text-white">
                  {facility.title}
                </h3>
                <p className="mt-2.5 text-[0.84rem] leading-relaxed text-white/50">
                  {facility.description}
                </p>

                <span className="absolute inset-x-0 bottom-0 h-px w-0 bg-lime transition-all duration-700 group-hover:w-full" />
              </article>
            </Reveal>
          ))}
        </div>

        {/* Sorotan IGD */}
        <Reveal delay={120}>
          <div className="mt-10 flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm md:flex-row md:items-center md:justify-between md:p-9">
            <div className="flex items-start gap-5">
              <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime text-navy-deep">
                <span className="pulse-dot absolute inset-0 rounded-full bg-lime/40" />
                <Icon name="emergency" className="relative h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-[1.35rem] leading-tight text-white">
                  IGD buka 24 jam, setiap hari.
                </p>
                <p className="mt-1.5 max-w-md text-[0.82rem] leading-relaxed text-white/50">
                  Penanganan awal kondisi darurat dan stabilisasi sebelum rujukan, didukung tim
                  medis yang siaga sepanjang hari.
                </p>
              </div>
            </div>
            <a href="#kontak" className="btn btn-ghost shrink-0">
              Hubungi klinik
              <Icon name="arrow" className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
