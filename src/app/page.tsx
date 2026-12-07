import { HeroStage } from "@/components/3d/HeroStage";
import { About } from "@/components/sections/About";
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
        <Services />
        <Facilities />
        <Bpjs />
        <VisitFlow />
        <Location />
      </main>
      <Footer />
    </>
  );
}
