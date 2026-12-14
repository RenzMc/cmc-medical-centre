import { chapters } from "@/config/site";

/**
 * Rel bab: benang lime tipis di tepi kiri, hanya di layar lebar dan setelah hero.
 * Menjadi penunjuk posisi sekaligus pengikat visual seluruh perjalanan
 * (diisi oleh lib/journey/rail.ts). Tautannya sama dengan navigasi utama.
 */
export function Rail() {
  return (
    <nav className="rail" aria-label="Bab halaman">
      <span className="rail-track" aria-hidden="true" />
      <span className="rail-fill" aria-hidden="true" />
      <ol>
        {chapters.map((c, i) => (
          <li key={c.href} style={{ "--i": i, "--n": chapters.length } as React.CSSProperties}>
            <a href={c.href}>
              <span>{c.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
