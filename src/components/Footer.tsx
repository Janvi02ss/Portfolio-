import React, { useState, useEffect } from 'react';
import { ArrowUp, Sparkles } from 'lucide-react';
import IndianTimeClock from './IndianTimeClock';

const DESIGN_MANTRAS = [
  'Empathy first, pixels second',
  'Clarity turns complexity into delight',
  'Every micro-interaction tells a story',
  'Designed for humans, crafted with intent',
];

export const Footer: React.FC = () => {
  const [mantraIdx, setMantraIdx] = useState(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const mantraTimer = setInterval(() => {
      setMantraIdx((prev) => (prev + 1) % DESIGN_MANTRAS.length);
    }, 4500);
    return () => clearInterval(mantraTimer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cycleMantra = () => {
    setMantraIdx((prev) => (prev + 1) % DESIGN_MANTRAS.length);
  };

  return (
    <footer className="bg-[#FAFAF9] dark:bg-[#06080E] py-8 sm:py-10 text-slate-900 dark:text-white relative overflow-hidden transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          
          {/* Live Indian Standard Time & Location */}
          <div className="px-4 py-2 rounded-xl bg-white dark:bg-[#111420] border border-slate-200/90 dark:border-slate-800 shadow-2xs">
            <IndianTimeClock variant="footer" />
          </div>

          {/* Interactive & Animated Design Mantra Cycler */}
          <button
            type="button"
            onClick={cycleMantra}
            className="group min-h-[40px] inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white dark:bg-[#111420] hover:bg-violet-50 dark:hover:bg-[#1A1633] border border-slate-200/90 dark:border-slate-800 hover:border-[#7C3AED]/50 transition-all duration-200 cursor-pointer"
            title="Click to view next design note"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#A78BFA] group-hover:rotate-12 transition-transform shrink-0" />
            <span className="font-editorial italic text-sm text-slate-700 dark:text-slate-200">
              {DESIGN_MANTRAS[mantraIdx]}
            </span>
          </button>

          {/* Back-to-Top Action */}
          <button
            type="button"
            onClick={scrollToTop}
            className="group min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111827] dark:bg-[#7C3AED]/20 hover:bg-[#7C3AED] dark:hover:bg-[#7C3AED] border border-transparent dark:border-[#7C3AED]/40 text-xs font-poppins font-bold uppercase tracking-wider text-white dark:text-[#DDD6FE] transition-all duration-200 cursor-pointer whitespace-nowrap"
            aria-label="Scroll back to top"
            title="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
