import { Layers } from "@/components/ui/Layers";
import { clinic, navLinks } from "@/config/site";
import { asset } from "@/lib/asset";

export function Footer() {
  return (
    <footer id="kontak" className="footer">
      <Layers tone="dark" flip />
      <div className="footer-inner">
      <div className="wrap">
        <div className="footer-cta">
          <h2>Ada yang ingin ditanyakan?</h2>
          <p>WhatsApp, Instagram, dan TikTok resmi klinik tersedia dalam satu tautan.</p>
          <a className="btn btn-lime" data-magnetic href={clinic.links.linktree} target="_blank" rel="noopener noreferrer">
            Buka kontak resmi
          </a>
        </div>

        <div className="footer-mark" aria-hidden="true">
          <p>{clinic.motto}</p>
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
          <p>© {new Date().getFullYear()} {clinic.name}</p>
        </div>
      </div>
      </div>
      <i className="footer-shade" aria-hidden="true" />
    </footer>
  );
}
