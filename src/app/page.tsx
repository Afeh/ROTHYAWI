import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { MissionVision } from "@/components/sections/MissionVision";
import { Focus } from "@/components/sections/Focus";
import { Impact } from "@/components/sections/Impact";
import { Videos } from "@/components/sections/Videos";
import { Programs } from "@/components/sections/Programs";
import { Scholarship } from "@/components/sections/Scholarship";
import { GetInvolved } from "@/components/sections/GetInvolved";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Marquee />
        <About />
        <MissionVision />
        <Focus />
        <Impact />
        <Videos />
        <Programs />
        <Scholarship />
        <GetInvolved />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
