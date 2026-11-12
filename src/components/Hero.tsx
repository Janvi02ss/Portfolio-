import React, { useState, useRef } from 'react';
import { ArrowDown, FileText, MousePointer, Layers, Palette, ExternalLink, Code2, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const FigmaIcon: React.FC<{ className?: string }> = ({ className = "w-3.5 h-3.5" }) => (
  <svg className={className} viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 28.5C19 33.7467 14.7467 38 9.5 38C4.25329 38 0 33.7467 0 28.5C0 23.2533 4.25329 19 9.5 19H19V28.5Z" fill="#0ACF83"/>
    <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#1ABCFE"/>
    <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
    <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
    <path d="M19 19V38H28.5C33.7467 38 38 33.7467 38 28.5C38 23.2533 33.7467 19 28.5 19H19Z" fill="#A259FF"/>
  </svg>
);

export const Hero: React.FC = () => {
  const [activeChip, setActiveChip] = useState<string | null>('figma');
  const toolbarRef = useRef<HTMLDivElement>(null);

  const uiChips = [
    {
      id: 'figma',
      label: 'Figma Prototyping',
      icon: FigmaIcon,
      isHighlighted: true,
      highlightStyle: 'bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 text-white border-purple-400 shadow-lg shadow-purple-500/25 ring-2 ring-purple-300 scale-105',
    },
    {
      id: 'research',
      label: 'User Research & Flows',
      icon: MousePointer,
      isHighlighted: true,
      highlightStyle: 'bg-gradient-to-r from-amber-500 via-rose-500 to-pink-600 text-white border-amber-300 shadow-lg shadow-rose-500/25 ring-2 ring-amber-300 scale-105',
    },
    {
      id: 'systems',
      label: 'Design Systems & Grids',
      icon: Layers,
      isHighlighted: false,
      highlightStyle: 'bg-white text-slate-800 border-slate-200 hover:border-purple-300 hover:bg-purple-50/50',
    },
    {
      id: 'ia',
      label: 'Information Architecture',
      icon: Sparkles,
      isHighlighted: false,
      highlightStyle: 'bg-white text-slate-800 border-slate-200 hover:border-purple-300 hover:bg-purple-50/50',
    },
    {
      id: 'visual',
      label: 'Visual Hierarchy & Typography',
      icon: Palette,
      isHighlighted: false,
      highlightStyle: 'bg-white text-slate-800 border-slate-200 hover:border-purple-300 hover:bg-purple-50/50',
    },
  ];

  const scrollToolbar = (direction: 'left' | 'right') => {
    if (toolbarRef.current) {
      const scrollAmount = direction === 'left' ? -220 : 220;
      toolbarRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[720px] h-[400px] bg-gradient-to-tr from-purple-400/15 via-violet-300/15 to-indigo-300/15 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-64 right-10 w-72 h-72 bg-purple-200/20 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="text-center flex flex-col items-center">
          
          {/* Central Profile Picture with Floating UI Elements */}
          <div className="relative mb-8 group">
            {/* Outer soft glowing purple rings */}
            <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-purple-500/25 via-violet-500/20 to-indigo-500/25 blur-lg opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <div className="absolute -inset-1 rounded-full border-2 border-dashed border-purple-400/40 animate-spin [animation-duration:28s] pointer-events-none" />

            {/* Main Profile Image Circle */}
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-60 md:h-60 rounded-full overflow-hidden border-4 border-white shadow-2xl bg-slate-100">
              <img
                src="/assets/profile.jpg"
                alt="Janvi Gupta - UI/UX Designer"
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                loading="eager"
              />
            </div>

            {/* Floating Element 1: "Hi, this is Janvi 👋" with cursor only (no Figma cursor label) and animated waving hand */}
            <div className="absolute -top-3 -right-6 sm:-right-10 md:-right-14 bg-white/95 backdrop-blur-md border border-slate-200/90 shadow-lg rounded-2xl px-4 py-2.5 flex items-center gap-3 animate-float select-none">
              <div className="w-7 h-7 rounded-lg bg-purple-600 text-white flex items-center justify-center shadow-xs">
                <MousePointer className="w-3.5 h-3.5 fill-current" />
              </div>
              <div className="text-left font-poppins font-black text-xs sm:text-sm text-slate-900 leading-tight flex items-center gap-1.5">
                <span>Hi, this is Janvi</span>
                <span className="animate-wave text-base">👋</span>
              </div>
            </div>

            {/* Floating Element 2: UI/UX Code & Curiosity badge */}
            <div className="absolute -bottom-4 -left-6 sm:-left-12 md:-left-16 bg-[#0F172A] text-white backdrop-blur-md border border-slate-700 shadow-xl rounded-2xl px-4 py-2.5 flex items-center gap-3 animate-float-reverse select-none">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-purple-600 to-indigo-500 text-white flex items-center justify-center shadow-xs">
                <Code2 className="w-3.5 h-3.5" />
              </div>
              <div className="text-left">
                <div className="text-[11px] font-mono text-purple-400 font-bold leading-tight">
                  &lt;CuriousAboutUX /&gt;
                </div>
                <div className="text-[10px] text-slate-300 font-medium leading-tight">
                  Driven by human behavior & empathy
                </div>
              </div>
            </div>
          </div>

          {/* Headline and Narrative */}
          <div className="max-w-3xl space-y-3">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-poppins font-black text-[#0F172A] tracking-tight leading-tight">
              JANVI GUPTA
            </h1>

            <p className="text-sm sm:text-base md:text-lg font-poppins font-bold uppercase tracking-wider text-purple-600">
              Human-Centered Design • UI/UX • Digital Experiences
            </p>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed pt-1">
              Creative designer focused on understanding user needs and crafting intuitive, accessible, and meaningful digital interactions through thoughtful research and design systems.
            </p>
          </div>

          {/* Action Buttons with Purple Styling */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {/* Primary Purple Resume Button */}
            <a
              href="/assets/Janvi_Gupta_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-purple-600 text-white font-poppins text-xs font-bold uppercase tracking-wider hover:bg-purple-700 transition-all shadow-md hover:shadow-xl hover:scale-105 active:scale-95 cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>VIEW RESUME (PDF)</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {/* Explore Work Button */}
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-slate-800 font-poppins text-xs font-bold uppercase tracking-wider border border-slate-300 hover:border-purple-400 hover:text-purple-600 hover:bg-purple-50/40 transition-all shadow-xs hover:shadow-sm cursor-pointer"
            >
              <span>ABOUT ME</span>
              <ArrowDown className="w-3.5 h-3.5 text-slate-500" />
            </a>
          </div>

          {/* Animated, Moving Interactive Toolbar with Highlighted Figma & Research */}
          <div className="mt-12 pt-8 border-t border-slate-200/80 w-full max-w-3xl">
            <div className="flex items-center justify-between mb-3 px-2">
              <span className="text-[11px] font-poppins font-bold uppercase tracking-wider text-slate-400">
                INTERACTIVE UI/UX TOOLKIT (TAP OR SLIDE)
              </span>
              {/* Arrow navigation to move toolbars */}
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => scrollToolbar('left')}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-700 transition-colors cursor-pointer shadow-2xs"
                  aria-label="Slide toolkit left"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => scrollToolbar('right')}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-purple-100 text-slate-600 hover:text-purple-700 transition-colors cursor-pointer shadow-2xs"
                  aria-label="Slide toolkit right"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Smooth Scrollable Toolbar with Highlights */}
            <div
              ref={toolbarRef}
              className="flex items-center gap-3 overflow-x-auto py-3 px-2 scroll-smooth no-scrollbar"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {uiChips.map((chip) => {
                const Icon = chip.icon;
                const isSelected = activeChip === chip.id;
                return (
                  <button
                    key={chip.id}
                    onClick={() => setActiveChip(isSelected ? null : chip.id)}
                    className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-2xl border text-xs font-poppins font-bold whitespace-nowrap transition-all duration-300 cursor-pointer shrink-0 ${
                      chip.isHighlighted
                        ? chip.highlightStyle
                        : isSelected
                        ? 'bg-purple-600 text-white border-purple-600 shadow-md scale-105'
                        : chip.highlightStyle
                    } hover:scale-105 active:scale-95`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{chip.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
