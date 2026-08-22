import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { Sparkles, TrendingUp, Rocket, Code2, BookOpen, ChevronRight } from "lucide-react";

const items = [
  {
    y: "May 2026 — Aug 2026",
    role: "Data Analyst Intern",
    company: "Graphura India Private Limited",
    desc: "Working on data analysis, SQL queries, and building Power BI dashboards for business insights.",
    highlights: ["SQL data pipelines", "Power BI dashboards", "Business intelligence reporting"],
    icon: Rocket,
    hue: "from-neon-purple to-neon-blue",
    glow: "oklch(0.72 0.22 295 / 0.5)",
    level: 3,
  },
  {
    y: "2024 — 2027",
    role: "BCA Student",
    company: "Management Education & Research Institute, Delhi",
    desc: "Pursuing Bachelor of Computer Applications with focus on data science and analytics.",
    highlights: ["Python & SQL coursework", "Data structures & algorithms", "Prompt engineering certificates"],
    icon: BookOpen,
    hue: "from-neon-cyan to-neon-emerald",
    glow: "oklch(0.82 0.16 200 / 0.5)",
    level: 2,
  },
  {
    y: "2022 — 2024",
    role: "Senior Secondary",
    company: "Spring Meadows School",
    desc: "Completed senior secondary education with a foundation in science and mathematics.",
    highlights: ["Science stream", "Mathematics focus", "Problem-solving foundation"],
    icon: Code2,
    hue: "from-neon-pink to-neon-purple",
    glow: "oklch(0.72 0.22 295 / 0.4)",
    level: 1,
  },
];

const levelLabels = ["", "Junior", "Mid", "Senior", "Lead"];

function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), springConfig);
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), springConfig);

  return (
    <motion.div
      ref={ref}
      onMouseMove={(e) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left) / r.width - 0.5);
        y.set((e.clientY - r.top) / r.height - 0.5);
        ref.current.style.setProperty("--x", `${e.clientX - r.left}px`);
        ref.current.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, perspective: 1000, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function NodeDot({ hue, glow, index }: { hue: string; glow: string; index: number }) {
  return (
    <div className="relative flex items-center justify-center">
      <div className={`h-4 w-4 rounded-full bg-gradient-to-br ${hue} shadow-[0_0_16px_var(--node-glow)] z-10`}
        style={{ "--node-glow": glow } as React.CSSProperties} />
      <div className={`absolute h-8 w-8 rounded-full bg-gradient-to-br ${hue} opacity-30 animate-ping`} />
      <div className={`absolute h-12 w-12 rounded-full bg-gradient-to-br ${hue} opacity-10 blur-sm`} />
    </div>
  );
}

function ConnectionLine({ side, hue }: { side: "left" | "right"; hue: string }) {
  return (
    <div className={`absolute top-1/2 -translate-y-1/2 w-8 md:w-16 h-px bg-gradient-to-r ${side === "left" ? "to-transparent" : "from-transparent"} ${hue} opacity-30`}
      style={{ [side]: "100%" }} />
  );
}

