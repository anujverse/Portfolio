import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Cursor } from "@/components/site/Cursor";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { About } from "@/components/site/About";
import { Skills } from "@/components/site/Skills";
import { Projects } from "@/components/site/Projects";
import { Experience } from "@/components/site/Experience";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { SceneBackground } from "@/components/site/SceneBackground";
import { SectionDivider } from "@/components/site/SectionDivider";
import { ClientOnly } from "@/components/site/ClientOnly";
import { LazyCanvas } from "@/components/site/LazyCanvas";
import { useIsMobile } from "@/hooks/use-media-query";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const isMobile = useIsMobile();

  return (
    <SmoothScroll>
      <Cursor />
      <div className="relative min-h-screen w-full overflow-hidden bg-background text-foreground">
        <ClientOnly>
          {!isMobile && <SceneBackground />}
        </ClientOnly>
        <Nav />
        <main className="relative z-10">
          <Hero />
          <Marquee />
          <SectionDivider />
          <About />
          <SectionDivider />
          <Skills />
          <SectionDivider />
          <Projects />
          <SectionDivider />
          <Experience />
          <SectionDivider />
          <Testimonials />
          <SectionDivider />
          <Contact />
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
