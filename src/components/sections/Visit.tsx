import { clinic, serviceHours, visitFlow } from "@/config/site";

/**
 * Bab "Kunjungan".
 *
 * Sengaja tidak dipaku. Setelah tiga panggung lengket berturut-turut, bagian
 * yang mengalir biasa memberi napas — dan membuat panggung berikutnya terasa
 * kembali sinematik. Kedalamannya datang dari garis yang tumbuh dan peta yang
 * membuka dari bingkainya.
 */
export function Visit() {
  const { address } = clinic;
  return (
    <section
      id="kunjungan"
      className="visit scene scene-visit"
      data-scene="visit"
      data-chapter="Kunjungan"
      data-atmo="#f4f6f4"
      aria-labelledby="kunjungan-judul"
    >
      <div className="scene-stage">
        <div className="wrap">
          <header className="head" data-build>
            <div className="mask-block">
              <h2 id="kunjungan-judul">Merencanakan kunjungan</h2>
            </div>
            <p data-fade>
              Untuk kondisi darurat, langsung datang ke IGD. Untuk keperluan lain, ikuti alur berikut.
            </p>
          </header>

          <ol className="flow">
            {visitFlow.map((step) => (
              <li key={step.title} className="rule" data-rule>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>

          <div className="place">
            <div className="place-info">
              <h3>Jam layanan</h3>
              <dl className="hours">
                {serviceHours.map((row) => (
                  <div key={row.label} className="rule rule-b" data-rule>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>

              <h3>Alamat</h3>
              <address>
                {address.street}
                <br />
                {address.district}, {address.regency}, {address.province}
              </address>
              <ul>
                {clinic.landmarks.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>

              <a
                className="btn btn-solid"
                data-magnetic
                href={clinic.links.maps}
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka di Google Maps
              </a>
            </div>

            <div className="place-map" data-clip>
              <iframe
                title="Peta lokasi Klinik CMC Medical Centre"
                src={clinic.links.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
