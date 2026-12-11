import React, { useState } from 'react';
import { ExperienceItem } from '../data/portfolioContent';
import { Briefcase, ChevronRight, ChevronDown } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface ExperienceProps {
  experiences: ExperienceItem[];
}

export const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  const [expandedId, setExpandedId] = useState<string>(experiences[0]?.id || 'exp-1');

  return (
    <section
      id="experience"
      className="py-20 md:py-28 bg-white dark:bg-[#0D1019] border-b border-slate-200/80 dark:border-slate-800/80 relative overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-[#111827] dark:text-white tracking-tight uppercase">
              WORK EXPERIENCE
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] dark:bg-[#A78BFA] mx-auto mt-3 rounded-full" />
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto mt-4">
              Hands-on experience across visual design, brand assets, social campaigns, and analytics interface support.
            </p>
          </div>
        </ScrollReveal>

        {/* Clean Editorial Interactive Timeline Cards */}
        <div className="space-y-4">
          {experiences.map((exp, idx) => {
            const isExpanded = expandedId === exp.id;
            const indexLabel = `0${idx + 1}`;

            return (
              <ScrollReveal
                key={exp.id}
                direction="up"
                distance="sm"
                delay={idx * 80}
              >
                <div
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isExpanded
                      ? 'bg-[#FAFAF9] dark:bg-[#141826] border-[#7C3AED]/60 dark:border-[#A78BFA]/50 shadow-sm'
                      : 'bg-white dark:bg-[#111420] border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? '' : exp.id)}
                    className="w-full text-left p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                    aria-expanded={isExpanded}
                  >
                    <div className="flex items-start gap-4">
                      <span className="text-sm font-poppins font-extrabold text-[#7C3AED] dark:text-[#A78BFA] tabular-nums pt-0.5 shrink-0">
                        {indexLabel}
                      </span>
                      <div>
                        <h3 className="text-base sm:text-xl font-poppins font-bold text-slate-900 dark:text-white tracking-tight">
                          {exp.role}
                        </h3>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                            <Briefcase className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#A78BFA]" />
                            {exp.organisation}
                          </span>
                          <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                          <span className="text-slate-500 dark:text-slate-400 tabular-nums font-medium">
                            {exp.dates}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end sm:pl-4">
                      <span
                        className={`p-2 rounded-xl border transition-transform duration-300 ${
                          isExpanded
                            ? 'bg-[#7C3AED] border-[#7C3AED] text-white rotate-180'
                            : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="px-5 sm:px-7 pb-6 pt-1 pl-5 sm:pl-16 border-t border-slate-200/70 dark:border-slate-800/80">
                      <ul className="space-y-2.5 pt-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-2.5">
                            <ChevronRight className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA] shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Experience;
