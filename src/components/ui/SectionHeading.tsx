import type { ReactNode } from "react";

type Props = {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "between";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  index,
  label,
  title,
  description,
  align = "between",
  tone = "light",
  className = "",
}: Props) {
  const dark = tone === "dark";

  return (
    <div className={className}>
      <div className={`eyebrow ${dark ? "eyebrow-light" : ""}`}>
        <span className={`tabular-nums ${dark ? "text-brass-soft" : "text-brass"}`}>{index}</span>
        <span className="h-3 w-px bg-current opacity-25" />
        <span>{label}</span>
      </div>

      <div
        className={
          align === "between"
            ? "mt-7 grid gap-6 md:grid-cols-12 md:items-end md:gap-12"
            : "mt-7"
        }
      >
        <h2
          className={`display-2 ${dark ? "text-white" : "text-navy"} ${
            align === "between" ? "md:col-span-7" : ""
          }`}
        >
          {title}
        </h2>
        {description && (
          <div
            className={`lede ${dark ? "text-white/60" : ""} ${
              align === "between" ? "md:col-span-5 md:pb-2" : "mt-5 max-w-2xl"
            }`}
          >
            {description}
          </div>
        )}
      </div>
    </div>
  );
}
