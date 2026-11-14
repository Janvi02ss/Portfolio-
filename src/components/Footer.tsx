import React, { useState, useEffect } from 'react';
import { ArrowUp, Clock, Sparkles } from 'lucide-react';

const DESIGN_MANTRAS = [
  'Empathy first, pixels second',
  'Clarity turns complexity into delight',
  'Every micro-interaction tells a story',
  'Designed for humans, crafted with intent',
];

export const Footer: React.FC = () => {
  const [mantraIdx, setMantraIdx] = useState(0);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('');
      }
    };

    updateClock();
    const clockTimer = setInterval(updateClock, 30000);
    return () => clearInterval(clockTimer);
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const mantraTimer = setInterval(() => {
      setMantraIdx((prev) => (prev + 1) % DESIGN_MANTRAS.length);
    }, 4000);
    return () => clearInterval(mantraTimer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cycleMantra = () => {
    setMantraIdx((prev) => (prev + 1) % DESIGN_MANTRAS.length);
  };

  return (
    <footer className="bg-[#060911] border-t border-slate-800/80 py-10 text-white relative overflow-hidden">
      {/* Subtle bottom accent glow */}
      <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[28rem] h-32 bg-[#7C3AED]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Useful Live Local Time & Availability Pulse for Recruiters */}
          <div className="flex items-center gap-3 text-xs text-slate-300 bg-slate-900/80 border border-slate-800 px-4 py-2 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <Clock className="w-3.5 h-3.5 text-[#A78BFA]" />
            <span className="font-poppins font-medium">
              India (IST){istTime ? ` · ${istTime}` : ''}
            </span>
          </div>

          {/* Interactive & Animated Design Mantra Cycler */}
          <button
            type="button"
            onClick={cycleMantra}
            className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/60 hover:bg-purple-950/50 border border-slate-800 hover:border-purple-500/40 transition-all duration-300 cursor-pointer"
            title="Click to cycle design note"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#A78BFA] group-hover:rotate-12 transition-transform" />
            <span
              key={mantraIdx}
              className="font-editorial italic text-sm text-slate-200 transition-opacity duration-500"
            >
              {DESIGN_MANTRAS[mantraIdx]}
            </span>
          </button>

          {/* Animated Back-to-Top Action */}
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#7C3AED]/15 hover:bg-[#7C3AED] border border-[#7C3AED]/40 text-xs font-poppins font-bold uppercase tracking-wider text-[#DDD6FE] hover:text-white transition-all duration-300 cursor-pointer hover:shadow-[0_0_20px_rgba(124,58,237,0.45)]"
            aria-label="Scroll back to top"
            title="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-1" />
          </button>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
