import React from 'react';
import { ExperienceItem } from '../data/portfolioContent';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface ExperienceProps {
  experiences: ExperienceItem[];
}

export const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  return (
    <section
      id="experience"
      className="py-24 md:py-32 bg-gradient-to-b from-[#090D16] via-[#130D24] to-[#090D16] text-white border-t border-slate-800 relative overflow-hidden"
    >
      {/* Subtle ambient deep purple glow */}
      <div className="absolute top-12 left-1/4 w-96 h-96 bg-[#7C3AED]/12 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-80 h-80 bg-purple-700/12 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-white tracking-tight uppercase">
              WORK EXPERIENCE
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] mx-auto mt-3 rounded-full" />
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto mt-3">
              Hands-on background in visual design, brand assets, social campaigns, and dashboard interface support.
            </p>
          </div>
        </ScrollReveal>

        {/* Editorial Timeline Layout */}
        <div className="relative space-y-10">
          
          {/* Subtle vertical spine line */}
          <div className="hidden sm:block absolute top-4 bottom-4 left-[15px] w-[1px] bg-purple-500/25" />

          {experiences.map((exp, idx) => (
            <ScrollReveal
              key={exp.id}
              direction="up"
              distance="sm"
              delay={idx * 100}
            >
              <div className="relative sm:pl-12 group">
                
                {/* Timeline node */}
                <div className="hidden sm:flex absolute left-0 top-1.5 w-[31px] h-[31px] rounded-full bg-[#130D24] border border-purple-500/35 items-center justify-center transition-all duration-300 group-hover:border-[#A78BFA] group-hover:shadow-[0_0_12px_rgba(167,139,250,0.4)]">
                  <span className="w-2 h-2 rounded-full bg-[#DDD6FE] group-hover:bg-[#A78BFA] transition-colors" />
                </div>

                {/* Experience Banner Card */}
                <div className="bg-slate-900/85 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-purple-500/25 shadow-xl transition-all duration-300 group-hover:border-[#A78BFA]/60 group-hover:shadow-[0_0_28px_rgba(124,58,237,0.2)]">
                  
                  {/* Role Header & Date */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pb-4 mb-4 border-b border-purple-500/15">
                    <div>
                      <h3 className="text-lg sm:text-xl font-poppins font-black text-white tracking-tight">
                        {exp.role}
                      </h3>
                      <div className="text-xs font-semibold text-[#DDD6FE] mt-1 flex items-center gap-1.5 font-poppins">
                        <Briefcase className="w-3.5 h-3.5 text-[#A78BFA]" />
                        <span>{exp.organisation}</span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-poppins font-semibold tracking-wide text-[#DDD6FE] bg-purple-950/70 px-3.5 py-1.5 rounded-full border border-purple-500/30 w-fit">
                      <Calendar className="w-3.5 h-3.5 text-[#A78BFA]" />
                      <span>{exp.dates}</span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5">
                        <ChevronRight className="w-3.5 h-3.5 text-[#A78BFA] shrink-0 mt-1" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              </div>
            </ScrollReveal>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Experience;
