import React from 'react';
import { EducationItem, AchievementItem } from '../data/portfolioContent';
import ScrollReveal from './ScrollReveal';

interface EducationAchievementsProps {
  education: EducationItem[];
  achievements: AchievementItem[];
}

export const EducationAchievements: React.FC<EducationAchievementsProps> = ({
  education,
  achievements,
}) => {
  const filteredEducation = education.filter(
    (edu) => !edu.qualification.toLowerCase().includes('high school')
  );

  return (
    <section
      id="education"
      className="py-24 md:py-32 bg-[#FAF7F4] dark:bg-[#131011] border-b border-[#E8DCE0] dark:border-[#2E2528] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal direction="up" distance="sm">
          <div className="pb-8 border-b border-[#E8DCE0] dark:border-[#2E2528]">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-3">
              Academic Background
            </p>
            <h2 className="font-playfair font-semibold text-3xl sm:text-4xl md:text-[2.6rem] text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
              Education
            </h2>
          </div>
        </ScrollReveal>

        <div className="divide-y divide-[#E8DCE0] dark:divide-[#2E2528]">
          {filteredEducation.map((edu, idx) => (
            <ScrollReveal key={idx} direction="up" distance="sm" delay={idx * 70}>
              <div className="py-9 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10">
                <div className="md:col-span-4 space-y-1">
                  <p className="text-sm font-medium text-[#9F475C] dark:text-[#E3A2B1] tabular-nums">
                    {edu.status || edu.dates}
                  </p>
                  <p className="text-sm text-[#6F6266] dark:text-[#A39499]">
                    {edu.qualification}
                  </p>
                </div>

                <div className="md:col-span-8">
                  {edu.field && (
                    <h3 className="font-playfair font-semibold text-xl sm:text-2xl text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight leading-snug">
                      {edu.field}
                    </h3>
                  )}
                  <p className="mt-2 text-[15px] text-[#5A4F52] dark:text-[#CFC3C7]">
                    {edu.institution}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}

          {achievements.map((ach, idx) => (
            <ScrollReveal
              key={`ach-${idx}`}
              direction="up"
              distance="sm"
              delay={(filteredEducation.length + idx) * 70}
            >
              <div className="py-9 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10">
                <div className="md:col-span-4 space-y-1">
                  <p className="text-sm font-medium text-[#9F475C] dark:text-[#E3A2B1]">
                    Leadership
                  </p>
                  <p className="text-sm text-[#6F6266] dark:text-[#A39499]">
                    {ach.role}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <h3 className="font-playfair font-semibold text-xl sm:text-2xl text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight leading-snug">
                    {ach.organisation}
                  </h3>
                  <p className="mt-2 text-[15px] text-[#5A4F52] dark:text-[#CFC3C7] leading-[1.7]">
                    {ach.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationAchievements;
