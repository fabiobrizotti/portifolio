import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { AmbientLighting } from "@/components/AmbientLighting";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-card selection:text-foreground relative overflow-hidden">
      {/* Subtle top ambient radial lighting */}
      <AmbientLighting />


      <main id="conteudo" className="max-w-4xl mx-auto px-6 relative z-10 space-y-4">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
