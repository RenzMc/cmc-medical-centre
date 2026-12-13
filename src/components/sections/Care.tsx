import { clinic, programs } from "@/config/site";

export function Care() {
  return (
    <section id="bpjs" className="care">
      <div className="wrap care-grid">
        <div>
          <h2 data-reveal="wipe">Peserta BPJS dan pasien umum dilayani.</h2>
          <p data-reveal="up">
            Pendaftaran keduanya dilakukan di meja resepsionis. Layanan yang ditanggung BPJS mengikuti ketentuan
            dan rujukan yang berlaku.
          </p>
        </div>

        <div className="care-programs" data-reveal="stagger">
          {programs.map((p) => (
            <article key={p.title} className="rule" data-rule>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </article>
          ))}
          <a className="text-link" href={clinic.links.linktree} target="_blank" rel="noopener noreferrer">
            Tanyakan syarat dan ketersediaan program
          </a>
        </div>
      </div>
    </section>
  );
}
