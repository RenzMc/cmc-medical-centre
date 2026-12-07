import { serviceHours, visitFlow } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function VisitFlow() {
  return (
    <section id="alur" className="section-pad relative bg-mist">
      <div className="container-cmc">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="num-label">06</span>
            <span className="h-px w-8 bg-line" />
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/70">
              Alur Kunjungan
            </span>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
            <h2 className="display-lg text-navy md:col-span-7">
              Tahu ke mana
              <br className="hidden sm:block" /> harus melangkah.
            </h2>
            <p className="lede md:col-span-5 md:pb-1.5">
              Empat langkah sederhana dari kedatangan hingga tindak lanjut, agar kunjungan Anda
              berjalan lebih tenang.
            </p>
          </div>
        </Reveal>

        {/* Langkah */}
        <div className="relative mt-12 md:mt-16">
          <div className="absolute left-0 right-0 top-[1.15rem] hidden h-px bg-line md:block" />
          <ol className="grid gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
            {visitFlow.map((step, i) => (
              <Reveal as="li" key={step.step} delay={i * 90} className="relative">
                <div className="flex items-center gap-3 md:block">
                  <span className="relative z-10 grid h-9 w-9 place-items-center rounded-full border border-line bg-paper font-display text-[0.65rem] font-bold text-navy">
                    {step.step}
                  </span>
                  <span className="h-px flex-1 bg-line md:hidden" />
                </div>
                <h3 className="mt-4 font-display text-[1.05rem] font-bold tracking-tight text-navy">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-soft/85">{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>

        {/* Jam layanan */}
        <Reveal className="mt-14 md:mt-20">
          <div className="grid overflow-hidden rounded-[1.5rem] border border-line bg-paper md:grid-cols-12">
            <div className="flex flex-col justify-between gap-6 border-b border-line p-6 md:col-span-4 md:border-b-0 md:border-r md:p-8">
              <div>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy text-white">
                  <Icon name="clock" className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-navy">
                  Jam layanan
                </h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-soft/80">
                  IGD beroperasi penuh 24 jam. Layanan poli mengikuti jadwal yang ditetapkan klinik.
                </p>
              </div>
              <p className="text-[0.68rem] leading-relaxed text-ink-soft/50">
                Jadwal dapat berubah pada hari libur atau keadaan tertentu.
              </p>
            </div>

            <dl className="md:col-span-8">
              {serviceHours.map((row, i) => (
                <div
                  key={row.label}
                  className={`flex flex-col gap-1 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 md:px-8 ${
                    i !== serviceHours.length - 1 ? "border-b border-line" : ""
                  }`}
                >
                  <dt className="text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-ink-soft/60">
                    {row.label}
                  </dt>
                  <dd className="text-[0.88rem] font-medium text-navy sm:text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
