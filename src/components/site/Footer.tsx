import { ArrowUp, Github, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/5 px-4 py-16 max-md:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-aurora opacity-30" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative mx-auto flex w-[min(96%,1200px)] flex-col items-center gap-8 text-center">
        <a href="#top" className="glass grid h-11 w-11 place-items-center rounded-full transition-transform hover:-translate-y-1">
          <ArrowUp className="h-4 w-4" />
        </a>
        <div className="text-5xl font-semibold tracking-tight md:text-7xl" style={{ fontFamily: "Space Grotesk" }}>
          Let's <span className="text-gradient">connect</span>.
        </div>
        <div className="flex gap-2">
          {[Github, Linkedin, Twitter].map((I, i) => (
            <a key={i} href="#" className="glass grid h-10 w-10 place-items-center rounded-full text-muted-foreground transition-colors hover:text-neon-cyan">
              <I className="h-4 w-4" />
            </a>
          ))}
        </div>
        <div className="text-xs text-muted-foreground">&copy; 2026 Anuj Yadav &middot; Crafted with data, code and curiosity.</div>
      </div>
    </footer>
  );
}
