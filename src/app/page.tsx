import { CinematicStage } from "@/components/3d/CinematicStage";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Facilities } from "@/components/sections/Facilities";
import { Bpjs } from "@/components/sections/Bpjs";
import { VisitFlow } from "@/components/sections/VisitFlow";
import { Location } from "@/components/sections/Location";
import { Contact } from "@/components/sections/Contact";
import { Marquee } from "@/components/sections/Marquee";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <main id="konten">
        <CinematicStage />
        <Marquee />
        <About />
        <Services />
        <Facilities />
        <Bpjs />
        <VisitFlow />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
