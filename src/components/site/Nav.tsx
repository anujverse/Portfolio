import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Code2, Briefcase, Map, Mail } from "lucide-react";

const links = [
  { href: "#about", label: "About", icon: User },
  { href: "#skills", label: "Skills", icon: Code2 },
  { href: "#work", label: "Work", icon: Briefcase },
  { href: "#journey", label: "Journey", icon: Map },
  { href: "#contact", label: "Contact", icon: Mail },
];

export function Nav() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const ids = ["about", "skills", "work", "journey", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );
    ids.forEach((id) => document.getElementById(id) && observer.observe(document.getElementById(id)!));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Desktop top header */}
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed left-1/2 top-4 z-50 w-[min(96%,1100px)] -translate-x-1/2 max-md:hidden"
      >
        <div className="glass flex items-center justify-between rounded-full px-4 py-2 md:px-6 md:py-3 relative">
          <a href="#top" className="flex items-center gap-2">
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-neon-purple via-neon-blue to-neon-cyan">
              <span className="absolute inset-0 animate-pulse-glow rounded-full" />
              <span className="relative text-xs font-bold text-background">A</span>
            </span>
            <span className="font-semibold tracking-tight" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Anuj<span className="text-gradient">.dev</span></span>
          </a>

          <nav className="flex items-center gap-1">
            {links.map((l) => {
              const isActive = activeSection === l.href.slice(1);
              return (
                <a key={l.href} href={l.href}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                    isActive ? "text-foreground font-medium" : "text-muted-foreground hover:text-foreground"
                  }`}>
                  {isActive && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute inset-0 rounded-full bg-white/5 border border-white/5"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      style={{ zIndex: -1 }}
                    />
                  )}
                  {l.label}
                </a>
              );
            })}
          </nav>

          <a href="#contact"
            className="group relative inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue px-4 py-2 text-sm font-medium text-background shadow-[0_0_24px_oklch(0.72_0.22_295/0.5)] transition-transform hover:scale-[1.03]">
            <span className="h-1.5 w-1.5 rounded-full bg-neon-emerald shadow-[0_0_8px_oklch(0.78_0.18_155/0.9)]" />
            Available
          </a>
        </div>
      </motion.header>

      {/* Mobile bottom navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-background/80 backdrop-blur-2xl md:hidden">
        <div className="flex items-center justify-around px-2 pb-1 pt-2">
          {links.map((l) => {
            const Icon = l.icon;
            const isActive = activeSection === l.href.slice(1);
            return (
              <a
                key={l.href}
                href={l.href}
                className={`relative flex flex-col items-center gap-0.5 rounded-xl px-3 py-1 transition-colors ${
                  isActive ? "text-neon-cyan" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="mobileActiveNav"
                    className="absolute inset-0 rounded-xl bg-white/5"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className="relative h-5 w-5" />
                <span className="relative text-[10px] font-medium">{l.label}</span>
              </a>
            );
          })}
        </div>
      </nav>
    </>
  );
}
