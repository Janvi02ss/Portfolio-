import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import VyaapaarSaathiModal from './VyaapaarSaathiModal';
import { FreelanceProject } from '../data/portfolioContent';

const BEHANCE_URL = 'https://www.behance.net/janvigupta4';
const SHOWCASE_URL = 'https://janvi-portfolio2.vercel.app/';

interface ProjectsPlaceholderProps {
  projects: { id: string; visible: boolean }[];
  freelance: FreelanceProject;
  onOpenFreelance: () => void;
}

export const ProjectsPlaceholder: React.FC<ProjectsPlaceholderProps> = ({
  projects,
  freelance,
  onOpenFreelance,
}) => {
  const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);
  const [isFolderOpening, setIsFolderOpening] = useState(false);
  const [stackProgress, setStackProgress] = useState(0);

  const folderWrapRef = useRef<HTMLDivElement>(null);
  const vsWrapRef = useRef<HTMLDivElement>(null);
  const openTimerRef = useRef<number | null>(null);

  const isVsVisible = projects.find((p) => p.id === 'vyaapaar-saathi')?.visible ?? true;
  const isFreelanceVisible =
    (projects.find((p) => p.id === 'freelance-projects')?.visible ?? true) && freelance.visible;

  // Lightweight scroll-driven scale/dim for the pinned Vyaapaar Saathi card on desktop
  useEffect(() => {
    if (!isVsVisible || !isFreelanceVisible) return;

    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      if (!mqDesktop.matches || mqReduce.matches) {
        setStackProgress(0);
        return;
      }
      const folderEl = folderWrapRef.current;
      const vsEl = vsWrapRef.current;
      if (!folderEl || !vsEl) return;

      const folderRect = folderEl.getBoundingClientRect();
      const vsRect = vsEl.getBoundingClientRect();
      const stickyTop = 96; // matches md:top-24
      const overlapStart = vsRect.bottom + 80;
      const overlapEnd = stickyTop + 48;

      if (folderRect.top >= overlapStart) {
        setStackProgress(0);
      } else if (folderRect.top <= overlapEnd) {
        setStackProgress(1);
      } else {
        const raw = (overlapStart - folderRect.top) / Math.max(1, overlapStart - overlapEnd);
        setStackProgress(Math.min(1, Math.max(0, raw)));
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    mqDesktop.addEventListener('change', onScroll);
    mqReduce.addEventListener('change', onScroll);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mqDesktop.removeEventListener('change', onScroll);
      mqReduce.removeEventListener('change', onScroll);
    };
  }, [isVsVisible, isFreelanceVisible]);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpenFolder = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Allow modified clicks (open in new tab/window) to behave natively
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onOpenFreelance();
      return;
    }

    if (isFolderOpening) return;
    setIsFolderOpening(true);
    openTimerRef.current = window.setTimeout(() => {
      setIsFolderOpening(false);
      onOpenFreelance();
    }, 460);
  };

  const vsScale = 1 - stackProgress * 0.04; // 1 -> 0.96
  const vsOpacity = 1 - stackProgress * 0.15; // 1 -> 0.85

  return (
    <section
      id="projects"
      className="py-24 md:py-32 bg-[#FAF7F4] dark:bg-[#131011] border-b border-[#E8DCE0] dark:border-[#2E2528] transition-colors duration-300 overflow-x-clip"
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

        {/* Stacked Project Cards */}
        <div className="mt-12 relative space-y-8 md:space-y-12">
          {/* Card 1: Vyaapaar Saathi (Pins on Desktop as Freelance Card Slides Over It) */}
          {isVsVisible && (
            <div
              ref={vsWrapRef}
              className="md:sticky md:top-24 z-10 origin-top will-change-transform"
              style={
                stackProgress > 0
                  ? {
                      transform: `scale(${vsScale.toFixed(4)})`,
                      opacity: Number(vsOpacity.toFixed(3)),
                      transition: 'transform 120ms linear, opacity 120ms linear',
                    }
                  : {
                      transition: 'transform 220ms ease-out, opacity 220ms ease-out',
                    }
              }
            >
              <article className="rounded-2xl bg-white dark:bg-[#1C1618] border border-[#E8DCE0] dark:border-[#34282C] overflow-hidden">
                <div className="p-6 sm:p-8 lg:p-10">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                    <p className="font-poppins text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9F475C] dark:text-[#E3A2B1]">
                      UI/UX CASE STUDY
                    </p>
                    <img
                      src="/assets/case-study/vs-logo.png"
                      alt="Vyaapaar Saathi logo"
                      width={32}
                      height={32}
                      loading="lazy"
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
                      width={1487}
                      height={699}
                      loading="lazy"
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
            </div>
          )}

          {/* Card 2: Freelance Projects (Centered Large Maroon Folder — Slides Up Over Vyaapaar Saathi on Desktop) */}
          {isFreelanceVisible && (
            <div ref={folderWrapRef} className="relative z-20">
              <ScrollReveal direction="up" distance="sm">
                <a
                  href="/work/freelance-projects"
                  onClick={handleOpenFolder}
                  aria-label={`${freelance.title} — ${freelance.hint}`}
                  className="group block w-full rounded-2xl bg-[#F8EFF2] dark:bg-[#22191D] border border-[#E4CFD6] dark:border-[#3D2D34] hover:border-[#8B1E41] dark:hover:border-[#E88FA6] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E41] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F4] dark:focus-visible:ring-offset-[#131011]"
                >
                  <div className="p-6 sm:p-8 lg:p-10">
                    {/* Top-left label aligned identically to UI/UX CASE STUDY */}
                    <p className="font-poppins text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-6 sm:mb-8">
                      {freelance.label}
                    </p>

                    {/* Centered Large Folder with Text Directly Inside */}
                    <div className="flex flex-col items-center">
                      <div className="folder-stage w-full flex justify-center">
                        <div
                          className={`relative w-full max-w-[360px] sm:max-w-[440px] md:max-w-[500px] transition-transform duration-500 ease-out ${
                            isFolderOpening
                              ? 'folder-opening'
                              : 'group-hover:-translate-y-1.5'
                          }`}
                        >
                          <img
                            src={freelance.folderImage.src}
                            alt={freelance.folderImage.alt}
                            width={freelance.folderImage.width}
                            height={freelance.folderImage.height}
                            loading="lazy"
                            className="w-full h-auto block select-none"
                          />

                          {/* Subtle paper sheet peek behind folder front during hover/open */}
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute left-[16%] right-[16%] top-[20%] h-8 rounded-t-md bg-[#FAF7F4] border border-[#E4D5DA] transition-transform duration-500 ease-out -z-10 ${
                              isFolderOpening
                                ? '-translate-y-7 opacity-100'
                                : 'translate-y-0 opacity-0 group-hover:-translate-y-2.5 group-hover:opacity-100'
                            }`}
                          />

                          {/* Text centered on the front face of the maroon folder */}
                          <div className="absolute inset-x-[12%] top-[28%] bottom-[12%] flex flex-col items-center justify-center text-center pointer-events-none select-none">
                            <h3 className="font-poppins font-bold text-2xl sm:text-3xl md:text-[2.15rem] text-[#FFF7F9] tracking-tight leading-tight">
                              {freelance.title}
                            </h3>
                            <p className="mt-1.5 font-poppins text-xs sm:text-sm font-medium text-[#F4D9E2] tracking-wide">
                              Graphic Design Projects
                            </p>
                            <span className="mt-4 inline-flex items-center gap-1 font-poppins text-xs sm:text-sm font-semibold text-[#FFF7F9]/90 transition-transform duration-200 group-hover:translate-x-0.5">
                              {freelance.hint}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Centered Tag Row Beneath Folder */}
                      <ul
                        className="mt-6 sm:mt-8 flex flex-wrap justify-center gap-2"
                        aria-label="Project categories"
                      >
                        {freelance.tags.map((tag) => (
                          <li
                            key={tag}
                            className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#191316] border border-[#E4D2D8] dark:border-[#3A2B31] text-xs font-medium text-[#4A3F43] dark:text-[#DDD0D4]"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </a>
              </ScrollReveal>
            </div>
          )}
        </div>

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
