const tech = ["Python", "SQL", "Power BI", "Excel", "Pandas", "NumPy", "Matplotlib", "Jupyter", "VS Code", "Machine Learning", "EDA", "Data Analysis", "Prompt Engineering"];

export function Marquee() {
  return (
    <div className="relative w-full overflow-hidden border-y border-white/5 py-6">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-transparent to-background" style={{ zIndex: 2 }} />
      <div className="flex gap-10 whitespace-nowrap" style={{ animation: "marquee 40s linear infinite" }}>
        {[...tech, ...tech].map((t, i) => (
          <span key={i} className="text-2xl font-semibold text-muted-foreground/50 md:text-3xl" style={{ fontFamily: "Space Grotesk" }}>
            {t} <span className="text-neon-purple">✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes marquee { from { transform: translateX(0);} to { transform: translateX(-50%);} }`}</style>
    </div>
  );
}