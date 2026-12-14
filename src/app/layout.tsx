import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Journey } from "@/components/ui/Journey";
import { Rail } from "@/components/navigation/Rail";
import { Navbar } from "@/components/navigation/Navbar";
import { clinic } from "@/config/site";

const display = localFont({
  src: "../fonts/cardo.woff",
  weight: "400",
  display: "swap",
  variable: "--font-cardo",
});

const sans = localFont({
  src: "../fonts/dmsans.woff",
  weight: "100 900",
  display: "swap",
  variable: "--font-dmsans",
});

const description =
  "Klinik CMC Medical Centre di Desa Jalatrang, Cipaku, Ciamis. IGD 24 jam, rawat inap, poli umum dan KIA, laboratorium, serta farmasi. Melayani pasien BPJS dan umum.";

export const metadata: Metadata = {
  title: `${clinic.name} | ${clinic.tagline}`,
  description,
  keywords: ["Klinik CMC Medical Centre", "klinik Ciamis", "klinik Cipaku", "IGD 24 jam Ciamis", "BPJS Ciamis", "klinik Jalatrang"],
  openGraph: {
    title: clinic.name,
    description,
    locale: "id_ID",
    type: "website",
    siteName: clinic.name,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#eef3f4",
};

/** full: desktop gerak penuh, lite: ponsel dan layar pendek, off: reduced motion. */
const SCENE_SCRIPT = `(function(){var d=document.documentElement,m=function(q){return matchMedia(q).matches};d.dataset.scene=m("(prefers-reduced-motion: reduce)")?"off":m("(min-width: 900px) and (min-height: 620px)")?"full":"lite"})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/* Pilih mode gerak sebelum cat pertama agar tata letak tidak melompat saat JS tiba. */}
        <script dangerouslySetInnerHTML={{ __html: SCENE_SCRIPT }} />
      </head>
      <body>
        <a href="#tentang" className="skip">
          Lewati ke konten utama
        </a>
        {/* Tanpa JavaScript, hero harus tampil utuh: batalkan keadaan awal intro. */}
        <noscript>
          <style>{`.hero .hero-char,.hero .hero-rule,.hero .hero-sky,.hero .hero-hills-inner,.hero .hero-plate-inner,.hero .hero-deck-row,.hero .hero-cue-inner{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <div className="scroll-progress" aria-hidden="true" />
        <SmoothScroll />
        <Journey />
        <Navbar />
        <Rail />
        {children}
      </body>
    </html>
  );
}
