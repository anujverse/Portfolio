import { useState } from "react";
import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { ClientOnly } from "./ClientOnly";
import { LazyCanvas } from "./LazyCanvas";
import { SkillsScene } from "./SkillsScene";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from "recharts";
import { useSpotlight } from "@/hooks/use-spotlight";

const categories = ["All", "Programming", "Visualization", "Database", "Tools"] as const;

const skills: { name: string; level: number; cat: (typeof categories)[number] }[] = [
  { name: "Python", level: 92, cat: "Programming" },
  { name: "SQL", level: 88, cat: "Database" },
  { name: "Power BI", level: 86, cat: "Visualization" },
  { name: "Excel", level: 84, cat: "Tools" },
  { name: "Pandas", level: 88, cat: "Programming" },
  { name: "NumPy", level: 80, cat: "Programming" },
  { name: "Matplotlib", level: 78, cat: "Visualization" },
  { name: "Jupyter Notebook", level: 85, cat: "Tools" },
  { name: "VS Code", level: 90, cat: "Tools" },
  { name: "Problem Solving", level: 82, cat: "Programming" },
];

const radarData = [
  { k: "Python", A: 92 },
  { k: "SQL", A: 88 },
  { k: "Power BI", A: 86 },
  { k: "Excel", A: 84 },
  { k: "ML", A: 72 },
  { k: "EDA", A: 80 },
];

const activity = Array.from({ length: 26 }).map((_, i) => ({
  d: i,
  a: 30 + Math.round(40 * Math.abs(Math.sin(i / 3))) + Math.round(Math.random() * 20),
  b: 20 + Math.round(30 * Math.abs(Math.cos(i / 4))) + Math.round(Math.random() * 20),
}));

function Ring({ value, label }: { value: number; label: string }) {
  const c = 2 * Math.PI * 40;
  const spotlight = useSpotlight();
  return (
    <div onMouseMove={spotlight.onMouseMove} className="glass group relative flex flex-col items-center gap-2 rounded-2xl p-4 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: "radial-gradient(120px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.12), transparent 60%)" }} />
      <svg viewBox="0 0 100 100" className="h-24 w-24 -rotate-90 relative z-10">
        <circle cx="50" cy="50" r="40" stroke="oklch(1 0 0 / 0.08)" strokeWidth="8" fill="none" />
        <motion.circle cx="50" cy="50" r="40" stroke="url(#g1)" strokeWidth="8" fill="none" strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }} whileInView={{ strokeDashoffset: c - (c * value) / 100 }}
          viewport={{ once: true }} transition={{ duration: 1.2, ease: "easeOut" }} />
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="oklch(0.72 0.22 295)" />
            <stop offset="100%" stopColor="oklch(0.82 0.16 200)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute top-[52px] text-lg font-semibold relative z-10" style={{ fontFamily: "Space Grotesk" }}>{value}%</div>
      <div className="text-xs text-muted-foreground relative z-10">{label}</div>
    </div>
  );
}

export function Skills() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const visible = skills.filter((s) => active === "All" || s.cat === active);
  const spotlight = useSpotlight();

  return (
    <Section id="skills">
      <SectionHeading eyebrow="Toolbox" title={<>A stack tuned for <span className="text-gradient">data science</span></>} />

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button key={c} onClick={() => setActive(c)}
            className={`rounded-full border px-4 py-1.5 text-xs transition-all ${
              active === c
                ? "border-transparent bg-gradient-to-r from-neon-purple to-neon-blue text-background shadow-[0_0_20px_oklch(0.72_0.22_295/0.5)]"
                : "border-white/10 bg-white/5 text-muted-foreground hover:text-foreground"
            }`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <LazyCanvas className="relative h-[200px] md:h-[240px] overflow-hidden rounded-3xl mb-6" fallback={<div className="h-full w-full rounded-3xl bg-mesh opacity-30 blur-2xl" />}>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background z-10 pointer-events-none" />
            <ClientOnly>
              <SkillsScene />
            </ClientOnly>
          </LazyCanvas>
          <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {visible.map((s, i) => (
            <motion.div key={s.name}
              layout
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: i * 0.03 }}
              onMouseMove={spotlight.onMouseMove}
              className="glass group relative overflow-hidden rounded-2xl p-4">
              <div className="flex items-center justify-between relative z-10">
                <div className="text-sm font-medium">{s.name}</div>
                <div className="text-xs text-neon-cyan">{s.level}</div>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/5 relative z-10">
                <motion.div
                  initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan" />
              </div>
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{ background: "radial-gradient(300px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.12), transparent 60%)" }} />
            </motion.div>
          ))}
        </motion.div>
        </div>

        <div className="grid gap-6">
          <div onMouseMove={spotlight.onMouseMove} className="glass group relative overflow-hidden rounded-3xl p-5">
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
              style={{ background: "radial-gradient(300px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.12), transparent 60%)" }} />
            <div className="relative z-10 mb-2 flex items-center justify-between">
              <div className="text-sm font-medium">Capability radar</div>
              <div className="text-xs text-muted-foreground">2026</div>
            </div>
            <div className="relative z-10 h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="oklch(1 0 0 / 0.1)" />
                  <PolarAngleAxis dataKey="k" tick={{ fill: "oklch(0.7 0.03 260)", fontSize: 11 }} />
                  <PolarRadiusAxis stroke="oklch(1 0 0 / 0.1)" tick={false} />
                  <Radar dataKey="A" stroke="oklch(0.75 0.2 295)" fill="oklch(0.72 0.22 295)" fillOpacity={0.35} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Ring value={92} label="Python" />
            <Ring value={88} label="SQL" />
            <Ring value={86} label="Power BI" />
          </div>

          <div onMouseMove={spotlight.onMouseMove} className="glass group relative overflow-hidden rounded-3xl p-5">
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
              style={{ background: "radial-gradient(300px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.12), transparent 60%)" }} />
            <div className="relative z-10 mb-2 flex items-center justify-between">
              <div className="text-sm font-medium">Learning activity</div>
              <div className="text-xs text-neon-emerald">+18% MoM</div>
            </div>
            <div className="relative z-10 h-40">
              <ResponsiveContainer>
                <AreaChart data={activity}>
                  <defs>
                    <linearGradient id="a1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.72 0.22 295)" stopOpacity={0.7} />
                      <stop offset="100%" stopColor="oklch(0.72 0.22 295)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="a2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="oklch(0.82 0.16 200)" stopOpacity={0.6} />
                      <stop offset="100%" stopColor="oklch(0.82 0.16 200)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="d" hide />
                  <Tooltip contentStyle={{ background: "oklch(0.17 0.035 265)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12, fontSize: 12 }} />
                  <Area type="monotone" dataKey="a" stroke="oklch(0.75 0.2 295)" fill="url(#a1)" strokeWidth={2} />
                  <Area type="monotone" dataKey="b" stroke="oklch(0.82 0.16 200)" fill="url(#a2)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
