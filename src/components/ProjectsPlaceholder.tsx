import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import VyaapaarSaathiModal from './VyaapaarSaathiModal';

const BEHANCE_URL = 'https://www.behance.net/janvigupta4';
const SHOWCASE_URL = 'https://janvi-portfolio2.vercel.app/';

export const ProjectsPlaceholder: React.FC = () => {
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);

  return (
    <section
      id="projects"
      className="py-24 md:py-32 bg-[#FAF7F4] dark:bg-[#131011] border-b border-[#E8DCE0] dark:border-[#2E2528] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <ScrollReveal direction="up" distance="sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#E8DCE0] dark:border-[#2E2528]">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-3">
                Featured Case Study
              </p>
              <h2 className="font-playfair font-semibold text-3xl sm:text-4xl md:text-[2.6rem] text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
                Selected Work
              </h2>
            </div>

            <a
              href={BEHANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#5A4F52] dark:text-[#CFC3C7] hover:text-[#9F475C] dark:hover:text-[#E3A2B1] transition-colors whitespace-nowrap shrink-0"
            >
              <span>All work on Behance</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </ScrollReveal>

        {/* Primary Featured Project: Vyaapaar Saathi (Unified Clean Card) */}
        <ScrollReveal direction="up" distance="sm" delay={80}>
          <article className="mt-12 rounded-2xl bg-white dark:bg-[#1C1618] border border-[#E8DCE0] dark:border-[#34282C] overflow-hidden shadow-sm">
            <div className="p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <p className="font-poppins text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9F475C] dark:text-[#E3A2B1]">
                  UI/UX CASE STUDY
                </p>
                <img
                  src="/assets/case-study/vs-logo.png"
                  alt="Vyaapaar Saathi logo"
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-lg object-cover"
                />
              </div>

              <button
                type="button"
                onClick={() => setIsCaseStudyOpen(true)}
                className="w-full block rounded-xl overflow-hidden border border-[#EAE0E3] dark:border-[#33272B] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E41]"
                aria-label="Open full Vyaapaar Saathi case study"
              >
                <img
                  src="/assets/case-study/vs-hero.jpg"
                  alt="Vyaapaar Saathi — Woman entrepreneur working at her sewing machine"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </button>

              <div className="mt-7 max-w-3xl">
                <h3 className="font-poppins font-bold text-3xl sm:text-4xl text-[#8B1E41] dark:text-[#E88FA6] tracking-tight">
                  Vyaapaar Saathi
                </h3>

                <p className="mt-4 text-[15px] sm:text-base text-[#5A4F52] dark:text-[#CFC3C7] leading-[1.8]">
                  A digital finance companion for women entrepreneurs, simplifying everyday financial record-keeping while connecting them with relevant government loan schemes and financial opportunities.
                </p>

                <div className="mt-6 pt-5 border-t border-[#EAE0E3] dark:border-[#2E2528] flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#1E1A1B] dark:text-[#F6EFF1]">
                  <span className="font-medium">User Experience Design</span>
                  <span className="text-[#D8C5CB] dark:text-[#403237]" aria-hidden="true">·</span>
                  <span>
                    <span className="text-[#6F6266] dark:text-[#A39499]">Field Research:</span>{' '}
                    <span className="font-medium">Sector 21 Market, Gujarat</span>
                  </span>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setIsCaseStudyOpen(true)}
                    className="group min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#8B1E41] hover:bg-[#731836] dark:bg-[#9F3256] dark:hover:bg-[#B43D64] text-white text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E41]"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>

                  <a
                    href={BEHANCE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group min-h-[44px] inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg border border-[#D8C5CB] dark:border-[#3D3035] hover:border-[#8B1E41] dark:hover:border-[#E88FA6] text-[#1E1A1B] dark:text-[#F6EFF1] hover:text-[#8B1E41] dark:hover:text-[#E88FA6] text-sm font-medium transition-colors duration-200 whitespace-nowrap"
                  >
                    <span>Explore on Behance</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </article>
        </ScrollReveal>

        {/* Quiet Archive Row */}
        <ScrollReveal direction="up" distance="sm" delay={120}>
          <div className="mt-16 pt-8 border-t border-[#E8DCE0] dark:border-[#2E2528] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm text-[#5A4F52] dark:text-[#CFC3C7]">
            <p>
              More case studies and design explorations are available on Behance and the live showcase.
            </p>
            <div className="flex items-center gap-6 shrink-0">
              <a
                href={BEHANCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#1E1A1B] dark:text-[#F6EFF1] hover:text-[#9F475C] dark:hover:text-[#E3A2B1] transition-colors whitespace-nowrap"
              >
                <span>Behance</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={SHOWCASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#1E1A1B] dark:text-[#F6EFF1] hover:text-[#9F475C] dark:hover:text-[#E3A2B1] transition-colors whitespace-nowrap"
              >
                <span>Live Showcase</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <VyaapaarSaathiModal
        isOpen={isCaseStudyOpen}
        onClose={() => setIsCaseStudyOpen(false)}
      />
    </section>
  );
};

export default ProjectsPlaceholder;
