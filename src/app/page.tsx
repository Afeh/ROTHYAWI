import { Hero } from "@/components/sections/Hero";
import { StatementBand } from "@/components/sections/StatementBand";
import { About } from "@/components/sections/About";
import { MissionVision } from "@/components/sections/MissionVision";
import { Focus } from "@/components/sections/Focus";
import { Impact } from "@/components/sections/Impact";
import { Programs } from "@/components/sections/Programs";
import { CornerBanner } from "@/components/sections/CornerBanner";
import { Videos } from "@/components/sections/Videos";
import { Scholarship } from "@/components/sections/Scholarship";
import { GetInvolved } from "@/components/sections/GetInvolved";
import { Team } from "@/components/sections/Team";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <StatementBand />
        <About />
        <MissionVision />
        <Focus />
        <Impact />
        <Programs />
        <CornerBanner />
        <Videos />
        <Scholarship />
        <GetInvolved />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
