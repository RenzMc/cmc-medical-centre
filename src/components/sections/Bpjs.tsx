import { bpjsInfo, programs } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Parallax } from "@/components/ui/Parallax";

export function Bpjs() {
  return (
    <section id="bpjs" className="section-pad relative overflow-hidden bg-paper">
      <div className="container-lux">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Panel BPJS */}
          <Reveal className="lg:col-span-5">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-[linear-gradient(155deg,#17364f_0%,#0a1a29_100%)] p-8 text-white md:p-10">
              <Parallax
                speed={-18}
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-lime/15 blur-3xl"
              />
              <Parallax
                speed={12}
                className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,rgba(156,203,74,0.10),transparent)]"
              />

              <div className="relative flex h-full flex-col">
                <div className="eyebrow eyebrow-light">
                  <span className="tabular-nums text-brass-soft">04</span>
                  <span className="h-3 w-px bg-current opacity-25" />
                  <span>Jaminan Kesehatan</span>
                </div>

                <h2 className="display-3 mt-7 text-white">
                  Peserta BPJS
                  <br />
                  <span className="italic-accent">&amp; pasien umum.</span>
                </h2>

                <p className="mt-5 text-[0.9rem] leading-relaxed text-white/60">{bpjsInfo.body}</p>

                <ul className="mt-8 space-y-4">
                  {bpjsInfo.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-lime/40 text-lime">
                        <Icon name="check" className="h-2.5 w-2.5" />
                      </span>
                      <p className="text-[0.82rem] leading-relaxed text-white/65">{point}</p>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-10">
                  <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-6">
                    <div className="flex items-center gap-3">
                      <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lime text-navy-deep">
                        <span className="pulse-dot absolute inset-0 rounded-full bg-lime/40" />
                        <Icon name="emergency" className="relative h-4 w-4" />
                      </span>
                      <p className="text-[0.8rem] leading-snug text-white/70">
                        IGD menerima peserta BPJS
                        <br />
                        dan pasien umum, 24 jam.
                      </p>
                    </div>
                    <a
                      href="#kontak"
                      className="group inline-flex items-center gap-1.5 text-[0.72rem] uppercase tracking-[0.14em] text-lime transition-colors hover:text-white"
                    >
                      Kontak
                      <Icon
                        name="arrow"
                        className="h-3 w-3 transition-transform duration-400 group-hover:translate-x-1"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Program */}
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="eyebrow">
                <span className="tabular-nums text-brass">05</span>
                <span className="h-3 w-px bg-current opacity-25" />
                <span>Program Unggulan</span>
              </div>
              <h2 className="display-2 mt-7 text-navy">
                Kepedulian yang <span className="italic-accent">bisa</span> diakses.
              </h2>
              <p className="lede mt-6 max-w-xl">
                Dua program yang kami hadirkan untuk membantu masyarakat menjangkau layanan
                kesehatan dengan lebih mudah.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {programs.map((program, i) => (
                <Reveal key={program.id} delay={120 + i * 80}>
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-line bg-paper-2 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brass/50 hover:bg-white hover:shadow-[var(--shadow-lift)]">
                    <div className="flex items-center justify-between">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-white transition-colors duration-500 group-hover:bg-lime group-hover:text-navy-deep">
                        <Icon
                          name={program.id === "ambulans" ? "ambulance" : "care"}
                          className="h-5 w-5"
                        />
                      </span>
                      <span className="text-[0.55rem] uppercase tracking-[0.2em] text-ink-faint">
                        {program.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 font-display text-[1.35rem] leading-tight text-navy">
                      {program.title}
                    </h3>
                    <p className="mt-3 flex-1 text-[0.85rem] leading-relaxed text-ink-soft">
                      {program.description}
                    </p>
                    <p className="mt-5 border-t border-line pt-4 text-[0.7rem] leading-relaxed text-ink-soft">
                      {program.note}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={260}>
              <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-line bg-paper-2 p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md text-[0.75rem] leading-relaxed text-ink-soft">
                  Khitan gratis dan antar-jemput ambulans tersedia sebagai bentuk kepedulian klinik
                  bagi masyarakat Desa Jalatrang dan sekitarnya.
                </p>
                <a href="#kontak" className="link-line shrink-0">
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
