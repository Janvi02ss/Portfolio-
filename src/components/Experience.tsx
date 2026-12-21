import React from 'react';
import { ExperienceItem } from '../data/portfolioContent';
import ScrollReveal from './ScrollReveal';

interface ExperienceProps {
  experiences: ExperienceItem[];
}

export const Experience: React.FC<ExperienceProps> = ({ experiences }) => {
  return (
    <section
      id="experience"
      className="py-24 md:py-32 bg-[#F6EFF1]/65 dark:bg-[#191416] border-b border-[#E8DCE0] dark:border-[#2E2528] transition-colors duration-300"
    >
      <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <ScrollReveal direction="up" distance="sm">
          <div className="pb-8 border-b border-[#E4D5DA] dark:border-[#2E2528]">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-3">
              Career
            </p>
            <h2 className="font-playfair font-semibold text-3xl sm:text-4xl md:text-[2.6rem] text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
              Experience
            </h2>
          </div>
        </ScrollReveal>

        <div className="divide-y divide-[#E4D5DA] dark:divide-[#2E2528]">
          {experiences.map((exp, idx) => (
            <ScrollReveal key={exp.id} direction="up" distance="sm" delay={idx * 70}>
              <article className="py-9 md:py-11 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10">
                <div className="md:col-span-4 space-y-1">
                  <p className="text-sm font-medium text-[#9F475C] dark:text-[#E3A2B1] tabular-nums">
                    {exp.dates}
                  </p>
                  <p className="text-[15px] font-semibold text-[#1E1A1B] dark:text-[#F6EFF1]">
                    {exp.organisation}
                  </p>
                  {exp.location && (
                    <p className="text-xs text-[#6F6266] dark:text-[#A39499]">
                      {exp.location}
                    </p>
                  )}
                </div>

                <div className="md:col-span-8">
                  <h3 className="font-playfair font-semibold text-xl sm:text-2xl text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
                    {exp.role}
                  </h3>

                  <ul className="mt-4 space-y-2.5 text-[15px] text-[#5A4F52] dark:text-[#CFC3C7] leading-[1.7]">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 w-1.5 h-[1.5px] bg-[#C98595] dark:bg-[#E3A2B1] shrink-0"
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
