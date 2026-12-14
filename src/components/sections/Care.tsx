import { Layers } from "@/components/ui/Layers";
import { clinic, programs } from "@/config/site";

/**
 * BPJS dan program. Di layar lebar bab ini berpin: kata "BPJS" dan "Umum" bertemu
 * di tengah, lalu judul naik dan jalan ambulans tergambar (lib/journey/care.ts).
 * Teks kata raksasa hanya hiasan; judul sebenarnya tetap h2 di bawahnya.
 */
export function Care() {
  return (
    <section id="bpjs" className="care" data-anchor-vh="1.05">
      <i className="seam" aria-hidden="true" />
      <div className="care-stage">
        <Layers tone="dark" flip />
        <div className="care-ghost" aria-hidden="true">
          <span className="g-a">BPJS</span>
          <span className="g-b">Umum</span>
        </div>

        <div className="wrap care-grid">
          <div>
            <h2>Peserta BPJS dan pasien umum dilayani.</h2>
            <p>
              Pendaftaran keduanya dilakukan di meja resepsionis. Layanan yang ditanggung BPJS mengikuti ketentuan
              dan rujukan yang berlaku.
            </p>
          </div>

          <div className="care-programs">
            {programs.map((p) => (
              <article key={p.title} className="rule">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </article>
            ))}
            <a className="text-link" href={clinic.links.linktree} target="_blank" rel="noopener noreferrer">
              Tanyakan syarat dan ketersediaan program
            </a>
          </div>
        </div>

        {/* Jalan ambulans: dari wilayah sekitar menuju klinik. */}
        <div className="wrap care-road" aria-hidden="true">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" focusable="false">
            <path
              className="road-track"
              d="M0 92 C 140 92, 210 30, 380 44 S 640 108, 800 72 S 1050 16, 1200 34"
            />
            <path
              className="road-run"
              d="M0 92 C 140 92, 210 30, 380 44 S 640 108, 800 72 S 1050 16, 1200 34"
            />
          </svg>
          <span className="road-dot" />
          <span className="road-cap road-cap-a">Wilayah sekitar</span>
          <span className="road-cap road-cap-b">{clinic.shortName}</span>
        </div>
        <i className="shade" aria-hidden="true" />
      </div>
    </section>
  );
}
