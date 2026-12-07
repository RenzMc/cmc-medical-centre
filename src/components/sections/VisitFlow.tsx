import { serviceHours, visitFlow } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollLine } from "@/components/ui/Parallax";

export function VisitFlow() {
  return (
    <section id="alur" className="section-pad relative bg-paper-2">
      <div className="container-lux">
        <Reveal>
          <SectionHeading
            index="06"
            label="Alur Kunjungan"
            title={
              <>
                Tahu ke mana harus <span className="italic-accent">melangkah.</span>
              </>
            }
            description="Empat langkah sederhana dari kedatangan hingga tindak lanjut, agar kunjungan Anda berjalan lebih tenang."
          />
        </Reveal>

        {/* Langkah */}
        <div className="relative mt-16 md:mt-20">
          <div className="absolute inset-x-0 top-[1.4rem] hidden h-px bg-line-strong/60 md:block">
            <ScrollLine className="h-px w-full bg-brass" />
          </div>
          <ol className="grid gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-8">
            {visitFlow.map((step, i) => (
              <Reveal as="li" key={step.step} delay={i * 90} className="relative">
                <div className="flex items-center gap-3 md:block">
                  <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-line-strong bg-paper font-display text-[0.72rem] tabular-nums text-navy">
                    {step.step}
                  </span>
                  <span className="h-px flex-1 bg-line-strong md:hidden" />
                </div>
                <h3 className="mt-5 font-display text-[1.2rem] leading-tight text-navy">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[0.85rem] leading-relaxed text-ink-soft">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Jam layanan */}
        <Reveal className="mt-16 md:mt-24">
          <div className="grid overflow-hidden rounded-[1.75rem] border border-line bg-paper md:grid-cols-12">
            <div className="flex flex-col justify-between gap-8 border-b border-line p-8 md:col-span-4 md:border-b-0 md:border-r md:p-10">
              <div>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white">
                  <Icon name="clock" className="h-5 w-5" />
                </span>
                <h3 className="mt-6 font-display text-[1.5rem] leading-tight text-navy">
                  Jam layanan
                </h3>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-soft">
                  IGD beroperasi penuh 24 jam. Layanan poli buka setiap hari untuk pasien umum dan
                  peserta BPJS.
                </p>
              </div>
              <p className="text-[0.68rem] leading-relaxed text-ink-faint">
                IGD melayani setiap saat, termasuk hari libur dan malam hari.
              </p>
            </div>

            <dl className="md:col-span-8">
              {serviceHours.map((row, i) => (
                <div
                  key={row.label}
                  className={`flex flex-col gap-1.5 px-8 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8 md:px-10 ${
                    i !== serviceHours.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-ink-faint">
                    {row.label}
                  </dt>
                  <dd className="text-[0.88rem] text-navy sm:text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
