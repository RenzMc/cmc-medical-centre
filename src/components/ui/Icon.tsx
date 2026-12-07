import type { SVGProps } from "react";

type IconName =
  | "stethoscope"
  | "walk"
  | "bed"
  | "emergency"
  | "mother"
  | "shield"
  | "flask"
  | "pill"
  | "care"
  | "needle"
  | "chair"
  | "pin"
  | "clock"
  | "phone"
  | "arrow"
  | "check"
  | "info"
  | "instagram"
  | "tiktok"
  | "whatsapp"
  | "map"
  | "sparkle"
  | "ambulance"
  | "menu"
  | "close";

const paths: Record<IconName, React.ReactNode> = {
  stethoscope: (
    <>
      <path d="M6 3v5a4 4 0 0 0 8 0V3" />
      <path d="M4 3h3M13 3h3" />
      <path d="M10 12v3a5 5 0 0 0 10 0v-2" />
      <circle cx="20" cy="10" r="2.2" />
    </>
  ),
  walk: (
    <>
      <circle cx="13" cy="4" r="2" />
      <path d="M11 21l2-6-3-3 1-5 4 3 3 1" />
      <path d="M10 12l-3 2-1 4" />
      <path d="M13 15l4 3 1 3" />
    </>
  ),
  bed: (
    <>
      <path d="M3 20V8m0 8h18v4" />
      <path d="M3 16h18" />
      <path d="M7 16v-3h5a3 3 0 0 1 3 3" />
      <circle cx="7.5" cy="10.5" r="1.8" />
      <path d="M21 20v-4" />
    </>
  ),
  emergency: (
    <>
      <path d="M12 3v18M3 12h18" strokeWidth="2.6" />
      <circle cx="12" cy="12" r="9" />
    </>
  ),
  mother: (
    <>
      <circle cx="9" cy="5" r="2.2" />
      <path d="M9 8v6m0 0-2 7m2-7 2 7" />
      <path d="M9 10h4a3 3 0 0 1 3 3v2" />
      <circle cx="16.5" cy="18" r="1.6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  flask: (
    <>
      <path d="M9 3h6M10 3v5l-5 9a3 3 0 0 0 2.6 4.5h8.8A3 3 0 0 0 19 17l-5-9V3" />
      <path d="M7.5 15h9" />
    </>
  ),
  pill: (
    <>
      <rect x="2.5" y="9" width="19" height="7" rx="3.5" transform="rotate(-40 12 12.5)" />
      <path d="M9 8.5l6 8" />
    </>
  ),
  care: (
    <>
      <path d="M12 20s-7-4.3-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.7-7 9-7 9Z" />
    </>
  ),
  needle: (
    <>
      <path d="M20 4l-9 9" />
      <path d="M14 4h6v6" />
      <path d="M11 13l-6 6" />
      <path d="M8 10l6 6" />
    </>
  ),
  chair: (
    <>
      <path d="M6 4v9h12V4" />
      <path d="M4 13h16" />
      <path d="M7 13v7M17 13v7" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  phone: (
    <>
      <path d="M5 4h3l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </>
  ),
  arrow: <path d="M4 12h16m0 0-6-6m6 6-6 6" />,
  check: <path d="m4 12 5 5L20 6" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  tiktok: (
    <>
      <path d="M14 4v9.5a3.5 3.5 0 1 1-3-3.46" />
      <path d="M14 4c.5 2.6 2.2 4 5 4.2" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.5Z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-1.5-1-2-2l1-1-1-2L9 9.5Z" />
    </>
  ),
  map: (
    <>
      <path d="M9 3 3 5.5v15L9 18l6 3 6-2.5v-15L15 6 9 3Z" />
      <path d="M9 3v15M15 6v15" />
    </>
  ),
  sparkle: (
    <>
      <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
    </>
  ),
  ambulance: (
    <>
      <path d="M3 17V9h9v8" />
      <path d="M12 12h4l3 3v2" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17" cy="18" r="2" />
      <path d="M7 11v3M5.5 12.5h3" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

export function Icon({
  name,
  className = "h-5 w-5",
  ...rest
}: { name: IconName; className?: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}

export type { IconName };
