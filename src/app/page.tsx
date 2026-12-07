import { HeroStage } from "@/components/3d/HeroStage";
import { About } from "@/components/sections/About";
import { Interlude } from "@/components/sections/Interlude";
import { Services } from "@/components/sections/Services";
import { Facilities } from "@/components/sections/Facilities";
import { Bpjs } from "@/components/sections/Bpjs";
import { VisitFlow } from "@/components/sections/VisitFlow";
import { Location } from "@/components/sections/Location";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <main id="konten">
        <HeroStage />
        <About />

        <Interlude
          image="/images/interior/koridor.webp"
          alt="Koridor Klinik CMC Medical Centre dengan garis aksen hijau limau dan pintu navy"
          kicker="Di dalam klinik"
          marker="01"
          title={
            <>
              Satu koridor, <span className="italic-accent">satu alur</span> yang jelas.
            </>
          }
          body="Dari pendaftaran hingga pengambilan obat, setiap ruang dirancang agar pasien dan keluarga tahu ke mana harus melangkah — tanpa kebingungan di tengah kunjungan."
        />

        <Services />
        <Facilities />
        <Bpjs />

        <Interlude
          image="/images/interior/rawat-inap.webp"
          alt="Ruang rawat inap Klinik CMC Medical Centre dengan dua tempat tidur dan cahaya pagi"
          kicker="Ruang rawat inap"
          marker="02"
          title={
            <>
              Tenang untuk <span className="italic-accent">pemulihan.</span>
            </>
          }
          body="Ruang perawatan yang terang dan tertata, dengan pendampingan tenaga medis selama masa rawat — agar proses pemulihan berjalan lebih tenang bagi pasien maupun keluarga."
        />

        <VisitFlow />
        <Location />
      </main>
      <Footer />
    </>
  );
}
