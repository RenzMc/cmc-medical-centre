import { Layers } from "@/components/ui/Layers";
import { clinic } from "@/config/site";
import { asset } from "@/lib/asset";

/**
 * Tentang. Di layar lebar, panggung ini melanjutkan hero: foto resepsionis yang
 * sama menyusut dari layar penuh menjadi jendela di kolom kanan (lihat lib/journey/about.ts).
 * Di layar sempit atau reduced motion, ia hanyalah bagian biasa dengan satu foto.
 */
export function About() {
  const a = clinic.accreditation;
  const [tagA, tagB] = clinic.tagline.split(", ");
  return (
    <section id="tentang" className="about" data-anchor-vh="1">
      <div className="about-stage">
        <Layers word="Tentang" flip />
        <figure className="about-plate">
          <img
            src={asset("/images/interior/resepsionis.webp")}
            alt="Ilustrasi area resepsionis dan ruang tunggu dengan dinding hijau lime dan lorong menuju ruang periksa"
            width={1600}
            height={1067}
            loading="lazy"
          />
          {/* Penutup hero, identik dengan bingkai terakhirnya, agar peralihan tak terlihat. */}
          <div className="hero-inside about-tag" aria-hidden="true">
            <div className="wrap">
              <p className="hero-inside-title">
                <span className="hero-inside-line">
                  <span>{tagA},</span>
                </span>
                <span className="hero-inside-line">
                  <span>{tagB}</span>
                </span>
              </p>
              <p className="hero-inside-note">Gambar interior adalah ilustrasi.</p>
            </div>
          </div>
        </figure>

        <div className="wrap about-grid">
          <div className="about-copy">
            <h2 className="about-statement">
              Pemeriksaan, perawatan, dan penanganan darurat dalam satu klinik yang dekat dengan warga Ciamis.
            </h2>
            <div className="about-accred">
              <p className="about-status">Akreditasi {a.status}</p>
              <p>
                {a.body}, kode fasyankes {a.code}. Berlaku hingga {a.validUntil}.
              </p>
              <a className="text-link" href={a.source} target="_blank" rel="noopener noreferrer">
                Lihat publikasi {a.body}
              </a>
            </div>
          </div>
          <div className="about-slot" aria-hidden="true">
            <i className="about-pillar" />
            <i className="about-rule" />
          </div>
        </div>
        <i className="shade" aria-hidden="true" />
      </div>
    </section>
  );
}
