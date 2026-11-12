import React from 'react';
import { ArrowUp, FileText } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-slate-200 py-12 text-[#0F172A]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200">
          <div>
            <span className="text-xl font-poppins font-black tracking-tight text-[#0F172A]">
              JANVI GUPTA
            </span>
            <span className="block text-xs font-poppins font-bold uppercase tracking-wider text-purple-600 mt-0.5">
              Human-Centered UI/UX & Visual Design
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-poppins font-bold uppercase tracking-wider text-slate-700">
            <a href="#about" className="hover:text-purple-600 transition-colors">ABOUT</a>
            <a href="#experience" className="hover:text-purple-600 transition-colors">EXPERIENCE</a>
            <a href="#education" className="hover:text-purple-600 transition-colors">EDUCATION</a>
            <a href="#projects" className="hover:text-purple-600 transition-colors">SELECTED WORK</a>
            <a href="#contact" className="hover:text-purple-600 transition-colors">CONTACT</a>
          </div>

          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-slate-100 border border-slate-200 text-[#0F172A] hover:bg-purple-600 hover:text-white transition-all shadow-2xs hover:shadow-sm cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2 font-medium">
          <p>
            © {new Date().getFullYear()} Janvi Gupta. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="/assets/Janvi_Gupta_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-600 hover:underline font-poppins font-bold uppercase tracking-wider text-[11px] flex items-center gap-1"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume PDF</span>
            </a>
            <span className="text-slate-300">•</span>
            <span className="font-poppins font-bold uppercase tracking-wider text-[11px] text-slate-700">
              UI/UX PORTFOLIO
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
