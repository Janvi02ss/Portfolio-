import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { FreelanceProject } from '../data/portfolioContent';

const BEHANCE_URL = 'https://www.behance.net/janvigupta4';

interface ProjectsPlaceholderProps {
  projects: { id: string; visible: boolean }[];
  freelance: FreelanceProject;
  onOpenFreelance: () => void;
  onOpenVyaapaarSaathi: () => void;
}

export const ProjectsPlaceholder: React.FC<ProjectsPlaceholderProps> = ({
  projects,
  freelance,
  onOpenFreelance,
  onOpenVyaapaarSaathi,
}) => {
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

      const stickyTop = 80; // matches md:top-20
      const vsHeight = vsEl.offsetHeight; // untransformed height avoids scroll feedback loop
      const startY = stickyTop + vsHeight;
      const endY = stickyTop + 40;
      const folderTop = folderEl.getBoundingClientRect().top;

      const raw = (startY - folderTop) / Math.max(1, startY - endY);
      setStackProgress(Math.min(1, Math.max(0, raw)));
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

  const handleOpenVyaapaar = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onOpenVyaapaarSaathi();
  };

  const vsScale = 1 - stackProgress * 0.04; // 1 -> 0.96
  const vsOpacity = 1 - stackProgress * 0.15; // 1 -> 0.85

  return (
    <section
      id="projects"
      className="py-24 md:py-32 bg-[#FAF7F4] dark:bg-[#131011] border-b border-[#E8DCE0] dark:border-[#2E2528] transition-colors duration-300 overflow-x-clip"
    >
      <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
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
        <div className="mt-12 relative space-y-10 md:space-y-24">
          {/* Card 1: Vyapaar Saathi — Horizontal Editorial Showcase Split */}
          {isVsVisible && (
            <div
              ref={vsWrapRef}
              className="md:sticky md:top-20 z-10"
            >
              <article
                className="rounded-xl bg-white dark:bg-[#191417] border border-[#E8DCE0] dark:border-[#34282C] overflow-hidden origin-top will-change-transform shadow-[0_18px_46px_-28px_rgba(30,18,22,0.22)] dark:shadow-[0_24px_56px_-24px_rgba(0,0,0,0.65)]"
                style={{
                  transform: `scale(${vsScale.toFixed(4)})`,
                  opacity: Number(vsOpacity.toFixed(3)),
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* LEFT COLUMN: Clean Editorial Information Panel */}
                  <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-9 lg:p-11 xl:p-12 bg-white dark:bg-[#181315]">
                    <div>
                      {/* Top Index Number & App Icon */}
                      <div className="flex items-center justify-between gap-4 mb-7 sm:mb-9">
                        <span
                          aria-hidden="true"
                          className="font-extralight text-5xl sm:text-[3.5rem] leading-none tracking-[-0.04em] text-[#1E1A1B]/85 dark:text-[#F6EFF1]/85 tabular-nums select-none"
                        >
                          #01
                        </span>
                        <img
                          src="/assets/case-study/vs-logo.png"
                          alt="Vyaapaar Saathi logo"
                          width={34}
                          height={34}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded-md object-cover border border-[#EFE5E8] dark:border-[#35292D]"
                        />
                      </div>

                      {/* Refined Regular/Medium Project Heading */}
                      <h3 className="font-poppins font-normal text-2xl sm:text-[1.95rem] lg:text-[2.1rem] text-[#1E1A1B] dark:text-[#F6EFF1] tracking-[-0.02em] leading-[1.18]">
                        Vyaapaar Saathi
                      </h3>

                      <p className="mt-1.5 text-sm font-medium text-[#9F475C] dark:text-[#E3A2B1]">
                        User Experience Design
                      </p>

                      <p className="mt-4 text-[15px] text-[#5A4F52] dark:text-[#CFC3C7] leading-[1.7] max-w-md">
                        A digital platform designed to simplify financial and business record management for women entrepreneurs.
                      </p>

                      {/* Structured Hairline Pointer Box */}
                      <ul className="mt-6 border border-[#E6D9DD] dark:border-[#35282D] rounded-[4px] px-5 py-4 space-y-2.5 text-[13.5px] sm:text-sm text-[#3E3538] dark:text-[#DDD2D6] leading-[1.55]">
                        <li className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-[0.55em] w-1 h-1 rounded-full bg-[#9F475C] dark:bg-[#E3A2B1] shrink-0" />
                          <span>
                            <span className="font-medium text-[#1E1A1B] dark:text-[#F6EFF1]">Field Research:</span>{' '}
                            Sector 21 Market, Gujarat
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-[0.55em] w-1 h-1 rounded-full bg-[#9F475C] dark:bg-[#E3A2B1] shrink-0" />
                          <span>
                            <span className="font-medium text-[#1E1A1B] dark:text-[#F6EFF1]">Focus:</span>{' '}
                            Accessible financial management for women entrepreneurs
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-[0.55em] w-1 h-1 rounded-full bg-[#9F475C] dark:bg-[#E3A2B1] shrink-0" />
                          <span>
                            <span className="font-medium text-[#1E1A1B] dark:text-[#F6EFF1]">Applications Used:</span>{' '}
                            Figma, Google Scholar, FigJam
                          </span>
                        </li>
                      </ul>
                    </div>

                    {/* Primary & Secondary Actions */}
                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <a
                        href="/work/vyaapaar-saathi"
                        onClick={handleOpenVyaapaar}
                        className="group min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-[5px] bg-[#8B1E41] hover:bg-[#731836] dark:bg-[#9F3256] dark:hover:bg-[#B43D64] text-white text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E41] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#181315]"
                      >
                        <span>Read Case Study</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </a>

                      <a
                        href={BEHANCE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group min-h-[40px] inline-flex items-center gap-1 text-sm font-medium text-[#5A4F52] dark:text-[#CFC3C7] hover:text-[#8B1E41] dark:hover:text-[#E88FA6] transition-colors duration-200 whitespace-nowrap"
                      >
                        <span>Explore on Behance</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Textured Plum-Rose Showcase Stage + White Framed Mockup */}
                  <div className="lg:col-span-7 vs-editorial-stage flex items-center justify-center p-6 sm:p-10 lg:p-12 xl:p-14">
                    <a
                      href="/work/vyaapaar-saathi"
                      onClick={handleOpenVyaapaar}
                      aria-label="Open full Vyaapaar Saathi case study"
                      className="relative z-10 w-full block bg-white p-2.5 sm:p-3.5 rounded-[4px] shadow-[0_28px_60px_-18px_rgba(16,4,10,0.62)] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4DCE3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#3D1526] transition-transform duration-500 ease-out hover:-translate-y-1"
                    >
                      <div className="w-full overflow-hidden rounded-[2px] bg-[#FAF7F4]">
                        <img
                          src="/assets/case-study/vs-hero.jpg"
                          alt="Vyaapaar Saathi — Woman entrepreneur working at her sewing machine"
                          width={1487}
                          height={699}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          )}

          {/* Card 2: Graphic Design Projects (#02) — Matching Horizontal Editorial Split */}
          {isFreelanceVisible && (
            <div ref={folderWrapRef} className="relative z-20">
              <ScrollReveal direction="up" distance="sm">
                <article className="rounded-xl bg-white dark:bg-[#191417] border border-[#E8DCE0] dark:border-[#34282C] overflow-hidden shadow-[0_18px_46px_-28px_rgba(30,18,22,0.22)] dark:shadow-[0_24px_56px_-24px_rgba(0,0,0,0.65)]">
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* LEFT COLUMN: Clean Editorial Information Panel */}
                    <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-9 lg:p-11 xl:p-12 bg-white dark:bg-[#181315]">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-7 sm:mb-9">
                          <span
                            aria-hidden="true"
                            className="font-extralight text-5xl sm:text-[3.5rem] leading-none tracking-[-0.04em] text-[#1E1A1B]/85 dark:text-[#F6EFF1]/85 tabular-nums select-none"
                          >
                            #02
                          </span>
                        </div>

                        <h3 className="font-poppins font-normal text-2xl sm:text-[1.95rem] lg:text-[2.1rem] text-[#1E1A1B] dark:text-[#F6EFF1] tracking-[-0.02em] leading-[1.18]">
                          Graphic Design Projects
                        </h3>

                        <p className="mt-1.5 text-sm font-medium text-[#9F475C] dark:text-[#E3A2B1]">
                          Client Work / Freelance Projects
                        </p>

                        <p className="mt-4 text-[15px] text-[#5A4F52] dark:text-[#CFC3C7] leading-[1.7] max-w-md">
                          A curated collection of client-based visual design work spanning print menus and social media stories.
                        </p>

                        {/* Structured Hairline Pointer Box */}
                        <ul className="mt-6 border border-[#E6D9DD] dark:border-[#35282D] rounded-[4px] px-5 py-4 space-y-2.5 text-[13.5px] sm:text-sm text-[#3E3538] dark:text-[#DDD2D6] leading-[1.55]">
                          <li className="flex items-start gap-2.5">
                            <span aria-hidden="true" className="mt-[0.55em] w-1 h-1 rounded-full bg-[#9F475C] dark:bg-[#E3A2B1] shrink-0" />
                            <span>
                              <span className="font-medium text-[#1E1A1B] dark:text-[#F6EFF1]">Deliverables:</span>{' '}
                              Menu Design, Social Media Stories
                            </span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span aria-hidden="true" className="mt-[0.55em] w-1 h-1 rounded-full bg-[#9F475C] dark:bg-[#E3A2B1] shrink-0" />
                            <span>
                              <span className="font-medium text-[#1E1A1B] dark:text-[#F6EFF1]">Clients:</span>{' '}
                              The Healthy Whisk, Ber Gourmet
                            </span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span aria-hidden="true" className="mt-[0.55em] w-1 h-1 rounded-full bg-[#9F475C] dark:bg-[#E3A2B1] shrink-0" />
                            <span>
                              <span className="font-medium text-[#1E1A1B] dark:text-[#F6EFF1]">Focus:</span>{' '}
                              Social media posts &amp; graphic design
                            </span>
                          </li>
                        </ul>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <a
                          href="/work/freelance-projects"
                          onClick={handleOpenFolder}
                          className="group min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-[5px] bg-[#8B1E41] hover:bg-[#731836] dark:bg-[#9F3256] dark:hover:bg-[#B43D64] text-white text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E41] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#181315]"
                        >
                          <span>Open Projects</span>
                          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                        </a>
                      </div>
                    </div>

                    {/* RIGHT COLUMN: Textured Blush-Rose Stage Featuring the Maroon Folder */}
                    <a
                      href="/work/freelance-projects"
                      onClick={handleOpenFolder}
                      aria-label="Open Graphic Design Projects folder"
                      className="lg:col-span-7 freelance-editorial-stage flex flex-col items-center justify-center p-8 sm:p-12 lg:p-14 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8B1E41]"
                    >
                      <div className="relative z-10 folder-stage w-full flex justify-center">
                        <div
                          className={`relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px] transition-transform duration-500 ease-out ${
                            isFolderOpening
                              ? 'folder-opening'
                              : 'group-hover:-translate-y-2 group-hover:scale-[1.02]'
                          }`}
                        >
                          <img
                            src={freelance.folderImage.src}
                            alt={freelance.folderImage.alt}
                            width={freelance.folderImage.width}
                            height={freelance.folderImage.height}
                            loading="lazy"
                            className="w-full h-auto block select-none drop-shadow-[0_26px_38px_rgba(68,18,36,0.22)] dark:drop-shadow-[0_28px_46px_rgba(0,0,0,0.55)]"
                          />

                          {/* Subtle paper sheet peek behind folder front during hover/open */}
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute left-[16%] right-[16%] top-[20%] h-8 rounded-t-md bg-[#FAF7F4] border border-[#E4D5DA] transition-transform duration-500 ease-out -z-10 ${
                              isFolderOpening
                                ? '-translate-y-7 opacity-100'
                                : 'translate-y-0 opacity-0 group-hover:-translate-y-3 group-hover:opacity-100'
                            }`}
                          />
                        </div>
                      </div>

                      <span className="relative z-10 mt-6 inline-flex items-center gap-1.5 font-poppins text-sm font-medium text-[#8B1E41] dark:text-[#E88FA6] transition-transform duration-200 group-hover:translate-x-0.5">
                        {freelance.hint}
                      </span>
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            </div>
          )}
        </div>

        {/* Bottom Behance Link */}
        <ScrollReveal direction="up" distance="sm" delay={120}>
          <div className="mt-14 pt-7 border-t border-[#E8DCE0] dark:border-[#2E2528] flex justify-end text-sm">
            <a
              href={BEHANCE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-medium text-[#1E1A1B] dark:text-[#F6EFF1] hover:text-[#9F475C] dark:hover:text-[#E3A2B1] transition-colors whitespace-nowrap"
            >
              <span>Behance</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ProjectsPlaceholder;
