import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Section, SectionHeading } from "./Section";
import { Github, Linkedin, Twitter, MapPin, Rocket, Sparkles, BookOpen, Database, BarChart3, FileSpreadsheet, Award, Eye, X } from "lucide-react";
import { useSpotlight } from "@/hooks/use-spotlight";

const facts = [
  { icon: Rocket, label: "Certificates earned", value: 4 },
  { icon: BookOpen, label: "Tech club member", value: 1 },
  { icon: MapPin, label: "Based in", value: "Delhi" },
];

export function About() {
  const spotlight = useSpotlight();
  const [selectedCert, setSelectedCert] = useState<{ title: string; image: string } | null>(null);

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
                {[
                  { Icon: Github, href: "https://github.com/anujverse" },
                  { Icon: Linkedin, href: "https://www.linkedin.com/in/anuj-yadav-b94359327/" }
                ].map((item, i) => (
                  <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="glass grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition-colors hover:text-neon-cyan">
                    <item.Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid gap-6">
            <div className="grid grid-cols-3 gap-3">
              {facts.map((f, i) => {
                const isCert = f.label === "Certificates earned";
                const CardContent = (
                  <>
                    <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
                      style={{ background: "radial-gradient(120px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.12), transparent 60%)" }} />
                    <div className="relative z-10">
                      <f.icon className="h-5 w-5 text-neon-cyan" />
                      <div className="mt-3 text-3xl font-semibold text-gradient" style={{ fontFamily: "Space Grotesk" }}>{f.value}</div>
                      <div className="text-xs text-muted-foreground">{f.label}</div>
                    </div>
                  </>
                );

                return isCert ? (
                  <motion.a
                    href="#certificates"
                    key={f.label}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                    onMouseMove={spotlight.onMouseMove}
                    className="glass group relative overflow-hidden rounded-2xl p-4 hover:border-neon-cyan/50 hover:shadow-[0_0_15px_rgba(0,242,254,0.15)] transition-all block cursor-pointer"
                  >
                    {CardContent}
                  </motion.a>
                ) : (
                  <motion.div
                    key={f.label}
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                    onMouseMove={spotlight.onMouseMove}
                    className="glass group relative overflow-hidden rounded-2xl p-4"
                  >
                    {CardContent}
                  </motion.div>
                );
              })}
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
                    { y: "May 2026 — Aug 2026", t: "Data Analyst Intern at Graphura India Private Limited" },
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

          <div id="certificates" className="glass-strong group relative overflow-hidden rounded-3xl p-6 scroll-mt-24">
            <div className="pointer-events-none absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-mesh opacity-30 blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Award className="h-4 w-4 text-neon-cyan" />
                <span className="text-sm font-medium">Certificates earned</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    title: "Internship Completion Certificate",
                    org: "Graphura India Private Limited",
                    img: "/icc.png",
                  },
                  {
                    title: "Prompt Engineering Certificate",
                    org: "NSDC",
                    img: "/nsdc cert.png",
                  },
                  {
                    title: "GenAI Powered Data Analytics Job Simulation",
                    org: "Tata · Forage",
                    img: "/tata-cert.png",
                  },
                  {
                    title: "Data Analytics Job Simulation",
                    org: "Deloitte",
                    img: "/deloitte-cert.png",
                  },
                ].map((cert) => (
                  <div
                    key={cert.title}
                    onClick={() => setSelectedCert({ title: cert.title, image: cert.img })}
                    className="group/cert relative aspect-[4/3] cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-all duration-300 hover:border-neon-cyan/50 hover:shadow-[0_0_15px_rgba(0,242,254,0.15)]"
                  >
                    <img
                      src={cert.img}
                      alt={cert.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover/cert:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent p-3 flex flex-col justify-end opacity-90 group-hover/cert:opacity-100 transition-opacity">
                      <div className="text-[10px] font-semibold text-neon-cyan uppercase tracking-wider">{cert.org}</div>
                      <div className="text-xs font-medium text-foreground line-clamp-2 mt-0.5">{cert.title}</div>
                      <div className="absolute top-2 right-2 rounded-full bg-black/60 p-1.5 opacity-0 group-hover/cert:opacity-100 transition-opacity">
                        <Eye className="h-3.5 w-3.5 text-white" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden border border-white/15 bg-neutral-950 p-2 shadow-2xl cursor-default"
            >
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black/80 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              <div className="p-4 bg-neutral-950 text-center">
                <h3 className="text-base font-semibold text-foreground">{selectedCert.title}</h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
