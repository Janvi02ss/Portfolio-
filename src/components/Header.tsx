import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, ExternalLink, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const sections = ['craft', 'about', 'experience', 'education', 'projects', 'contact'];
      const scrollPos = window.scrollY + 140;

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
    { id: 'craft', label: 'UI/UX', href: '#craft' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'projects', label: 'My Work', href: '#projects' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`max-w-5xl mx-auto pointer-events-auto transition-all duration-300 rounded-2xl border ${
          isScrolled
            ? 'bg-white/90 dark:bg-[#111420]/90 backdrop-blur-md border-slate-200/90 dark:border-slate-800 shadow-sm py-2.5 px-4 sm:px-5'
            : 'bg-white/65 dark:bg-[#111420]/65 backdrop-blur-sm border-slate-200/60 dark:border-slate-800/60 py-2.5 px-4 sm:px-5'
        }`}
      >
        <div className="flex items-center justify-between md:justify-end gap-4">
          {/* Mobile Left Anchor: Quick Theme Toggle so mobile stays balanced without adding top-left name */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={onToggleTheme}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-100/90 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 transition-colors cursor-pointer"
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>
          </div>

          {/* Desktop Navigation with Roll-Over Link Animation */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`roll-link text-xs font-poppins font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 py-1 ${
                    isActive
                      ? 'text-[#7C3AED] dark:text-[#A78BFA]'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  <span className="roll-link-inner h-[1.25em]">
                    <span>{link.label}</span>
                    <span aria-hidden="true" className="text-[#7C3AED] dark:text-[#A78BFA]">
                      {link.label}
                    </span>
                  </span>
                </a>
              );
            })}

            <span className="w-px h-4 bg-slate-200 dark:bg-slate-700 mx-0.5 shrink-0" />

            {/* Light / Dark Mode Switch */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-xl bg-slate-100/90 dark:bg-slate-800/90 hover:bg-violet-100 dark:hover:bg-violet-950/60 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80 transition-all duration-200 cursor-pointer shrink-0"
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Primary Resume Action Button */}
            <a
              href="https://drive.google.com/drive/folders/1_SAtcgPR2ocQhWOhpc3EnT3EwAED3JGr?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 px-4 py-2 text-xs font-poppins font-bold rounded-xl bg-[#111827] dark:bg-[#7C3AED] hover:bg-[#7C3AED] dark:hover:bg-[#6D28D9] text-white transition-all duration-200 shadow-2xs hover:shadow-sm cursor-pointer whitespace-nowrap shrink-0"
              title="Open Janvi Gupta's Resume"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
              <ExternalLink className="w-3 h-3 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </nav>

          {/* Mobile Right Actions: Resume + Burger (touch targets >= 44px) */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href="https://drive.google.com/drive/folders/1_SAtcgPR2ocQhWOhpc3EnT3EwAED3JGr?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] dark:bg-[#7C3AED] text-white text-xs font-poppins font-bold shadow-xs whitespace-nowrap"
              aria-label="Open Resume"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-slate-100/90 dark:bg-slate-800/80 text-slate-800 dark:text-slate-100 border border-slate-200/80 dark:border-slate-700/80 hover:text-[#7C3AED] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 max-w-5xl mx-auto pointer-events-auto rounded-2xl bg-white/95 dark:bg-[#111420]/95 backdrop-blur-lg border border-slate-200 dark:border-slate-800 px-5 py-4 shadow-xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`min-h-[44px] flex items-center justify-between px-3 rounded-xl text-sm font-poppins transition-colors ${
                  activeSection === link.id
                    ? 'bg-violet-50 dark:bg-violet-950/50 text-[#7C3AED] dark:text-[#A78BFA] font-bold'
                    : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 font-medium'
                }`}
              >
                <span>{link.label}</span>
                {activeSection === link.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] dark:bg-[#A78BFA]" />
                )}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
