import { About } from "@/components/site/About";
import { Achievements } from "@/components/site/Achievements";
import { Contact, Footer } from "@/components/site/Contact";
import { Hero } from "@/components/site/Hero";
import { Nav } from "@/components/site/Nav";
import { Projects } from "@/components/site/Projects";
import { Skills } from "@/components/site/Skills";
import { Stats } from "@/components/site/Stats";
import { Timeline } from "@/components/site/Timeline";

export default function Home() {
  return (
    <div className="grain relative min-h-screen bg-ink">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to selected work
      </a>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Projects />
        <Achievements />
        <Timeline />
        <Skills />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
