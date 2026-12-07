import { clinic } from "@/config/site";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function Location() {
  return (
    <section id="lokasi" className="section-pad relative bg-paper">
      <div className="container-cmc">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="num-label">07</span>
            <span className="h-px w-8 bg-line" />
            <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-ink-soft/70">
              Lokasi
            </span>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
            <h2 className="display-lg text-navy md:col-span-7">
              Mudah ditemukan,
              <br className="hidden sm:block" /> mudah dijangkau.
            </h2>
            <p className="lede md:col-span-5 md:pb-1.5">
              Berlokasi di Desa Jalatrang, Kecamatan Cipaku, Kabupaten Ciamis — dekat dengan pusat
              pemerintahan desa.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-10 md:mt-14" delay={80}>
          <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-mist">
            <div className="relative h-[24rem] w-full sm:h-[28rem] lg:h-[34rem]">
              <iframe
                title="Peta lokasi Klinik CMC Medical Centre di Desa Jalatrang, Cipaku, Ciamis"
                src={clinic.links.mapsEmbed}
                className="absolute inset-0 h-full w-full grayscale-[18%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

              {/* Kartu alamat */}
              <div className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-auto sm:bottom-6 sm:left-6 sm:w-[22rem]">
                <div className="pointer-events-auto rounded-2xl border border-line bg-white/95 p-5 shadow-lift backdrop-blur-md md:p-6">
                  <div className="flex items-start gap-3">
                    <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-lime/15 text-lime-deep">
                      <Icon name="pin" className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink-soft/55">
                        Alamat
                      </p>
                      <p className="mt-1 font-display text-[0.95rem] font-bold leading-snug text-navy">
                        {clinic.name}
                      </p>
                      <p className="mt-1 text-[0.78rem] leading-relaxed text-ink-soft">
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
                    className="btn btn-primary mt-5 w-full text-[0.8rem]"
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
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {clinic.landmarks.map((landmark, i) => (
            <Reveal key={landmark} delay={i * 70}>
              <div className="flex h-full items-start gap-3 rounded-xl border border-line bg-mist p-4">
                <span className="mt-0.5 font-display text-[0.65rem] font-bold tabular-nums text-lime-deep">
                  0{i + 1}
                </span>
                <p className="text-[0.8rem] leading-relaxed text-ink-soft/85">{landmark}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-4 text-[0.7rem] leading-relaxed text-ink-soft/55">
          Penanda lokasi disusun dari publikasi desa dan informasi publik lainnya. Titik peta dapat
          berbeda sedikit dari posisi gerbang masuk — gunakan tautan Google Maps untuk navigasi.
        </p>
      </div>
    </section>
  );
}
