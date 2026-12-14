import type { CSSProperties } from "react";

/**
 * Lapisan dekoratif satu bab: latar (cahaya, kata besar), tengah (kusen pintu),
 * depan (garis lime). Motif yang sama di semua bab agar terasa satu adegan.
 * Pembungkus <i> diam dan menjadi pemicu; <b> di dalamnya yang digerakkan
 * (data-depth positif = jauh, negatif = dekat).
 */
type Kind = "glow" | "frame" | "bar";
type Item = [kind: Kind, x: number, y: number, depth: number];

const ITEMS: Item[] = [
  ["glow", -24, -4, 0.22],
  ["frame", 87, 10, -0.2],
  ["bar", 3, 30, -0.45],
  ["glow", 58, 48, 0.16],
  ["frame", -7, 66, -0.3],
  ["bar", 84, 80, -0.5],
];

export function Layers({ tone = "light", flip = false, word }: { tone?: "light" | "dark"; flip?: boolean; word?: string }) {
  return (
    <div className={`layers layers-${tone}`} aria-hidden="true">
      {word ? (
        <i className="lx lx-word">
          <b data-slide>{word}</b>
        </i>
      ) : null}
      {ITEMS.map(([kind, x, y, depth], n) => (
        <i
          key={n}
          className={`lx lx-${kind}`}
          style={{ [flip ? "right" : "left"]: `${x}%`, top: `${y}%` } as CSSProperties}
        >
          <b data-depth={depth} />
        </i>
      ))}
    </div>
  );
}
