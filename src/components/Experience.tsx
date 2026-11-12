import React from 'react';
import { ExperienceItem } from '../data/portfolioContent';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface ExperienceProps {
  experiences: ExperienceItem[];
}

export const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  return (
    <section id="experience" className="py-24 md:py-32 bg-[#FAFAF9] border-t border-slate-200/90 relative">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-[#0F172A] tracking-tight uppercase">
              WORK EXPERIENCE
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] mx-auto mt-3 rounded-full" />
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mt-3">
              Hands-on background in visual design, brand assets, social campaigns, and dashboard interface support.
            </p>
          </div>
        </ScrollReveal>

        {/* Editorial Timeline Layout */}
        <div className="relative space-y-10">
          
          {/* Subtle vertical spine line */}
          <div className="hidden sm:block absolute top-4 bottom-4 left-[15px] w-[1px] bg-slate-200" />

          {experiences.map((exp, idx) => (
            <ScrollReveal
              key={exp.id}
              direction="up"
              distance="sm"
              delay={idx * 100}
            >
              <div className="relative sm:pl-12 group">
                
                {/* Timeline node */}
                <div className="hidden sm:flex absolute left-0 top-1.5 w-[31px] h-[31px] rounded-full bg-white border border-slate-200 items-center justify-center transition-all duration-300 group-hover:border-[#7C3AED] group-hover:shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#0F172A] group-hover:bg-[#7C3AED] transition-colors" />
                </div>

                {/* Experience Content Box */}
                <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-2xs transition-all duration-300 group-hover:border-slate-300 group-hover:shadow-xs">
                  
                  {/* Role Header & Date */}
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-4 border-b border-slate-100">
                    <div>
                      <h3 className="text-lg sm:text-xl font-poppins font-black text-slate-900 tracking-tight">
                        {exp.role}
                      </h3>
                      <div className="text-xs font-semibold text-[#7C3AED] mt-1 flex items-center gap-1.5 font-poppins">
                        <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                        <span>{exp.organisation}</span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 bg-slate-50 px-3 py-1 rounded-full border border-slate-200/80 w-fit">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span>{exp.dates}</span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5">
                        <ChevronRight className="w-3.5 h-3.5 text-[#7C3AED] shrink-0 mt-1" />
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
