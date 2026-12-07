import { clinic } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Parallax } from "@/components/ui/Parallax";

export function Location() {
  return (
    <section id="lokasi" className="section-pad relative bg-paper">
      <div className="container-lux">
        <Reveal>
          <SectionHeading
            index="07"
            label="Lokasi"
            title={
              <>
                Mudah ditemukan, mudah <span className="italic-accent">dijangkau.</span>
              </>
            }
            description="Berlokasi di Desa Jalatrang, Kecamatan Cipaku, Kabupaten Ciamis — dekat dengan pusat pemerintahan desa."
          />
        </Reveal>

        <Reveal className="mt-14 md:mt-16" delay={80}>
          <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-mist">
            <div className="relative h-[26rem] w-full sm:h-[30rem] lg:h-[36rem]">
              <Parallax speed={7} scale={1.1} className="absolute inset-0">
                <iframe
                  title="Peta lokasi Klinik CMC Medical Centre di Desa Jalatrang, Cipaku, Ciamis"
                  src={clinic.links.mapsEmbed}
                  className="h-full w-full grayscale-[35%] contrast-[1.02]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </Parallax>

              {/* Kartu alamat */}
              <div className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-8 sm:left-8 sm:w-[23rem]">
                <div className="pointer-events-auto rounded-2xl border border-line bg-white/95 p-6 shadow-[var(--shadow-lift)] backdrop-blur-md md:p-7">
                  <div className="flex items-start gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime/15 text-lime-deep">
                      <Icon name="pin" className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="micro-label">Alamat</p>
                      <p className="mt-1.5 font-display text-[1rem] leading-snug text-navy">
                        {clinic.name}
                      </p>
                      <p className="mt-2 text-[0.78rem] leading-relaxed text-ink-soft">
                        {clinic.address.street}
                        <br />
                        {clinic.address.district}, {clinic.address.regency}
                        <br />
                        {clinic.address.province}
                      </p>
                    </div>
                  </div>

                  <a
                    href={clinic.links.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary mt-6 w-full text-[0.78rem]"
                  >
                    Buka di Google Maps
                    <Icon name="arrow" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Penanda sekitar */}
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {clinic.landmarks.map((landmark, i) => (
            <Reveal key={landmark} delay={i * 70}>
              <div className="flex h-full items-start gap-4 border-t border-line-strong pt-4">
                <span className="font-display text-[0.72rem] tabular-nums text-brass">
                  0{i + 1}
                </span>
                <p className="text-[0.82rem] leading-relaxed text-ink-soft">{landmark}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 max-w-2xl text-[0.7rem] leading-relaxed text-ink-faint">
          Penanda lokasi disusun dari publikasi desa dan informasi publik lainnya. Titik peta dapat
          berbeda sedikit dari posisi gerbang masuk — gunakan tautan Google Maps untuk navigasi.
        </p>
      </div>
    </section>
  );
}
