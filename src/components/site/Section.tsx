import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.7 }}
      className="mx-auto mb-8 max-w-2xl text-center">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
        <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan shadow-[0_0_8px_oklch(0.82_0.16_200/0.9)]" />
        {eyebrow}
      </div>
      <h2 className="text-4xl font-semibold tracking-tight md:text-5xl" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
        {title}
      </h2>
      {description && <p className="mt-4 text-muted-foreground">{description}</p>}
    </motion.div>
  );
}

export function Section({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative w-full px-4 py-16 md:py-24 ${className}`}>
      <div className="mx-auto w-[min(96%,1200px)]">{children}</div>
    </section>
  );
}