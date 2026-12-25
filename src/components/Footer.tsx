import React from 'react';
import { ArrowUp } from 'lucide-react';
import IndianTimeClock from './IndianTimeClock';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1B1417] dark:bg-[#090708] py-8 transition-colors duration-300">
      <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B8A8AE]">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
          <span className="text-[#FAF7F4] font-medium">Janvi Gupta</span>
          <span className="text-[#524248]" aria-hidden="true">·</span>
          <span>Copyright © 2026</span>
          <span className="text-[#524248]" aria-hidden="true">·</span>
          <span className="text-[#E0C7D0]">
            Made with love &lt;3 — has my heart &amp; soul into it
          </span>
          <span className="text-[#524248]" aria-hidden="true">·</span>
          <IndianTimeClock variant="footer" />
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="group min-h-[40px] inline-flex items-center gap-1.5 text-xs font-medium text-[#CFC3C7] hover:text-[#E8A6B6] transition-colors cursor-pointer whitespace-nowrap"
          aria-label="Scroll back to top"
        >
          <span>Back to top</span>
          <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
