import { Navbar } from "@/components/navbar/Navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Skills } from "@/components/skills";
import { Portfolio } from "@/components/portfolio";
import { AIModels } from "@/components/ai-models";
import { Architecture } from "@/components/architecture";
import { Services } from "@/components/services";
import { Process } from "@/components/process";
import { Achievements } from "@/components/achievements";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Portfolio />
        <AIModels />
        <Architecture />
        <Services />
        <Process />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

