import React from 'react';
import { EducationItem, AchievementItem } from '../data/portfolioContent';
import { GraduationCap, Award, School } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import educationBackdrop from '../assets/images/education_studio_backdrop_1797015514940.jpg';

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
      className="py-20 md:py-28 relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-[#F5F3EE] dark:bg-[#0A0C14] transition-colors duration-300"
    >
      {/* Architectural Studio Backdrop Image with Measured Contrast Scrim */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={educationBackdrop}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-45 dark:opacity-30 scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F5]/90 via-[#FAF8F5]/82 to-[#FAF8F5]/92 dark:from-[#090B11]/92 dark:via-[#090B11]/85 dark:to-[#090B11]/95 backdrop-blur-[1.5px]" />
      </div>

      <div className="max-w-5xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Section Header with Editorial Playfair Display Typography */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-playfair font-bold text-3xl sm:text-4xl md:text-5xl text-[#111827] dark:text-white tracking-tight text-balance">
              Education &amp; Leadership
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] dark:bg-[#A78BFA] mx-auto mt-3.5 rounded-full" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Education Column */}
          <div className="md:col-span-7 space-y-4">
            <ScrollReveal direction="up" distance="sm" delay={80}>
              <div className="flex items-center gap-2.5 mb-4 pb-2.5 border-b border-slate-900/10 dark:border-white/10">
                <GraduationCap className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                <h3 className="font-playfair italic font-semibold text-lg text-slate-900 dark:text-white">
                  Academic Qualifications
                </h3>
              </div>

              <div className="space-y-4">
                {filteredEducation.map((edu, idx) => (
                  <div
                    key={idx}
                    className="bg-white/90 dark:bg-[#121624]/90 backdrop-blur-md rounded-2xl p-6 border border-slate-200/90 dark:border-slate-700/70 shadow-sm hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-all duration-200"
                  >
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA] mb-2">
                      <span>{edu.qualification}</span>
                      {(edu.status || edu.dates) && (
                        <>
                          <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">·</span>
                          <span className="text-slate-600 dark:text-slate-300 tabular-nums font-medium">
                            {edu.status || edu.dates}
                          </span>
                        </>
                      )}
                    </div>

                    {edu.field && (
                      <h4 className="font-playfair font-bold text-xl sm:text-2xl text-slate-900 dark:text-white mb-2 leading-snug">
                        {edu.field}
                      </h4>
                    )}

                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-center gap-2 font-medium">
                      <School className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0" />
                      <span>{edu.institution}</span>
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Leadership Column */}
          <div className="md:col-span-5 space-y-4">
            <ScrollReveal direction="up" distance="sm" delay={140}>
              <div className="flex items-center gap-2.5 mb-4 pb-2.5 border-b border-slate-900/10 dark:border-white/10">
                <Award className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
                <h3 className="font-playfair italic font-semibold text-lg text-slate-900 dark:text-white">
                  Leadership
                </h3>
              </div>

              <div className="space-y-4">
                {achievements.map((ach, idx) => (
                  <div
                    key={idx}
                    className="bg-white/90 dark:bg-[#121624]/90 backdrop-blur-md rounded-2xl p-6 border border-slate-200/90 dark:border-slate-700/70 shadow-sm hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 transition-all duration-200"
                  >
                    <span className="text-xs font-semibold text-[#7C3AED] dark:text-[#A78BFA] block mb-1.5">
                      {ach.role}
                    </span>

                    <h4 className="font-playfair font-bold text-xl sm:text-2xl text-slate-900 dark:text-white mb-2.5 leading-snug">
                      {ach.organisation}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {ach.description}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
};

export default EducationAchievements;
