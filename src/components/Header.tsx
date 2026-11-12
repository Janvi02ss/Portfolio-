import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, ExternalLink } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Identify active section in viewport
      const sections = ['about', 'experience', 'education', 'projects', 'contact'];
      const scrollPos = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          return;
        }
      }
      if (window.scrollY < 200) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: 'ABOUT', href: '#about' },
    { id: 'experience', label: 'EXPERIENCE', href: '#experience' },
    { id: 'education', label: 'EDUCATION', href: '#education' },
    { id: 'projects', label: 'MY WORK', href: '#projects' },
    { id: 'contact', label: 'CONTACT', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 py-3 shadow-2xs'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        
        {/* Janvi Gupta in Clean Editorial Typography */}
        <a href="#top" className="group focus:outline-none">
          <span className="text-lg font-poppins font-black tracking-tight text-[#0F172A] group-hover:text-[#7C3AED] transition-colors">
            Janvi Gupta
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6" aria-label="Main Navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`text-xs font-poppins font-semibold tracking-wide transition-colors relative py-1 ${
                  isActive
                    ? 'text-[#7C3AED] font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#7C3AED] rounded-full" />
                )}
              </a>
            );
          })}

          <span className="w-px h-4 bg-slate-200 mx-1" />

          {/* Resume PDF Action Button */}
          <a
            href="/assets/Janvi_Gupta_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-poppins font-bold rounded-full bg-[#0F172A] hover:bg-[#7C3AED] text-white transition-all duration-200 shadow-2xs hover:shadow-xs cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            title="Open Janvi Gupta's Resume (PDF)"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume</span>
            <ExternalLink className="w-3 h-3 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          <a
            href="/assets/Janvi_Gupta_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-1 rounded-full bg-[#0F172A] text-white text-xs font-poppins font-bold shadow-xs"
            aria-label="Open Resume PDF"
          >
            <FileText className="w-3 h-3" />
            <span>Resume</span>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-slate-800 hover:text-[#7C3AED] transition-colors focus:outline-none cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 text-slate-800" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-6 py-5 shadow-lg animate-fadeIn">
          <nav className="flex flex-col gap-3.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-sm font-poppins py-1 transition-colors ${
                  activeSection === link.id
                    ? 'text-[#7C3AED] font-bold'
                    : 'text-slate-800 hover:text-[#7C3AED] font-medium'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-slate-200">
              <a
                href="/assets/Janvi_Gupta_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-xs py-2.5 bg-[#0F172A] hover:bg-[#7C3AED] text-white rounded-xl flex items-center justify-center gap-2 font-poppins font-bold shadow-xs transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Open Resume (PDF)</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
