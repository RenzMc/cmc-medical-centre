import { clinic } from "@/config/site";

export function About() {
  const a = clinic.accreditation;
  return (
    <section id="tentang" className="about">
      <div className="wrap about-grid">
        <h2 className="about-statement" data-reveal="wipe">
          Pemeriksaan, perawatan, dan penanganan darurat dalam satu klinik yang dekat dengan warga Ciamis.
        </h2>
        <div className="about-accred" data-reveal="up">
          <p className="about-status">Akreditasi {a.status}</p>
          <p>
            {a.body}, kode fasyankes {a.code}. Berlaku hingga {a.validUntil}.
          </p>
          <a className="text-link" href={a.source} target="_blank" rel="noopener noreferrer">
            Lihat publikasi {a.body}
          </a>
        </div>
      </div>
    </section>
  );
}
