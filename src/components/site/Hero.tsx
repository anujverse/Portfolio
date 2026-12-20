import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ClientOnly } from "./ClientOnly";
import { HeroScene } from "./HeroScene";
import { ArrowUpRight, Download, Sparkles } from "lucide-react";

const phrases = ["Aspiring Data Scientist", "Data Analyst", "Problem Solver", "AI Enthusiast"];

function Typing() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = phrases[i];
    const t = setTimeout(() => {
      if (!del) {
        const next = word.slice(0, text.length + 1);
        setText(next);
        if (next === word) setTimeout(() => setDel(true), 1400);
      } else {
        const next = word.slice(0, text.length - 1);
        setText(next);
        if (next === "") { setDel(false); setI((i + 1) % phrases.length); }
      }
    }, del ? 40 : 80);
    return () => clearTimeout(t);
  }, [text, del, i]);
  return (
    <span className="text-gradient">{text}<span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-1 bg-neon-cyan align-middle" /></span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden pt-20 md:pt-28">
      {/* aurora background */}
      <div className="pointer-events-none absolute inset-0 bg-aurora animate-aurora" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-mesh opacity-30 blur-3xl" />

      <div className="relative mx-auto grid min-h-[calc(100svh-6rem)] w-[min(96%,1200px)] grid-cols-1 items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative z-10 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8 }}
            className="glass inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-neon-cyan" />
            Portfolio · 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.9 }}
            className="font-semibold leading-[0.95] tracking-tight"
            style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "clamp(2.6rem, 7vw, 5.6rem)" }}>
            I decode <span className="text-gradient">data</span> to build the<br />
            <Typing />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-xl text-base text-muted-foreground md:text-lg">
            I'm Anuj Yadav — an aspiring data scientist building machine learning workflows, analyzing complex datasets, and designing interactive dashboards.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.8 }}
            className="flex flex-wrap items-center gap-3">
            <a href="#work"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan px-6 py-3 text-sm font-medium text-background shadow-[0_10px_40px_-10px_oklch(0.72_0.22_295/0.8)] transition-transform hover:scale-[1.03]">
              View selected work
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href="/Anuj_CV_2.0.pdf" download="Anuj_CV_2.0.pdf" target="_blank" rel="noopener noreferrer"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-white/10">
              <Download className="h-4 w-4" /> Resume
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 1 }}
            className="mt-6 grid max-w-lg grid-cols-3 gap-4">
            {[
              { k: "BCA", v: "Student at MERI" },
              { k: "3+", v: "Projects shipped" },
              { k: "3", v: "Certificates earned", href: "#certificates" },
            ].map((s) =>
              s.href ? (
                <a key={s.v} href={s.href} className="glass rounded-2xl px-4 py-3 hover:border-neon-cyan/50 hover:shadow-[0_0_15px_rgba(0,242,254,0.15)] transition-all block">
                  <div className="text-2xl font-semibold text-gradient" style={{ fontFamily: "Space Grotesk" }}>{s.k}</div>
                  <div className="text-xs text-muted-foreground">{s.v}</div>
                </a>
              ) : (
                <div key={s.v} className="glass rounded-2xl px-4 py-3">
                  <div className="text-2xl font-semibold text-gradient" style={{ fontFamily: "Space Grotesk" }}>{s.k}</div>
                  <div className="text-xs text-muted-foreground">{s.v}</div>
                </div>
              )
            )}
          </motion.div>
        </div>

        {/* 3D scene */}
        <div className="relative h-[420px] w-full md:h-[560px] lg:h-[640px]">
          <div className="absolute inset-0 rounded-[2rem]">
            <ClientOnly fallback={<div className="h-full w-full rounded-[2rem] bg-mesh opacity-30 blur-2xl" />}>
              <HeroScene />
            </ClientOnly>
          </div>

          {/* floating code snippet */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }}
            className="glass absolute -left-2 top-8 hidden max-w-[260px] rounded-2xl p-3 text-[11px] font-mono text-muted-foreground md:block">
            <div className="mb-2 flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-400/70" />
              <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
            </div>
            <pre className="whitespace-pre-wrap"><span className="text-neon-purple">class</span> <span className="text-neon-cyan">Anuj</span>:<br />
              {"  "}skills = [<span className="text-neon-emerald">'Python'</span>, <span className="text-neon-emerald">'SQL'</span>]<br />
              {"  "}tools = [<span className="text-neon-emerald">'Power BI'</span>, <span className="text-neon-emerald">'Pandas'</span>]<br />
              {"  "}passion = <span className="text-neon-emerald">'Data Science'</span></pre>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.1, duration: 0.8 }}
            className="glass absolute -bottom-2 right-0 hidden items-center gap-3 rounded-2xl px-4 py-3 md:flex">
            <div className="relative h-9 w-9 overflow-hidden rounded-full bg-gradient-to-br from-neon-purple to-neon-cyan">
              <div className="absolute inset-0 animate-pulse-glow" />
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Interactive 3D flow</div>
              <div className="text-sm font-medium">Data-driven visuals</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-xs text-muted-foreground">
        Scroll to explore ↓
      </motion.div>
    </section>
  );
}
