import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { ClientOnly } from "./ClientOnly";
import { LazyCanvas } from "./LazyCanvas";
import { ProjectsScene } from "./ProjectsScene";
import { ArrowUpRight, Github, Sparkles } from "lucide-react";

const projects = [
  {
    title: "GenReview AI",
    cat: "AI",
    desc: "A multi-tenant client reputation router built for local businesses. It routes ratings below a threshold to private channels and directs promoters to Google Reviews.",
    stack: ["Next.js", "Gemini AI", "TailwindCSS"],
    hue: "from-neon-blue to-neon-cyan",
    metric: "SaaS App",
    link: "https://team-dsa-3-gen-review-ai-review-gen.vercel.app/",
    github: "https://github.com/anujverse/Project",
    image: "/gen-ai.png"
  },
  {
    title: "Customer Behavior Analysis",
    cat: "Python",
    desc: "Analyzed customer purchase patterns using Python, Pandas, and Power BI to uncover retention insights.",
    stack: ["Python", "Pandas", "Power BI"],
    hue: "from-neon-purple to-neon-blue",
    metric: "EDA Project",
    github: "https://github.com/anujverse/Project",
    image: "/cust-beh.png"
  },
  { title: "EDA & Insights Pipeline", cat: "Python", desc: "Built an end-to-end exploratory data analysis pipeline with NumPy and Matplotlib for trend visualization.", stack: ["Python", "NumPy", "Matplotlib"], hue: "from-neon-cyan to-neon-emerald", metric: "Data Viz" },
  { title: "Sales Performance Dashboard", cat: "Power BI", desc: "Designed interactive sales dashboards in Excel and Power BI to track KPIs and regional performance.", stack: ["Excel", "Power BI"], hue: "from-neon-pink to-neon-purple", metric: "Dashboard" },
];

const filters = ["All", "AI", "Python", "Power BI", "Excel"] as const;

function Card({ p, i }: { p: (typeof projects)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 22, stiffness: 180, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const normX = (e.clientX - r.left) / r.width - 0.5;
    const normY = (e.clientY - r.top) / r.height - 0.5;
    
    x.set(normX);
    y.set(normY);
    
    ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
    ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: i * 0.04 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      className="glass-strong group relative overflow-hidden rounded-3xl p-1 cursor-pointer">
      
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: "radial-gradient(350px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.12), transparent 60%)" }} />

      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl transition-transform duration-500 group-hover:scale-[1.02] preserve-3d"
        style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}>
        {"image" in p && p.image ? (
          <>
            <img src={p.image as string} alt={p.title} className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
          </>
        ) : (
          <>
            <div className={`absolute inset-0 bg-gradient-to-br ${p.hue}`} />
            <div className="absolute inset-0 bg-mesh opacity-40 mix-blend-overlay" />
            <div className="absolute inset-0 bg-grid opacity-30" />
            <motion.div className="absolute inset-0 flex items-center justify-center"
              animate={{ rotate: [0, 360] }} transition={{ repeat: Infinity, duration: 40, ease: "linear" }}>
              <div className="h-40 w-40 rounded-full border border-white/30" />
              <div className="absolute h-56 w-56 rounded-full border border-white/20" />
              <div className="absolute h-72 w-72 rounded-full border border-white/10" />
            </motion.div>
          </>
        )}
        <div className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[10px] uppercase tracking-widest text-white/80 backdrop-blur z-10">
          {p.cat}
        </div>
        <div className="absolute right-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[10px] text-white/80 backdrop-blur z-10">
          {p.metric}
        </div>
      </div>

      <div className="p-5 relative z-10" style={{ transform: "translateZ(15px)" }}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold tracking-tight" style={{ fontFamily: "Space Grotesk" }}>{p.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
          </div>
          <div className="flex gap-1 shrink-0">
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="glass grid h-9 w-9 place-items-center rounded-full text-muted-foreground hover:text-neon-cyan transition-colors"><Github className="h-4 w-4" /></a>
            )}
            <a href={"link" in p && p.link ? p.link : "#"} target={"link" in p && p.link ? "_blank" : undefined} rel={"link" in p && p.link ? "noopener noreferrer" : undefined} className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-neon-purple to-neon-cyan text-background transition-transform hover:scale-110"><ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <span key={s} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-muted-foreground">{s}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const [f, setF] = useState<(typeof filters)[number]>("All");
  const list = projects.filter((p) => f === "All" || p.cat === f);
  return (
    <Section id="work">
      <SectionHeading eyebrow="Selected work" title={<>Projects with <span className="text-gradient">impact</span></>} />

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {filters.map((c) => (
          <button key={c} onClick={() => setF(c)}
            className="relative rounded-full px-4 py-1.5 text-xs transition-colors border border-white/10 hover:text-foreground cursor-pointer overflow-hidden">
            {f === c && (
              <motion.div
                layoutId="activeFilter"
                className="absolute inset-0 bg-gradient-to-r from-neon-purple to-neon-blue"
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
                style={{ zIndex: 0 }}
              />
            )}
            <span className={`relative z-10 ${f === c ? "text-background font-semibold" : "text-muted-foreground"}`}>
              {c}
            </span>
          </button>
        ))}
      </div>

      <LazyCanvas className="relative h-[200px] md:h-[280px] overflow-hidden rounded-3xl mb-10" fallback={<div className="h-full w-full rounded-3xl bg-mesh opacity-30 blur-2xl" />}>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background z-10 pointer-events-none" />
        <ClientOnly>
          <ProjectsScene />
        </ClientOnly>
      </LazyCanvas>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <Card key={p.title} p={p} i={i} />
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  );
}
