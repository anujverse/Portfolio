import { motion } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { Github, Linkedin, Twitter, MapPin, Rocket, Sparkles, BookOpen, Database, BarChart3, FileSpreadsheet } from "lucide-react";
import { useSpotlight } from "@/hooks/use-spotlight";

const facts = [
  { icon: Rocket, label: "Certificates earned", value: 2 },
  { icon: BookOpen, label: "Tech club member", value: 1 },
  { icon: MapPin, label: "Based in", value: "Delhi" },
];

export function About() {
  const spotlight = useSpotlight();
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title={<>A student who <span className="text-gradient">thinks in data</span></>}
        description="I move between Python, SQL, and dashboards — building analytics projects that turn raw numbers into actionable insights."
      />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.9fr]">
        <div className="flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            onMouseMove={spotlight.onMouseMove}
            className="glass-strong group relative overflow-hidden rounded-3xl p-6">
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
              style={{ background: "radial-gradient(350px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.1), transparent 60%)" }} />
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-mesh opacity-40 blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-2xl ring-2 ring-white/10">
                  <img src="/anuj.jpg.jpeg" alt="Anuj Yadav" className="h-full w-full object-cover" />
                </div>
                <div>
                  <div className="text-lg font-semibold">Anuj Yadav</div>
                  <div className="text-sm text-muted-foreground">BCA Student · Data Science Aspirant · Delhi</div>
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                I'm a BCA student at Management Education & Research Institute, Delhi. I work with SQL, Excel, and Power BI to clean, analyze, and visualize data. My focus is on building machine learning workflows and interactive dashboards that tell a story.
              </p>
              <div className="mt-6 flex gap-2">
                {[Github, Linkedin, Twitter].map((I, i) => (
                  <a key={i} href="#" className="glass grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:text-neon-cyan">
                    <I className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6">
            <div className="grid grid-cols-3 gap-3">
              {facts.map((f, i) => (
                <motion.div key={f.label}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                  onMouseMove={spotlight.onMouseMove}
                  className="glass group relative overflow-hidden rounded-2xl p-4">
                  <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                    style={{ background: "radial-gradient(120px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.12), transparent 60%)" }} />
                  <div className="relative z-10">
                    <f.icon className="h-5 w-5 text-neon-cyan" />
                    <div className="mt-3 text-3xl font-semibold text-gradient" style={{ fontFamily: "Space Grotesk" }}>{f.value}</div>
                    <div className="text-xs text-muted-foreground">{f.label}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              onMouseMove={spotlight.onMouseMove}
              className="glass group relative overflow-hidden rounded-3xl p-6">
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                style={{ background: "radial-gradient(350px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.1), transparent 60%)" }} />
              <div className="relative z-10">
                <div className="mb-4 text-sm uppercase tracking-widest text-muted-foreground">Timeline</div>
                <ol className="relative space-y-5 border-l border-white/10 pl-6">
                  {[
                    { y: "2026", t: "Data Analyst Intern at Graphura India Private Limited" },
                    { y: "2024", t: "BCA Student at Management Education & Research Institute, Delhi" },
                    { y: "2022", t: "Passed Senior Secondary at Spring Meadows School" },
                  ].map((e, i) => (
                    <li key={i} className="relative">
                      <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-gradient-to-br from-neon-purple to-neon-cyan shadow-[0_0_12px_oklch(0.72_0.22_295/0.8)]" />
                      <div className="text-xs uppercase tracking-widest text-neon-cyan">{e.y}</div>
                      <div className="text-sm text-foreground/90">{e.t}</div>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="glass-strong group relative overflow-hidden rounded-3xl p-6">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-mesh opacity-30 blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Database className="h-4 w-4 text-neon-cyan" />
                <span className="text-sm font-medium">Tech proficiency</span>
              </div>
              <div className="grid gap-4">
                {[
                  { icon: BarChart3, label: "Python", level: 92, color: "from-neon-purple to-neon-blue" },
                  { icon: Database, label: "SQL", level: 88, color: "from-neon-cyan to-neon-emerald" },
                  { icon: FileSpreadsheet, label: "Excel / Power BI", level: 86, color: "from-neon-pink to-neon-purple" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <s.icon className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{s.label}</span>
                      </div>
                      <span className="text-xs text-neon-cyan">{s.level}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                        className={`h-full rounded-full bg-gradient-to-r ${s.color}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-strong group relative overflow-hidden rounded-3xl p-6">
            <div className="pointer-events-none absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-mesh opacity-30 blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-4 w-4 text-neon-cyan" />
                <span className="text-sm font-medium">Currently focused on</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Machine Learning", "Power BI Dashboards", "Python EDA", "SQL Optimization", "Prompt Engineering"].map((topic) => (
                  <span key={topic} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
