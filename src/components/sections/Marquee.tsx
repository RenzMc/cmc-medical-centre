import { clinic } from "@/config/site";

const items = [
  clinic.motto,
  "IGD 24 Jam",
  "Rawat Inap",
  "Poli Umum",
  "Poli KIA",
  "Laboratorium",
  "Farmasi",
];

export function Marquee() {
  const row = [...items, ...items, ...items, ...items];

  return (
    <div className="marquee relative overflow-hidden border-y border-line bg-navy py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-[linear-gradient(to_right,#17365d,transparent)]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-[linear-gradient(to_left,#17365d,transparent)]" />
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-8">
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-white/55">
              {item}
            </span>
            <span className="h-1 w-1 rounded-full bg-lime/70" />
          </span>
        ))}
      </div>
    </div>
  );
}