function JourneyCard({ item, index }: { item: typeof items[0]; index: number }) {
  const Icon = item.icon;

  return (
    <div className="relative w-full">
      {/* Mobile layout - path on left, card on right */}
      <div className="flex items-start gap-4 md:hidden">
        {/* Timeline column */}
        <div className="flex flex-col items-center pt-6">
          <NodeDot hue={item.hue} glow={item.glow} index={index} />
        </div>
        {/* Card */}
        <div className="flex-1 min-w-0">
          <TimeCard item={item} index={index} />
        </div>
      </div>

      {/* Desktop layout - alternating sides */}
      <div className="hidden md:grid md:grid-cols-[1fr_auto_1fr] md:items-start md:gap-8">
        {index % 2 === 0 ? (
          <>
            <div className="flex justify-end">
              <TimeCard item={item} index={index} />
            </div>
            <div className="flex flex-col items-center pt-6">
              <NodeDot hue={item.hue} glow={item.glow} index={index} />
            </div>
            <div />
          </>
        ) : (
          <>
            <div />
            <div className="flex flex-col items-center pt-6">
              <NodeDot hue={item.hue} glow={item.glow} index={index} />
            </div>
            <div className="flex justify-start">
              <TimeCard item={item} index={index} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function TimeCard({ item, index }: { item: typeof items[0]; index: number }) {
  const Icon = item.icon;

  return (
    <TiltCard className="group w-full max-w-lg">
      <div className="glass-strong relative overflow-hidden rounded-2xl p-5 transition-all duration-500 hover:shadow-[0_0_60px_-10px_oklch(0.72_0.22_295/0.3)]">
        {/* Animated gradient border */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl p-[1px] opacity-40 group-hover:opacity-70 transition-opacity">
          <div className={`h-full w-full rounded-2xl bg-gradient-to-br ${item.hue}`} />
        </div>

        <div className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${item.hue} opacity-[0.03]`} />
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-mesh opacity-30 blur-3xl" />

        <div className="relative z-10" style={{ transform: "translateZ(20px)" }}>
          {/* Header row */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.hue} shadow-[0_0_24px_-4px_oklch(0.72_0.22_295/0.4)]`}>
                <Icon className="h-5 w-5 text-background" />
              </div>
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-white/5 px-2.5 py-0.5 text-[9px] uppercase tracking-widest text-neon-cyan mb-1">
                  {item.y}
                </span>
                <h3 className="text-base font-semibold leading-tight" style={{ fontFamily: "Space Grotesk" }}>
                  {item.role}
                </h3>
                <div className="text-xs text-gradient font-medium">{item.company}</div>
              </div>
            </div>
            {/* Level badge */}
            <div className="shrink-0 flex flex-col items-center gap-0.5 rounded-lg bg-white/[0.03] px-2 py-1.5">
              <TrendingUp className={`h-3 w-3 ${item.level >= 3 ? "text-neon-emerald" : "text-muted-foreground/40"}`} />
              <span className="text-[8px] uppercase tracking-widest text-muted-foreground/60">{levelLabels[item.level]}</span>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-muted-foreground" style={{ transform: "translateZ(10px)" }}>
            {item.desc}
          </p>

          <ul className="mt-3 flex flex-wrap gap-1.5">
            {item.highlights.map((h) => (
              <li key={h} className="flex items-center gap-1 rounded-full bg-white/[0.04] border border-white/5 px-2.5 py-1 text-[10px] text-muted-foreground">
                <Sparkles className="h-2.5 w-2.5 text-neon-cyan shrink-0" />
                {h}
              </li>
            ))}
          </ul>

          {/* Experience level dots */}
          <div className="mt-3 flex items-center gap-2 border-t border-white/5 pt-3">
            <span className="text-[9px] uppercase tracking-widest text-muted-foreground/40">Experience</span>
            <div className="flex gap-1">
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={j} className={`h-1.5 w-1.5 rounded-full ${j < item.level ? `${item.hue.split(" ")[0]} opacity-100` : "bg-white/10"}`} />
              ))}
            </div>
            <ChevronRight className="h-3 w-3 text-muted-foreground/20 ml-auto" />
          </div>
        </div>
      </div>
    </TiltCard>
  );
}

function TimelineSVG() {
  return (
    <div className="pointer-events-none absolute left-[18px] top-0 bottom-0 z-0 md:left-1/2 md:-translate-x-px">
      <svg className="h-full w-0.5 md:w-0.5" preserveAspectRatio="none">
        <defs>
          <linearGradient id="timelineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.72 0.22 295 / 0.6)" />
            <stop offset="30%" stopColor="oklch(0.82 0.16 200 / 0.5)" />
            <stop offset="60%" stopColor="oklch(0.78 0.18 155 / 0.4)" />
            <stop offset="100%" stopColor="oklch(0.72 0.22 295 / 0.1)" />
          </linearGradient>
        </defs>
        <motion.line
          x1="0" y1="0" x2="0" y2="100%"
          stroke="url(#timelineGrad)"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: "easeInOut" }}
          style={{ height: "100%" }}
        />
        {/* Glow underneath */}
        <line x1="0" y1="0" x2="0" y2="100%"
          stroke="oklch(0.72 0.22 295 / 0.15)"
          strokeWidth="12"
          strokeLinecap="round"
          style={{ filter: "blur(4px)" }} />
      </svg>
    </div>
  );
}

export function Experience() {
  return (
    <Section id="journey" className="overflow-hidden">
      <SectionHeading
        eyebrow="Journey"
        title={<>Climbing the <span className="text-gradient">career ridge</span></>}
        description="Three milestones so far — each step building toward data science mastery."
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Background glow */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,oklch(0.72_0.22_295/0.05),transparent_60%)]" />

        <TimelineSVG />

        <div className="relative flex flex-col gap-10 md:gap-20">
          {items.map((it, i) => (
            <JourneyCard key={it.role} item={it} index={i} />
          ))}
        </div>

        {/* Summit indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 md:mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-neon-purple/20 bg-neon-purple/5 px-4 py-2">
            <Rocket className="h-4 w-4 text-neon-cyan" />
            <span className="text-xs text-muted-foreground">Currently climbing — next peak incoming</span>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-emerald opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-emerald" />
            </span>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
