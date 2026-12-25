import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const RESUME_URL = 'https://drive.google.com/drive/folders/1_SAtcgPR2ocQhWOhpc3EnT3EwAED3JGr?usp=sharing';

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const navLinks = [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'projects', label: 'Selected Work', href: '#projects' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const sectionIds = ['about', 'projects', 'experience', 'education', 'contact'];

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const scrollPos = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          return;
        }
      }
      if (window.scrollY < 240) {
        setActiveSection('');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#FAF7F4]/95 dark:bg-[#131011]/95 backdrop-blur-md border-b border-[#E8DCE0] dark:border-[#2E2528]'
          : 'bg-[#fcf3f4]/90 dark:bg-[#140F12]/95 backdrop-blur-md border-b border-transparent'
      }`}
    >
      <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 h-16 flex items-center justify-between md:justify-end gap-6">
        {/* Mobile Theme Switch (keeps top-left free of repeated name) */}
        <button
          type="button"
          onClick={onToggleTheme}
          className="md:hidden min-w-[44px] min-h-[44px] -ml-2 inline-flex items-center justify-center rounded-lg text-[#5A4F52] dark:text-[#E2D7DB] hover:text-[#9F475C] dark:hover:text-[#F0AEC0] transition-colors cursor-pointer"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Desktop Navigation — Exact Order: About, Selected Work, Experience, Education, Contact */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[13px] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F475C] rounded-sm ${
                  isActive
                    ? 'text-[#9F475C] dark:text-[#F0AEC0] font-semibold'
                    : 'text-[#5A4F52] dark:text-[#E2D7DB] hover:text-[#1E1A1B] dark:hover:text-[#FFFFFF] font-medium'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#9F475C] dark:bg-[#E3A2B1] origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}

          <span className="w-px h-4 bg-[#E8DCE0] dark:bg-[#2E2528] shrink-0" aria-hidden="true" />

          <button
            type="button"
            onClick={onToggleTheme}
            className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-[#5A4F52] dark:text-[#E2D7DB] hover:text-[#9F475C] dark:hover:text-[#F0AEC0] hover:bg-[#F4E3E7]/70 dark:hover:bg-[#261D20] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F475C]"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium rounded-lg bg-[#1E1A1B] dark:bg-[#F6EFF1] text-[#FAF7F4] dark:text-[#1E1A1B] hover:bg-[#9F475C] dark:hover:bg-[#E3A2B1] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F475C]"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </nav>

        {/* Mobile Right Actions */}
        <div className="flex md:hidden items-center gap-2">

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-[#1E1A1B] dark:bg-[#F6EFF1] text-[#FAF7F4] dark:text-[#1E1A1B] text-xs font-medium whitespace-nowrap"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="min-w-[44px] min-h-[44px] -mr-2 inline-flex items-center justify-center rounded-lg text-[#1E1A1B] dark:text-[#F6EFF1] hover:text-[#9F475C] dark:hover:text-[#E3A2B1] transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <nav
          className="md:hidden bg-[#FAF7F4] dark:bg-[#131011] border-t border-b border-[#E8DCE0] dark:border-[#2E2528] px-5 py-3"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col divide-y divide-[#E8DCE0]/70 dark:divide-[#2E2528]/70">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`min-h-[46px] flex items-center justify-between text-sm transition-colors ${
                    isActive
                      ? 'text-[#9F475C] dark:text-[#E3A2B1] font-semibold'
                      : 'text-[#1E1A1B] dark:text-[#F6EFF1] font-normal'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <ArrowUpRight className="w-4 h-4" />}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
