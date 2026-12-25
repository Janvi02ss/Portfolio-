import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import PhoneMockup from './PhoneMockup';
import { FreelanceProject } from '../data/portfolioContent';

const BEHANCE_URL = 'https://www.behance.net/janvigupta4';

interface ProjectsPlaceholderProps {
  projects: { id: string; visible: boolean }[];
  freelance: FreelanceProject;
  onOpenFreelance: () => void;
  onOpenVyaapaarSaathi: () => void;
  onOpenMIndicator: () => void;
}

export const ProjectsPlaceholder: React.FC<ProjectsPlaceholderProps> = ({
  projects,
  freelance,
  onOpenFreelance,
  onOpenVyaapaarSaathi,
  onOpenMIndicator,
}) => {
  const [isFolderOpening, setIsFolderOpening] = useState(false);
  const [vsStackProgress, setVsStackProgress] = useState(0);
  const [miStackProgress, setMiStackProgress] = useState(0);

  const vsWrapRef = useRef<HTMLDivElement>(null);
  const miWrapRef = useRef<HTMLDivElement>(null);
  const folderWrapRef = useRef<HTMLDivElement>(null);
  const openTimerRef = useRef<number | null>(null);

  const isVsVisible = projects.find((p) => p.id === 'vyaapaar-saathi')?.visible ?? true;
  const isMiVisible = projects.find((p) => p.id === 'm-indicator')?.visible ?? true;
  const isFreelanceVisible =
    (projects.find((p) => p.id === 'freelance-projects')?.visible ?? true) && freelance.visible;

  // Lightweight scroll-driven scale/dim for pinned cards on desktop (untransformed sticky wrappers prevent scroll-back glitch)
  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId: number | null = null;

    const calcProgress = (
      pinnedEl: HTMLDivElement | null,
      nextEl: HTMLDivElement | null,
      stickyTop: number
    ) => {
      if (!pinnedEl || !nextEl) return 0;
      const pinnedHeight = pinnedEl.offsetHeight;
      const startY = stickyTop + pinnedHeight;
      const endY = stickyTop + 40;
      const nextTop = nextEl.getBoundingClientRect().top;
      const raw = (startY - nextTop) / Math.max(1, startY - endY);
      return Math.min(1, Math.max(0, raw));
    };

    const updateProgress = () => {
      rafId = null;
      if (!mqDesktop.matches || mqReduce.matches) {
        setVsStackProgress(0);
        setMiStackProgress(0);
        return;
      }

      const nextAfterVs = isMiVisible ? miWrapRef.current : folderWrapRef.current;
      setVsStackProgress(isVsVisible ? calcProgress(vsWrapRef.current, nextAfterVs, 80) : 0);
      setMiStackProgress(
        isMiVisible && isFreelanceVisible
          ? calcProgress(miWrapRef.current, folderWrapRef.current, 92)
          : 0
      );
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
  }, [isVsVisible, isMiVisible, isFreelanceVisible]);

  useEffect(() => {
    return () => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
      }
    };
  }, []);

  const handleOpenFolder = (e: React.MouseEvent<HTMLAnchorElement>) => {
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

  const handleOpenMIndicator = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onOpenMIndicator();
  };

  const vsScale = 1 - vsStackProgress * 0.04;
  const vsOpacity = 1 - vsStackProgress * 0.14;
  const miScale = 1 - miStackProgress * 0.04;
  const miOpacity = 1 - miStackProgress * 0.14;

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
                Featured Case Studies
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
          {/* Card 1: Vyaapaar Saathi — Horizontal Editorial Showcase Split */}
          {isVsVisible && (
            <div ref={vsWrapRef} className="md:sticky md:top-20 z-10">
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

                      <h3 className="font-poppins font-normal text-2xl sm:text-[1.95rem] lg:text-[2.1rem] text-[#1E1A1B] dark:text-[#F6EFF1] tracking-[-0.02em] leading-[1.18]">
                        Vyaapaar Saathi
                      </h3>

                      <p className="mt-1.5 text-sm font-medium text-[#9F475C] dark:text-[#E3A2B1]">
                        User Experience Design
                      </p>

                      <p className="mt-4 text-[15px] text-[#5A4F52] dark:text-[#CFC3C7] leading-[1.7] max-w-md">
                        A digital platform designed to simplify financial and business record management for women entrepreneurs.
                      </p>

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

                  {/* RIGHT COLUMN: Full-Bleed Vyaapaar Saathi Smartphone Mockup (No Maroon Background) */}
                  <a
                    href="/work/vyaapaar-saathi"
                    onClick={handleOpenVyaapaar}
                    aria-label="Open full Vyaapaar Saathi case study"
                    className="lg:col-span-7 relative block w-full aspect-[4/3] lg:aspect-auto lg:min-h-full overflow-hidden bg-[#FCF4F5] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8B1E41]"
                  >
                    <img
                      src="/assets/aistudio/Vyaapaar_Saathi_Smartphone_Mockup_7ea4a318.png"
                      alt="Vyaapaar Saathi app displayed on a smartphone mockup"
                      width={1448}
                      height={1086}
                      loading="lazy"
                      className="w-full h-full block object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </a>
                </div>
              </article>
            </div>
          )}

          {/* Card 2: M-Indicator: AC Local Train Feature (#02) — Classroom Project */}
          {isMiVisible && (
            <div ref={miWrapRef} className="md:sticky md:top-[92px] z-20">
              <article
                className="rounded-xl bg-white dark:bg-[#191417] border border-[#E8DCE0] dark:border-[#34282C] overflow-hidden origin-top will-change-transform shadow-[0_18px_46px_-28px_rgba(18,24,44,0.26)] dark:shadow-[0_24px_56px_-24px_rgba(0,0,0,0.65)]"
                style={{
                  transform: `scale(${miScale.toFixed(4)})`,
                  opacity: Number(miOpacity.toFixed(3)),
                }}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* LEFT COLUMN: Clean Minimal Editorial Panel */}
                  <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-9 lg:p-11 xl:p-12 bg-white dark:bg-[#181315]">
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-7 sm:mb-9">
                        <span
                          aria-hidden="true"
                          className="font-extralight text-5xl sm:text-[3.5rem] leading-none tracking-[-0.04em] text-[#1E1A1B]/85 dark:text-[#F6EFF1]/85 tabular-nums select-none"
                        >
                          #02
                        </span>
                        <div className="flex items-center gap-1.5" aria-hidden="true">
                          <span className="w-3 h-3 rounded-full bg-[#C4161C]" />
                          <span className="w-3 h-3 rounded-full bg-[#1A4A99]" />
                          <span className="w-3 h-3 rounded-full bg-[#F6EDC8] border border-[#D8CBA0]" />
                        </div>
                      </div>

                      <h3 className="font-poppins font-normal text-2xl sm:text-[1.95rem] lg:text-[2.1rem] text-[#1E1A1B] dark:text-[#F6EFF1] tracking-[-0.02em] leading-[1.2]">
                        M-Indicator: Enabling AC Local Train feature
                      </h3>

                      <p className="mt-4 text-[15px] text-[#5A4F52] dark:text-[#CFC3C7] leading-[1.7] max-w-md">
                        Making AC local train timings and fares easier to find for Mumbai commuters.
                      </p>

                      {/* Structured Hairline Pointer Box matching Vyaapaar Saathi */}
                      <ul className="mt-6 border border-[#E6D9DD] dark:border-[#35282D] rounded-[4px] px-5 py-4 space-y-2.5 text-[13.5px] sm:text-sm text-[#3E3538] dark:text-[#DDD2D6] leading-[1.55]">
                        <li className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-[0.55em] w-1 h-1 rounded-full bg-[#C4161C] shrink-0" />
                          <span>
                            <span className="font-medium text-[#1E1A1B] dark:text-[#F6EFF1]">Duration:</span>{' '}
                            1 week
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-[0.55em] w-1 h-1 rounded-full bg-[#1A4A99] shrink-0" />
                          <span>
                            <span className="font-medium text-[#1E1A1B] dark:text-[#F6EFF1]">Applications Used:</span>{' '}
                            Figma, Google Stitch, ChatGPT, Claude
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <a
                        href="/work/m-indicator"
                        onClick={handleOpenMIndicator}
                        className="group min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-[5px] bg-[#C4161C] hover:bg-[#A01217] text-white text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A4A99] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#181315]"
                      >
                        <span>View Project</span>
                        <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: m-Indicator Blue/Crimson/Cream Stage + Opening Splash Phone Mockup (Card ONLY) */}
                  <a
                    href="/work/m-indicator"
                    onClick={handleOpenMIndicator}
                    aria-label="View M-Indicator AC Local Train Feature project"
                    className="lg:col-span-7 mindicator-editorial-stage flex items-center justify-center p-8 sm:p-10 lg:p-12 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#F6EDC8]"
                  >
                    <div className="relative z-10 w-[205px] sm:w-[225px] lg:w-[240px] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.02]">
                      <PhoneMockup
                        src="/assets/aistudio/App_opening_c1019c8e.jpg"
                        alt="m-Indicator app opening screen"
                        width={1608}
                        height={3496}
                        aspectClass="aspect-[1608/3496]"
                        loading="lazy"
                      />
                    </div>
                  </a>
                </div>
              </article>
            </div>
          )}

          {/* Card 3: Graphic Design Projects (#03) — Matching Horizontal Editorial Split */}
          {isFreelanceVisible && (
            <div ref={folderWrapRef} className="relative z-30">
              <ScrollReveal direction="up" distance="sm">
                <article className="rounded-xl bg-white dark:bg-[#191417] border border-[#E8DCE0] dark:border-[#34282C] overflow-hidden shadow-[0_18px_46px_-28px_rgba(30,18,22,0.22)] dark:shadow-[0_24px_56px_-24px_rgba(0,0,0,0.65)]">
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    <div className="lg:col-span-5 flex flex-col justify-between p-7 sm:p-9 lg:p-11 xl:p-12 bg-white dark:bg-[#181315]">
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-7 sm:mb-9">
                          <span
                            aria-hidden="true"
                            className="font-extralight text-5xl sm:text-[3.5rem] leading-none tracking-[-0.04em] text-[#1E1A1B]/85 dark:text-[#F6EFF1]/85 tabular-nums select-none"
                          >
                            #03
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
