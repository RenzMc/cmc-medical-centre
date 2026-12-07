import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { Navbar } from "@/components/navigation/Navbar";
import { clinic } from "@/config/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: `${clinic.name} — ${clinic.tagline}`,
    template: `%s · ${clinic.shortName}`,
  },
  description:
    "Klinik CMC Medical Centre di Desa Jalatrang, Kecamatan Cipaku, Kabupaten Ciamis, Jawa Barat. Melayani IGD 24 jam, rawat inap, poli umum, poli KIA, laboratorium, dan farmasi.",
  keywords: [
    "Klinik CMC Medical Centre",
    "klinik Ciamis",
    "klinik Cipaku",
    "IGD 24 jam Ciamis",
    "BPJS Ciamis",
    "klinik Jalatrang",
  ],
  authors: [{ name: clinic.name }],
  openGraph: {
    title: `${clinic.name} — ${clinic.tagline}`,
    description:
      "Pelayanan kesehatan di Desa Jalatrang, Cipaku, Ciamis: IGD 24 jam, rawat inap, poli umum & KIA, laboratorium, dan farmasi.",
    locale: "id_ID",
    type: "website",
    siteName: clinic.name,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#17365d" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="antialiased">
        <SmoothScroll />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
