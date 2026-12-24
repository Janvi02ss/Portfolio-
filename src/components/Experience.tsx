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
      className="relative py-24 md:py-32 experience-ambient-bg border-b border-[#E8DCE0] dark:border-[#2E2528] transition-colors duration-300 overflow-x-clip"
    >
      {/* Subtle architectural dot-grid overlay fading smoothly into canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 experience-grid-overlay [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,black_30%,transparent_100%)]"
      />

      <div className="relative z-10 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <ScrollReveal direction="up" distance="sm">
          <div className="pb-9 border-b border-[#E8DCE0] dark:border-[#2E2528] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-poppins text-[11px] font-medium tracking-[0.24em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-3">
                Career
              </p>
              <h2 className="font-playfair font-semibold not-italic text-3xl sm:text-4xl md:text-[2.65rem] text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
                Experience
              </h2>
            </div>

            <p className="text-sm font-normal text-[#6A5D61] dark:text-[#B8A8AE] max-w-sm">
              Roles and collaborations shaping my visual craft and design thinking.
            </p>
          </div>
        </ScrollReveal>

        {/* Animated Editorial Experience Cards with Vertical Timeline Spine */}
        <div className="relative mt-12">
          {/* Quiet Vertical Timeline Rail (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[24px] top-6 bottom-6 w-px bg-gradient-to-b from-[#E3B9C5] via-[#E8DCE0] to-transparent dark:from-[#9F475C]/60 dark:via-[#2E2528] dark:to-transparent"
          />

          <div className="space-y-6 md:space-y-7">
            {experiences.map((exp, idx) => (
              <ScrollReveal
                key={exp.id}
                direction="up"
                distance="md"
                delay={idx * 110}
              >
                <div className="group relative md:pl-16">
                  {/* Animated Timeline Node (Desktop) */}
                  <span
                    aria-hidden="true"
                    className="hidden md:flex absolute left-[17px] top-9 w-[15px] h-[15px] rounded-full bg-[#FAF7F4] dark:bg-[#161214] border-2 border-[#C78596] dark:border-[#9F475C] items-center justify-center transition-all duration-300 group-hover:scale-125 group-hover:border-[#8B1E41] dark:group-hover:border-[#E88FA6] group-hover:shadow-[0_0_0_5px_rgba(159,71,92,0.14)]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9F475C] dark:bg-[#E3A2B1] transition-transform duration-300 group-hover:scale-110" />
                  </span>

                  <article className="rounded-xl bg-white/92 dark:bg-[#1C1619]/92 backdrop-blur-[2px] border border-[#E8DCE0] dark:border-[#32262B] p-6 sm:p-8 lg:p-9 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#CFA1AE] dark:hover:border-[#7B4052] hover:shadow-[0_22px_48px_-24px_rgba(139,30,65,0.16)] dark:hover:shadow-[0_24px_52px_-24px_rgba(0,0,0,0.65)]">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-10 items-start">
                      {/* Left Meta Column */}
                      <div className="md:col-span-4 space-y-1.5">
                        <div className="flex items-center gap-3">
                          <span className="font-extralight text-xl text-[#9F475C] dark:text-[#E3A2B1] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px w-6 bg-[#E1C6CF] dark:bg-[#49323B] transition-all duration-300 group-hover:w-10 group-hover:bg-[#9F475C] dark:group-hover:bg-[#E3A2B1]"
                          />
                          <p className="text-sm font-medium text-[#9F475C] dark:text-[#E3A2B1] tabular-nums">
                            {exp.dates}
                          </p>
                        </div>

                        <p className="font-poppins text-base font-semibold text-[#1E1A1B] dark:text-[#F6EFF1] pt-1">
                          {exp.organisation}
                        </p>

                        {exp.location && (
                          <p className="text-xs font-normal tracking-wide text-[#6F6266] dark:text-[#A89A9F]">
                            {exp.location}
                          </p>
                        )}
                      </div>

                      {/* Right Role & Clean Upright Descriptions (Zero Dashes, Zero Italics) */}
                      <div className="md:col-span-8">
                        <h3 className="font-poppins font-medium not-italic text-xl sm:text-[1.45rem] text-[#1E1A1B] dark:text-[#F6EFF1] tracking-[-0.015em] transition-colors duration-200 group-hover:text-[#8B1E41] dark:group-hover:text-[#E88FA6]">
                          {exp.role}
                        </h3>

                        <div className="mt-4 space-y-3 font-poppins font-normal not-italic text-[14.5px] sm:text-[15.5px] text-[#4E4347] dark:text-[#D5C8CD] leading-[1.75]">
                          {exp.responsibilities.map((resp, rIdx) => (
                            <p key={rIdx} className="max-w-2xl">
                              {resp}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
