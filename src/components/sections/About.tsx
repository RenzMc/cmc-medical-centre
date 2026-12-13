import { clinic } from "@/config/site";

/**
 * Bab "Ambang": halaman pertama setelah pintu.
 *
 * Panggungnya lengket, jadi kalimat besar berdiri diam sementara kata "Ciamis"
 * raksasa bergeser pelan di belakangnya — dua kecepatan dalam satu bidang.
 */
export function About() {
  const a = clinic.accreditation;
  return (
    <section
      id="tentang"
      className="about scene scene-about"
      data-scene="about"
      data-chapter="Ambang"
      data-atmo="#eef2f1"
      aria-labelledby="tentang-judul"
    >
      <div className="scene-stage">
        {/* Tirai ini menutup panggung hero yang masih terlihat di bawahnya. */}
        <div className="scene-veil" aria-hidden="true" />
        <p className="about-watermark" aria-hidden="true" data-parallax="-110">
          Ciamis
        </p>

        <div className="wrap about-grid" data-build>
          <div className="mask-block">
            <h2 id="tentang-judul" className="about-statement">
              Pemeriksaan, perawatan, dan penanganan darurat dalam satu klinik yang dekat dengan warga Ciamis.
            </h2>
          </div>

          <aside className="about-accred" data-fade>
            <p className="about-status">Akreditasi {a.status}</p>
            <p>
              {a.body}, kode fasyankes {a.code}. Berlaku hingga {a.validUntil}.
            </p>
            <a className="text-link" href={a.source} target="_blank" rel="noopener noreferrer">
              Lihat publikasi {a.body}
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
