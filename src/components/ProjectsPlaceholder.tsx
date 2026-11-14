import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export const ProjectsPlaceholder: React.FC = () => {
  return (
    <section id="projects" className="py-24 md:py-32 bg-[#FAFAF9] border-t border-slate-200/90 relative">
      <div className="max-w-5xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-[#0F172A] tracking-tight uppercase">
              CHECK OUT MY WORK
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] mx-auto mt-3 rounded-full" />
          </div>
        </ScrollReveal>

        {/* Single Unified High-Impact UI/UX Work Banner */}
        <ScrollReveal direction="up" distance="sm" delay={120}>
          <div className="relative rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A] text-white p-8 sm:p-14 md:p-16 border border-slate-800 shadow-2xl overflow-hidden group transition-all duration-500 hover:border-[#7C3AED]/60 hover:shadow-[0_20px_60px_rgba(124,58,237,0.22)]">
            
            {/* Background animated ambient lighting */}
            <div className="absolute -top-10 right-0 w-96 h-96 bg-[#7C3AED]/25 rounded-full blur-3xl pointer-events-none animate-float-1 group-hover:bg-[#7C3AED]/40 transition-all duration-700" />
            <div className="absolute -bottom-10 left-0 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none animate-float-2" />

            {/* Subtle architectural dot grid */}
            <div
              className="absolute inset-0 pointer-events-none opacity-[0.06]"
              style={{
                backgroundImage: `radial-gradient(#FFFFFF 1.5px, transparent 1.5px)`,
                backgroundSize: '24px 24px',
              }}
            />

            <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
              
              {/* Enlarged & Animated UI/UX Narrative Body */}
              <p className="text-base sm:text-xl md:text-2xl font-medium text-slate-100 max-w-2xl mx-auto leading-relaxed mb-9 transition-transform duration-500 group-hover:-translate-y-0.5">
                From generative user research and detailed information architecture to wireframing, interactive Figma prototypes, and complete design systems. Explore my published case studies, brand design campaigns, and digital interface systems.
              </p>

              {/* Core Pillars inline */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm font-poppins font-medium text-[#DDD6FE] mb-10 pb-6 border-b border-white/15 w-full max-w-2xl">
                <span className="transition-colors duration-300 hover:text-white">User Research</span>
                <span className="text-white/30">·</span>
                <span className="transition-colors duration-300 hover:text-white">Wireframing</span>
                <span className="text-white/30">·</span>
                <span className="transition-colors duration-300 hover:text-white">Interactive Prototyping</span>
                <span className="text-white/30">·</span>
                <span className="transition-colors duration-300 hover:text-white">Design Systems</span>
              </div>

              {/* Primary "Explore on Behance" Action Button */}
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href="https://www.behance.net/janvigupta4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-poppins text-xs sm:text-sm font-black uppercase tracking-wider transition-all duration-300 shadow-xl hover:shadow-[0_0_25px_rgba(124,58,237,0.55)] hover:scale-105 active:scale-95 cursor-pointer"
                  title="Open Janvi Gupta's Behance Portfolio"
                >
                  <span className="w-5 h-5 rounded-md bg-white text-[#7C3AED] text-[10px] font-black flex items-center justify-center">
                    Bē
                  </span>
                  <span>EXPLORE ON BEHANCE</span>
                  <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>

                {/* Secondary Live Prototype link */}
                <a
                  href="https://janvi-portfolio2.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-poppins text-xs font-bold uppercase tracking-wider border border-white/20 transition-all duration-300 backdrop-blur-md cursor-pointer hover:scale-105 active:scale-95"
                >
                  <span>LIVE SHOWCASE</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>

            </div>

          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default ProjectsPlaceholder;
