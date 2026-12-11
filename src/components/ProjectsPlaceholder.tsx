import React, { useState } from 'react';
import { ExternalLink, ArrowUpRight, Layers, Palette, Layout } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export const ProjectsPlaceholder: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number>(1);

  const previewPillars = [
    {
      id: 0,
      label: 'Case Studies',
      subtitle: 'End-to-end UX research & flows',
      icon: Layout,
      accent: 'bg-violet-600',
    },
    {
      id: 1,
      label: 'Brand Campaigns',
      subtitle: 'Visual identity & digital creatives',
      icon: Palette,
      accent: 'bg-indigo-600',
    },
    {
      id: 2,
      label: 'Interface Systems',
      subtitle: 'Scalable UI kits & interactive screens',
      icon: Layers,
      accent: 'bg-purple-700',
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 md:py-28 bg-[#FAFAF9] dark:bg-[#090B11] border-b border-slate-200/80 dark:border-slate-800/80 relative transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        
        {/* Section Header */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-12 md:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-[#111827] dark:text-white tracking-tight uppercase">
              CHECK OUT MY WORK
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] dark:bg-[#A78BFA] mx-auto mt-3 rounded-full" />
          </div>
        </ScrollReveal>

        {/* Tactile Layered Folder-Inspired Showcase Card */}
        <ScrollReveal direction="up" distance="sm" delay={100}>
          <div className="relative pt-5">
            {/* Folder Tab Header Lip */}
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-t-2xl bg-[#16142A] dark:bg-[#171928] text-violet-200 text-xs font-poppins font-bold tracking-wider border-t border-x border-slate-800 ml-4 sm:ml-8">
              <span className="w-2 h-2 rounded-xs bg-[#A78BFA]" />
              <span>PORTFOLIO ARCHIVE · BEHANCE</span>
            </div>

            {/* Main Showcase Surface */}
            <div className="relative rounded-3xl rounded-tl-xl sm:rounded-tl-3xl bg-gradient-to-br from-[#131126] via-[#1A1638] to-[#0F1220] text-white p-7 sm:p-12 md:p-14 border border-slate-800 shadow-2xl overflow-hidden group transition-all duration-500 hover:border-[#7C3AED]/60">
              
              {/* Subtle Ambient Glows */}
              <div className="absolute -top-12 right-0 w-96 h-96 bg-[#7C3AED]/25 rounded-full blur-3xl pointer-events-none animate-float-1" />
              <div className="absolute -bottom-12 left-0 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none animate-float-2" />

              {/* Dot Grid Overlay */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.05]"
                style={{
                  backgroundImage: `radial-gradient(#FFFFFF 1.5px, transparent 1.5px)`,
                  backgroundSize: '24px 24px',
                }}
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                
                {/* Left Column: Exact Requested Copy & Actions */}
                <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
                  <p className="text-xl sm:text-2xl md:text-3xl font-poppins font-semibold text-white leading-snug max-w-xl mb-8 text-balance">
                    Explore my published case studies, brand design campaigns, and digital interface systems.
                  </p>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 w-full sm:w-auto">
                    <a
                      href="https://www.behance.net/janvigupta4"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn min-h-[44px] inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-poppins text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-xl hover:shadow-[0_0_25px_rgba(124,58,237,0.55)] hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                      title="Open Janvi Gupta's Behance Portfolio"
                    >
                      <span className="w-5 h-5 rounded-md bg-white text-[#7C3AED] text-[10px] font-black flex items-center justify-center">
                        Bē
                      </span>
                      <span>EXPLORE ON BEHANCE</span>
                      <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </a>

                    <a
                      href="https://janvi-portfolio2.vercel.app/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-poppins text-xs font-bold uppercase tracking-wider border border-white/20 transition-all duration-300 backdrop-blur-md cursor-pointer hover:-translate-y-0.5 whitespace-nowrap"
                    >
                      <span>LIVE SHOWCASE</span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                    </a>
                  </div>
                </div>

                {/* Right Column: Interactive Layered Visual Cards representing the 3 disciplines */}
                <div className="lg:col-span-5 flex flex-col gap-3">
                  {previewPillars.map((pillar) => {
                    const Icon = pillar.icon;
                    const isFocused = hoveredCard === pillar.id;
                    return (
                      <a
                        key={pillar.id}
                        href="https://www.behance.net/janvigupta4"
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setHoveredCard(pillar.id)}
                        className={`flex items-center justify-between gap-4 p-4 rounded-2xl border transition-all duration-300 cursor-pointer ${
                          isFocused
                            ? 'bg-white/15 border-violet-300/60 translate-x-1 shadow-lg'
                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className={`w-10 h-10 rounded-xl ${pillar.accent} text-white flex items-center justify-center shrink-0 shadow-md`}>
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-poppins font-bold text-sm sm:text-base text-white truncate">
                              {pillar.label}
                            </h3>
                            <p className="text-xs text-slate-300 truncate">
                              {pillar.subtitle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight className={`w-4 h-4 shrink-0 transition-transform duration-300 ${isFocused ? 'text-[#C4B5FD] translate-x-0.5 -translate-y-0.5' : 'text-slate-400'}`} />
                      </a>
                    );
                  })}
                </div>

              </div>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default ProjectsPlaceholder;
