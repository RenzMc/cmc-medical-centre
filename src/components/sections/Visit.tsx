import { clinic, serviceHours, visitFlow } from "@/config/site";

export function Visit() {
  const { address } = clinic;
  return (
    <section id="kunjungan" className="visit">
      <div className="wrap">
        <header className="head">
          <h2 data-reveal="wipe">Merencanakan kunjungan</h2>
          <p data-reveal="up">Untuk kondisi darurat, langsung datang ke IGD. Untuk keperluan lain, ikuti alur berikut.</p>
        </header>

        <ol className="flow" data-reveal="stagger">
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
            <dl className="hours" data-reveal="stagger">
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

            <a className="btn btn-solid" data-magnetic href={clinic.links.maps} target="_blank" rel="noopener noreferrer">
              Buka di Google Maps
            </a>
          </div>

          <div className="place-map" data-reveal="image">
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
    </section>
  );
}
