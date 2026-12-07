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
      <div className="flex items-center gap-3">
        <span className={`num-label ${dark ? "text-lime" : "text-lime-deep"}`}>{index}</span>
        <span className={`h-px w-8 ${dark ? "bg-white/25" : "bg-line"}`} />
        <span
          className={`text-[0.65rem] font-semibold uppercase tracking-[0.2em] ${
            dark ? "text-white/55" : "text-ink-soft/70"
          }`}
        >
          {label}
        </span>
      </div>

      <div
        className={
          align === "between"
            ? "mt-6 grid gap-6 md:grid-cols-12 md:items-end md:gap-10"
            : "mt-6"
        }
      >
        <h2
          className={`display-lg ${dark ? "text-white" : "text-navy"} ${
            align === "between" ? "md:col-span-7" : ""
          }`}
        >
          {title}
        </h2>
        {description && (
          <div
            className={`lede ${dark ? "text-white/65" : ""} ${
              align === "between" ? "md:col-span-5 md:pb-1.5" : "mt-4 max-w-2xl"
            }`}
          >
            {description}
          </div>
        )}
      </div>
    </div>
  );
}
