import { bpjsInfo, programs } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function Bpjs() {
  return (
    <section id="bpjs" className="section-pad relative overflow-hidden bg-paper">
      <div className="container-cmc">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Panel kiri */}
          <Reveal className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-[linear-gradient(150deg,#17365d_0%,#0e2340_100%)] p-7 text-white md:p-9">
              <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-lime/15 blur-3xl" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-[linear-gradient(to_top,rgba(128,195,66,0.12),transparent)]" />

              <div className="relative">
                <div className="flex items-center gap-3">
                  <span className="num-label text-lime">04</span>
                  <span className="h-px w-8 bg-white/20" />
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/55">
                    Jaminan Kesehatan
                  </span>
                </div>

                <h2 className="display-md mt-6">
                  Peserta BPJS
                  <br />
                  &amp; pasien umum.
                </h2>

                <p className="mt-4 text-[0.88rem] leading-relaxed text-white/65">{bpjsInfo.body}</p>

                <div className="mt-7 space-y-3">
                  {bpjsInfo.points.map((point) => (
                    <div key={point} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime/20 text-lime">
                        <Icon name="check" className="h-3 w-3" />
                      </span>
                      <p className="text-[0.8rem] leading-relaxed text-white/70">{point}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.05] p-4">
                  <p className="text-[0.68rem] leading-relaxed text-white/50">
                    {bpjsInfo.disclaimer}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Panel kanan: program */}
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="flex items-center gap-3">
                <span className="num-label">05</span>
                <span className="h-px w-8 bg-line" />
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/70">
                  Program Unggulan
                </span>
              </div>
              <h2 className="display-lg mt-6 text-navy">
                Kepedulian yang
                <br className="hidden sm:block" /> bisa diakses.
              </h2>
              <p className="lede mt-5 max-w-xl">
                Dua program yang kami hadirkan untuk membantu masyarakat menjangkau layanan
                kesehatan dengan lebih mudah.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {programs.map((program, i) => (
                <Reveal key={program.id} delay={120 + i * 80}>
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-line bg-mist p-6 transition-all duration-500 hover:-translate-y-1 hover:border-lime/40 hover:bg-paper hover:shadow-lift">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full bg-paper px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-ink-soft/60 ring-1 ring-inset ring-line">
                      <span className="h-1 w-1 rounded-full bg-lime" />
                      {program.tag}
                    </span>

                    <span className="mt-5 grid h-11 w-11 place-items-center rounded-xl bg-navy text-white transition-colors group-hover:bg-lime group-hover:text-navy-deep">
                      <Icon
                        name={program.id === "ambulans" ? "ambulance" : "care"}
                        className="h-5 w-5"
                      />
                    </span>

                    <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-navy">
                      {program.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[0.85rem] leading-relaxed text-ink-soft/90">
                      {program.description}
                    </p>
                    <p className="mt-4 border-t border-line pt-3 text-[0.68rem] leading-relaxed text-ink-soft/55">
                      {program.note}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={260}>
              <div className="mt-6 flex flex-col gap-4 rounded-[1.25rem] border border-line bg-paper p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                  <p className="max-w-md text-[0.75rem] leading-relaxed text-ink-soft/75">
                    Informasi program bersumber dari publikasi publik. Kuota, jadwal, dan cakupan
                    layanan dapat berubah — konfirmasikan kepada pihak klinik.
                  </p>
                </div>
                <a
                  href="#kontak"
                  className="inline-flex shrink-0 items-center gap-1.5 text-[0.75rem] font-semibold text-navy hover:text-blue"
                >
                  Tanya program
                  <Icon name="arrow" className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
