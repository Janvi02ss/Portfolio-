import React from 'react';
import { EducationItem, AchievementItem } from '../data/portfolioContent';
import { GraduationCap, Award, School } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface EducationAchievementsProps {
  education: EducationItem[];
  achievements: AchievementItem[];
}

export const EducationAchievements: React.FC<EducationAchievementsProps> = ({
  education,
  achievements,
}) => {
  // Filter out High School as explicitly requested
  const filteredEducation = education.filter(
    (edu) => !edu.qualification.toLowerCase().includes('high school')
  );

  return (
    <section id="education" className="py-24 md:py-32 bg-white border-t border-slate-200/90 relative">
      <div className="max-w-4xl mx-auto px-6 sm:px-8">
        
        {/* Section Header */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-[#0F172A] tracking-tight uppercase">
              EDUCATION & LEADERSHIP
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] mx-auto mt-3 rounded-full" />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Education Column (Master's & Bachelor's) */}
          <div className="md:col-span-7 space-y-4">
            <ScrollReveal direction="up" distance="sm" delay={100}>
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
                <GraduationCap className="w-4 h-4 text-[#7C3AED]" />
                <h3 className="text-xs font-poppins font-bold uppercase tracking-wider text-slate-800">
                  Academic Qualifications
                </h3>
              </div>

              <div className="space-y-4">
                {filteredEducation.map((edu, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FAFAF9] rounded-2xl p-6 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
                      <span className="text-xs font-mono font-semibold text-[#7C3AED] uppercase">
                        {edu.qualification}
                      </span>
                      {(edu.status || edu.dates) && (
                        <span className="text-[11px] font-mono text-slate-500 bg-white px-2.5 py-0.5 rounded-full border border-slate-200 w-fit">
                          {edu.status || edu.dates}
                        </span>
                      )}
                    </div>

                    {edu.field && (
                      <h4 className="text-base font-poppins font-bold text-slate-900 mb-1">
                        {edu.field}
                      </h4>
                    )}

                    <p className="text-xs sm:text-sm text-slate-600 flex items-center gap-1.5 font-medium">
                      <School className="w-3.5 h-3.5 text-slate-400" />
                      <span>{edu.institution}</span>
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Leadership Column (Removed 'and Recognition' as requested) */}
          <div className="md:col-span-5 space-y-4">
            <ScrollReveal direction="up" distance="sm" delay={150}>
              <div className="flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
                <Award className="w-4 h-4 text-[#7C3AED]" />
                <h3 className="text-xs font-poppins font-bold uppercase tracking-wider text-slate-800">
                  Leadership
                </h3>
              </div>

              <div className="space-y-4">
                {achievements.map((ach, idx) => (
                  <div
                    key={idx}
                    className="bg-[#FAFAF9] rounded-2xl p-6 border border-slate-200/90 shadow-2xs"
                  >
                    <span className="text-xs font-mono font-semibold text-[#7C3AED] uppercase block mb-1">
                      {ach.role}
                    </span>

                    <h4 className="text-base font-poppins font-bold text-slate-900 mb-2">
                      {ach.organisation}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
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
