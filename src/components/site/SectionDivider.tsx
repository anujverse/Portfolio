export function SectionDivider() {
  return (
    <div className="relative h-12 w-full overflow-hidden opacity-30 select-none pointer-events-none my-1">
      <svg className="w-full h-full" viewBox="0 0 1440 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path 
          d="M0,50 Q360,20 720,50 T1440,50" 
          fill="none" 
          stroke="url(#waveGrad)" 
          strokeWidth="1.5"
          className="animate-wave-slow"
        />
        <path 
          d="M0,50 Q360,80 720,50 T1440,50" 
          fill="none" 
          stroke="url(#waveGrad)" 
          strokeWidth="1"
          className="animate-wave-fast opacity-70"
        />
        <path 
          d="M0,50 Q360,50 720,50 T1440,50" 
          fill="none" 
          stroke="url(#waveGrad)" 
          strokeWidth="0.75"
          className="animate-wave-mid opacity-40"
        />
        <defs>
          <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="oklch(0.72 0.22 295 / 0)" />
            <stop offset="25%" stopColor="oklch(0.72 0.22 295 / 0.25)" />
            <stop offset="50%" stopColor="oklch(0.82 0.16 200 / 0.4)" />
            <stop offset="75%" stopColor="oklch(0.72 0.22 295 / 0.25)" />
            <stop offset="100%" stopColor="oklch(0.72 0.22 295 / 0)" />
          </linearGradient>
        </defs>
      </svg>
      <style>{`
        .animate-wave-slow {
          animation: wave-motion-1 16s ease-in-out infinite alternate;
        }
        .animate-wave-mid {
          animation: wave-motion-2 12s ease-in-out infinite alternate;
        }
        .animate-wave-fast {
          animation: wave-motion-3 8s ease-in-out infinite alternate;
        }
        @keyframes wave-motion-1 {
          0% { d: path("M0,50 Q360,15 720,50 T1440,50"); }
          50% { d: path("M0,40 Q360,60 720,40 T1440,40"); }
          100% { d: path("M0,60 Q360,25 720,60 T1440,60"); }
        }
        @keyframes wave-motion-2 {
          0% { d: path("M0,50 Q360,50 720,50 T1440,50"); }
          50% { d: path("M0,35 Q360,35 720,50 T1440,35"); }
          100% { d: path("M0,65 Q360,65 720,50 T1440,65"); }
        }
        @keyframes wave-motion-3 {
          0% { d: path("M0,50 Q360,75 720,50 T1440,50"); }
          50% { d: path("M0,60 Q360,30 720,60 T1440,60"); }
          100% { d: path("M0,45 Q360,85 720,45 T1440,45"); }
        }
      `}</style>
    </div>
  );
}
