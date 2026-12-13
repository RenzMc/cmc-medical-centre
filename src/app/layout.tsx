import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Atmosphere } from "@/components/motion/Atmosphere";
import { ScrollDirector } from "@/components/motion/ScrollDirector";
import { ChapterMarker } from "@/components/motion/ChapterMarker";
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${display.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        {/*
          Kelas `js` dipasang sebelum halaman digambar. Tanpa JavaScript,
          keadaan awal gerak (teks di balik topeng, elemen yang belum terlihat)
          tidak pernah dipakai, sehingga seluruh isi tetap terbaca.
        */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a href="#tentang" className="skip">
          Lewati ke konten utama
        </a>
        {/* Tanpa JavaScript, hero harus tampil utuh: batalkan keadaan awal intro. */}
        <noscript>
          <style>{`.hero .hero-char,.hero .hero-rule,.hero .hero-sky,.hero .hero-hills-inner,.hero .hero-plate-inner,.hero .hero-deck-row,.hero .hero-cue-inner{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Atmosphere />
        <div className="scroll-progress" aria-hidden="true" />
        <SmoothScroll />
        <ScrollDirector />
        <Navbar />
        <ChapterMarker />
        {children}
      </body>
    </html>
  );
}
