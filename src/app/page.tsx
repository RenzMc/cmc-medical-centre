import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Rooms } from "@/components/sections/Rooms";
import { Care } from "@/components/sections/Care";
import { Visit } from "@/components/sections/Visit";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <main id="konten">
        <Hero />
        <About />
        <Rooms />
        <Care />
        <Visit />
      </main>
      <Footer />
    </>
  );
}
