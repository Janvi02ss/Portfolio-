import React from 'react';
import { ArrowUp, FileText } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-slate-200/90 py-12 text-[#0F172A]">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-100">
          <div>
            <span className="text-lg font-poppins font-black tracking-tight text-[#0F172A]">
              Janvi Gupta
            </span>
            <span className="block text-[11px] font-mono uppercase tracking-wider text-[#7C3AED] mt-0.5 font-semibold">
              Human-Centered UI/UX & Visual Design
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-poppins font-bold uppercase tracking-wider text-slate-600">
            <a href="#about" className="hover:text-[#7C3AED] transition-colors">ABOUT</a>
            <a href="#experience" className="hover:text-[#7C3AED] transition-colors">EXPERIENCE</a>
            <a href="#education" className="hover:text-[#7C3AED] transition-colors">EDUCATION</a>
            <a href="#projects" className="hover:text-[#7C3AED] transition-colors">MY WORK</a>
            <a href="#contact" className="hover:text-[#7C3AED] transition-colors">CONTACT</a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full bg-slate-50 border border-slate-200 text-slate-700 hover:bg-[#0F172A] hover:text-white transition-all duration-200 shadow-2xs hover:shadow-xs cursor-pointer"
            aria-label="Scroll to top"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2 font-mono">
          <p>
            © {new Date().getFullYear()} Janvi Gupta. Crafted with intention.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="/assets/Janvi_Gupta_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#7C3AED] hover:underline font-semibold flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume PDF</span>
            </a>
            <span className="text-slate-300">·</span>
            <span className="text-slate-500">
              Designer Portfolio
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
