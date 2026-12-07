import type { ReactNode } from "react";
import { Parallax } from "@/components/ui/Parallax";
import { asset } from "@/lib/asset";

type Props = {
  image: string;
  alt: string;
  kicker: string;
  title: ReactNode;
  body: string;
  /** Angka penanda opsional di sudut. */
  marker?: string;
};

/**
 * Pita gambar penuh di antara dua section.
 *
 * Gambar bergerak lebih lambat dari halaman (parallax) sehingga terasa
 * seperti jendela ke dalam klinik, bukan sekadar gambar statis. Dipakai
 * sebagai "napas" visual saat pembaca berpindah topik.
 */
export function Interlude({ image, alt, kicker, title, body, marker }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-deep">
      <div className="relative h-[76svh] min-h-[24rem] w-full overflow-hidden md:h-[88svh]">
        <Parallax speed={18} scale={1.22} className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(image)}
            alt={alt}
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </Parallax>

        {/* Selubung: gelap di kiri & bawah agar teks terbaca. */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,16,25,0.9)_0%,rgba(5,16,25,0.62)_38%,rgba(5,16,25,0.12)_72%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,16,25,0.78),transparent_52%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(75%_60%_at_18%_82%,rgba(156,203,74,0.14),transparent_62%)]" />

        {marker && (
          <span className="pointer-events-none absolute right-5 top-8 select-none font-display text-[5.5rem] leading-none text-white/[0.06] md:right-12 md:top-12 md:text-[9rem]">
            {marker}
          </span>
        )}

        <div className="container-lux relative flex h-full items-end pb-14 md:items-center md:pb-0">
          <Parallax speed={-6} className="max-w-2xl">
            <p className="eyebrow eyebrow-light text-[0.58rem]">{kicker}</p>
            <h2 className="display-2 mt-6 text-white [text-shadow:0_2px_50px_rgba(4,14,22,0.35)]">
              {title}
            </h2>
            <p className="mt-6 max-w-xl text-[0.88rem] leading-[1.85] text-white/60 sm:text-[0.92rem]">
              {body}
            </p>
          </Parallax>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-px bg-white/10" />
      </div>
    </section>
  );
}
