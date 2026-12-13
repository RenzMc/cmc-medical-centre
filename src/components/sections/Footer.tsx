import { clinic, navLinks } from "@/config/site";
import { asset } from "@/lib/asset";

/**
 * Bab "Pulang".
 *
 * Halaman ditutup dengan warna navy yang sama seperti malam di bab sebelumnya,
 * tetapi lebih terang — seperti lampu yang dinyalakan lagi. Kata merek raksasa
 * naik perlahan di belakang garis dasar.
 */
export function Footer() {
  return (
    <footer
      id="kontak"
      className="footer scene scene-footer"
      data-scene="footer"
      data-chapter="Pulang"
      data-atmo="#0e2a47"
    >
      <div className="scene-stage">
        <span className="footer-seam" aria-hidden="true" data-draw />

        <div className="wrap">
          <div className="footer-cta" data-build>
            <div className="mask-block">
              <h2>Ada yang ingin ditanyakan?</h2>
            </div>
            <p data-fade>WhatsApp, Instagram, dan TikTok resmi klinik tersedia dalam satu tautan.</p>
            <a
              className="btn btn-lime footer-btn"
              data-magnetic
              data-fade
              href={clinic.links.linktree}
              target="_blank"
              rel="noopener noreferrer"
            >
              Buka kontak resmi
            </a>
          </div>

          <div className="footer-mark" aria-hidden="true">
            <p data-parallax="80">{clinic.motto}</p>
          </div>

          <div className="footer-base">
            <div className="footer-brand">
              <img src={asset("/images/logo-cmc.webp")} alt="" width={40} height={40} />
              <span>{clinic.name}</span>
            </div>
            <nav aria-label="Navigasi footer">
              {navLinks.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </nav>
            <p>
              © {new Date().getFullYear()} {clinic.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
