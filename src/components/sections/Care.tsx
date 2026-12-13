import { clinic, programs } from "@/config/site";

/**
 * Bab "Malam": klinik tidak tidur.
 *
 * Angka 24 berdiri raksasa dan nyaris tak terlihat di kanan bawah, bergerak
 * berlawanan arah dengan cahaya lime di kiri atas. Dua lapisan itu memberi
 * kedalaman pada latar yang seluruhnya gelap.
 */
export function Care() {
  return (
    <section
      id="bpjs"
      className="care scene scene-care"
      data-scene="care"
      data-chapter="Malam"
      data-atmo="#081b30"
      aria-labelledby="bpjs-judul"
    >
      <div className="scene-stage">
        <div className="care-glow" aria-hidden="true" data-parallax="130" />
        <p className="care-mark" aria-hidden="true" data-parallax="-170">
          24
        </p>

        <div className="wrap care-grid" data-build>
          <div>
            <div className="mask-block">
              <h2 id="bpjs-judul">Peserta BPJS dan pasien umum dilayani.</h2>
            </div>
            <p className="care-lede" data-fade>
              Pendaftaran keduanya dilakukan di meja resepsionis. Layanan yang ditanggung BPJS mengikuti ketentuan dan
              rujukan yang berlaku.
            </p>
          </div>

          <div className="care-programs">
            {programs.map((p) => (
              <article key={p.title} className="rule" data-rule data-fade>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </article>
            ))}
            <a
              className="text-link care-link"
              data-fade
              href={clinic.links.linktree}
              target="_blank"
              rel="noopener noreferrer"
            >
              Tanyakan syarat dan ketersediaan program
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
