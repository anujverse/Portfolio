import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useSpotlight } from "@/hooks/use-spotlight";

const items = [
  { name: "Rahul Sharma", role: "Team Lead, Graphura India", quote: "Anuj brings a sharp analytical mindset to every dataset. His Power BI dashboards have become the go-to reference for our weekly reviews." },
  { name: "Prof. Meena Gupta", role: "Faculty, MERI Delhi", quote: "One of the most dedicated students in the BCA batch. Anuj's grasp of SQL and Python data workflows is impressive for his stage." },
  { name: "Priyanshu Verma", role: "CodeVerse Tech Club", quote: "Collaborating with Anuj on data projects is always productive. He has a natural instinct for turning raw numbers into clear, actionable stories." },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const spotlight = useSpotlight();
  const containerRef = useRef<HTMLDivElement>(null);

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 120 : -120,
      opacity: 0,
      scale: 0.95,
    }),
  };

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const current = items[index];

  return (
    <Section id="testimonials">
      <SectionHeading eyebrow="Kind words" title={<>What collaborators <span className="text-gradient">say</span></>} />
      
      <div className="mx-auto max-w-3xl relative px-4" ref={containerRef}>
        <div 
          onMouseMove={spotlight.onMouseMove}
          className="glass-strong group relative overflow-hidden rounded-[2rem] p-8 md:p-12 min-h-[320px] flex flex-col justify-between"
        >
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
            style={{ background: "radial-gradient(400px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.08), transparent 60%)" }} />
          
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mesh opacity-30 blur-3xl" />
          
          <div className="relative z-10 flex flex-col gap-6 w-full">
            <div className="flex justify-between items-center">
              <div className="flex gap-0.5 text-neon-cyan">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}
              </div>
              <div className="text-xs text-muted-foreground tracking-widest font-mono select-none">
                0{index + 1} / 0{items.length}
              </div>
            </div>

            <div className="relative min-h-[120px] md:min-h-[100px] overflow-hidden flex items-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.p
                  key={index}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
                  className="text-lg md:text-xl font-medium leading-relaxed text-foreground/90 italic"
                >
                  "{current.quote}"
                </motion.p>
              </AnimatePresence>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex items-center gap-4">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-neon-purple via-neon-blue to-neon-cyan shadow-[0_0_20px_oklch(0.72_0.22_295/0.3)]" />
                <div>
                  <div className="text-base font-semibold text-foreground">{current.name}</div>
                  <div className="text-sm text-gradient font-medium">{current.role}</div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handlePrev}
                  className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="glass flex h-10 w-10 items-center justify-center rounded-full text-muted-foreground hover:text-foreground hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className="relative h-2 rounded-full cursor-pointer focus:outline-none"
              style={{ width: index === i ? "24px" : "8px", transition: "width 0.4s" }}
            >
              <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
                index === i 
                  ? "bg-gradient-to-r from-neon-purple to-neon-blue shadow-[0_0_12px_oklch(0.72_0.22_295/0.4)]" 
                  : "bg-white/10 hover:bg-white/20"
              }`} />
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
}
