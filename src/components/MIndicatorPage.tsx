import React, { useEffect, useState, useCallback, useRef } from 'react';
import { ArrowLeft, ArrowRight, Sun, Moon, X, ChevronLeft, ChevronRight } from 'lucide-react';
import PhoneMockup from './PhoneMockup';

const BEHANCE_URL = 'https://www.behance.net/janvigupta4';

interface ScreenItem {
  id: string;
  src: string;
  alt: string;
  title?: string;
  captionEn: string;
  captionHi?: string;
  width: number;
  height: number;
}

const EXISTING_SCREENS: ScreenItem[] = [
  {
    id: 'existing-a-to-b',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_2.55.55_AM_03862c74.jpeg',
    alt: 'Existing M-Indicator A to B search screen showing LOCAL, METRO and ALL tabs with no AC train option',
    captionEn: 'No clear indication of AC local trains, which is confusing.',
    captionHi: 'एसी लोकल ट्रेनों का कोई स्पष्ट संकेत नहीं है, जिससे भ्रम होता है।',
    width: 739,
    height: 1600,
  },
  {
    id: 'existing-station',
    src: '/assets/aistudio/WhatsApp_Image_2026-12-26_at_2.55.52_AM_db8099ea.jpeg',
    alt: 'Existing M-Indicator Stations list screen showing ALL, W, C, H and LINES tabs with no AC train information',
    captionEn: 'A very scattered and confusing UI, with no clear AC train information or timings.',
    captionHi: 'बिखरा हुआ और उलझाने वाला इंटरफ़ेस, जिसमें एसी ट्रेन की जानकारी और समय साफ़ नहीं दिखते।',
    width: 739,
    height: 1600,
  },
];

const FINAL_SCREENS: ScreenItem[] = [
  {
    id: 'local-train-option',
    src: '/assets/mindicator/screen-3-local-clean.jpg',
    alt: 'M-Indicator redesigned home screen showing Local, Metro, Bus, Chat, Auto, Taxi, Ferry and Frequent Routes',
    title: 'Local train option',
    captionEn: 'Quick access to Mumbai local trains alongside everyday transit options, including saved AC routes.',
    width: 1608,
    height: 3496,
  },
  {
    id: 'ac-train-search-option',
    src: '/assets/aistudio/AC_Train_feature__2__126d76ce.jpg',
    alt: 'M-Indicator AC Trains screen to select source and destination, search AC trains, and open the fare chart',
    title: 'AC train search option',
    captionEn: 'Select your source and destination stations, check timings, and jump directly to the fare chart.',
    width: 1608,
    height: 3496,
  },
  {
    id: 'availability-of-ac-trains',
    src: '/assets/mindicator/screen-6-results-fixed.jpg',
    alt: 'M-Indicator AC Trains results screen from Mansarovar to Goregaon with timings, platforms and Ticket Fare button',
    title: 'Availability of AC trains',
    captionEn: 'Browse available AC trains with departure times, durations, platforms, and transfer details.',
    width: 1608,
    height: 3646,
  },
  {
    id: 'fare-chart',
    src: '/assets/aistudio/AC_train_feature_3eea8107.jpg',
    alt: 'M-Indicator Railway Ticket Fare chart showing regular and AC train fares side by side',
    title: 'Fare chart',
    captionEn: 'Compare regular and AC ticket and pass fares side by side in one view.',
    width: 1608,
    height: 3536,
  },
];

const ALL_LIGHTBOX_SCREENS: ScreenItem[] = [...EXISTING_SCREENS, ...FINAL_SCREENS];

const DESIGN_PROCESS = [
  {
    num: '01',
    title: 'Discover',
    accent: '#C4161C',
    items: ['Project Concept', 'Research', 'User Behavior', 'Research Insights'],
  },
  {
    num: '02',
    title: 'Define',
    accent: '#1A4A99',
    items: ['Problem Identification', 'User Persona', 'Pain Points', 'Problem Statement'],
  },
  {
    num: '03',
    title: 'Develop',
    accent: '#C4161C',
    items: ['Ideation', 'Information Architecture', 'User Flow', 'Wireframing', 'Prototyping'],
  },
  {
    num: '04',
    title: 'Deliver',
    accent: '#1A4A99',
    items: ['Design Iterations'],
  },
];

const STATION_GROUPS = [
  { code: 'All', count: 6 },
  { code: 'W', count: 7 },
  { code: 'C', count: 7 },
  { code: 'H', count: 8 },
  { code: 'L', count: 8 },
];

const PALETTE_SWATCHES = [
  { hex: '#C4161C', label: 'Primary Red', textClass: 'text-white', barHeight: 'h-28' },
  { hex: '#1A4A99', label: 'Transit Blue', textClass: 'text-white', barHeight: 'h-28' },
  { hex: '#F6EDC8', label: 'Warm Cream', textClass: 'text-[#1E1A1B]', barHeight: 'h-28' },
];

/** Plays a subtle reveal animation once when scrolled into view (respects reduced motion) */
function useInViewOnce(threshold = 0.14) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible, threshold]);

  return { ref, visible };
}

/** Replays subtle reveal animations whenever the section re-enters view (respects reduced motion) */
function useInViewReplay(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [visible, setVisible] = useState(reduced);

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setVisible(entry.isIntersecting);
        });
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduced, threshold]);

  return { ref, visible };
}

interface MIndicatorPageProps {
  onBack: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const MIndicatorPage: React.FC<MIndicatorPageProps> = ({
  onBack,
  theme,
  onToggleTheme,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  const processAnim = useInViewOnce(0.15);
  const iaAnim = useInViewOnce(0.12);
  const dsAnim = useInViewReplay(0.2);
  const screensAnim = useInViewOnce(0.12);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Enabling AC Feature Option — M-Indicator | Janvi Gupta';
    window.scrollTo({ top: 0, behavior: 'auto' });
    return () => {
      document.title = prevTitle;
    };
  }, []);

  // Gentle auto-slide carousel for Final Screens (respects hover/pause & reduced motion)
  useEffect(() => {
    if (carouselPaused || lightboxIndex !== null) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % FINAL_SCREENS.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [carouselPaused, lightboxIndex]);

  const goToSlide = (idx: number) => {
    setActiveSlide((idx + FINAL_SCREENS.length) % FINAL_SCREENS.length);
    setCarouselPaused(true);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const stepLightbox = useCallback((delta: number) => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + delta + ALL_LIGHTBOX_SCREENS.length) % ALL_LIGHTBOX_SCREENS.length;
    });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') stepLightbox(-1);
      else if (e.key === 'ArrowRight') stepLightbox(1);
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, closeLightbox, stepLightbox]);

  const activeScreen = lightboxIndex !== null ? ALL_LIGHTBOX_SCREENS[lightboxIndex] : null;

  // Ordered touch/keyboard swipe support for slide carousel
  const touchStartXRef = useRef<number | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    setCarouselPaused(true);
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartXRef.current;
    if (delta < -48) goToSlide(activeSlide + 1);
    else if (delta > 48) goToSlide(activeSlide - 1);
    touchStartXRef.current = null;
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F1F4FA] dark:bg-[#0E0D14] text-[#181920] dark:text-[#F6EFF1] transition-colors duration-300 overflow-x-clip">
      {/* iOS-inspired layered frosted ambient backdrop — cohesive in both light & dark mode */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        {/* Base luminous mesh tint */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(26,74,153,0.16),_transparent_56%),radial-gradient(ellipse_at_bottom_right,_rgba(196,22,28,0.14),_transparent_54%)] dark:bg-[radial-gradient(ellipse_at_top_left,_rgba(26,74,153,0.28),_transparent_58%),radial-gradient(ellipse_at_bottom_right,_rgba(196,22,28,0.22),_transparent_56%)]" />

        {/* Soft drifting color depth orbs seen behind frosted glass */}
        <div className="mi-orb-a absolute -top-24 -left-24 w-[44rem] h-[44rem] rounded-full bg-[#6A9BE8]/35 dark:bg-[#1A4A99]/32 blur-[110px]" />
        <div className="mi-orb-b absolute top-[18%] -right-28 w-[40rem] h-[40rem] rounded-full bg-[#E88A8E]/30 dark:bg-[#C4161C]/24 blur-[120px]" />
        <div className="mi-orb-a absolute top-[50%] left-[8%] w-[46rem] h-[36rem] rounded-full bg-[#F6EDC8]/70 dark:bg-[#F6EDC8]/09 blur-[110px]" />
        <div className="mi-orb-b absolute bottom-[-10%] right-[12%] w-[42rem] h-[42rem] rounded-full bg-[#7EA7EC]/30 dark:bg-[#1A4A99]/26 blur-[120px]" />
      </div>

      {/* Top Bar — iOS translucent frosted header */}
      <header className="sticky top-0 z-40 bg-white/62 dark:bg-[#100F17]/68 backdrop-blur-2xl backdrop-saturate-150 border-b border-white/75 dark:border-white/10 shadow-[0_1px_20px_-10px_rgba(26,74,153,0.16)]">
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 h-16 flex items-center justify-between gap-4">
          <a
            href="/#projects"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            className="group min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#181920] dark:text-[#F6EFF1] hover:text-[#C4161C] dark:hover:text-[#F28A8E] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A4A99] rounded-md px-1"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to work</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#4B5060] dark:text-[#CFC3C7] hover:text-[#1A4A99] dark:hover:text-[#F6EDC8] hover:bg-white/60 dark:hover:bg-[#1A4A99]/25 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A4A99]"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      <main className="relative z-10 flex-1 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-10 sm:py-14 lg:py-16 space-y-12 sm:space-y-16">
        {/* SECTION 1: INTRO */}
        <section className="rounded-3xl bg-white/62 dark:bg-[#181622]/64 backdrop-blur-2xl backdrop-saturate-150 border border-white/80 dark:border-white/10 p-7 sm:p-11 lg:p-12 shadow-[0_24px_60px_-34px_rgba(26,74,153,0.28)] dark:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.65)]">
          <div className="inline-flex items-center gap-2.5 mb-5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C4161C]" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#1A4A99]" aria-hidden="true" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#F6EDC8] border border-[#D4C38B]" aria-hidden="true" />
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#1A4A99] dark:text-[#9BBDF2]">
              Classroom Project
            </p>
          </div>

          <p className="text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase text-[#C4161C] dark:text-[#F28A8E] mb-2">
            M-Indicator
          </p>

          <h1 className="font-playfair font-semibold text-3xl sm:text-5xl lg:text-[3.45rem] text-[#181920] dark:text-[#F6EFF1] tracking-tight leading-[1.1] text-balance">
            Enabling AC Feature Option
          </h1>

          <div className="mt-6 max-w-3xl space-y-4">
            <p className="text-lg sm:text-xl lg:text-[1.48rem] font-medium text-[#1A4A99] dark:text-[#BDD2F7] leading-[1.45]">
              Redesigning the AC train experience to make it simpler and more accessible.
            </p>

            <p className="font-bricolage font-normal not-italic text-[15.5px] sm:text-[16.5px] text-[#3B3E4A] dark:text-[#DBD4DE] leading-[1.75]">
              Inspired by my own Mumbai local train commute, this project makes AC train timings and fares easier to find—especially for first-time and occasional travellers.
            </p>
          </div>
        </section>

        {/* SECTION 2: DESIGN PROCESS */}
        <section className="rounded-3xl bg-white/58 dark:bg-[#171520]/62 backdrop-blur-2xl backdrop-saturate-150 border border-white/80 dark:border-white/10 p-6 sm:p-10 shadow-[0_24px_60px_-34px_rgba(26,74,153,0.22)] dark:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#1A4A99] dark:text-[#9BBDF2]">
              02 · Design Process
            </h2>
            <span className="hidden sm:inline-block text-[11px] font-medium text-[#5C6374] dark:text-[#ABA9B8]">
              4 Stages
            </span>
          </div>

          <div
            ref={processAnim.ref}
            className="mt-8 relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {/* Animated connecting progress rail on desktop */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-[38px] left-10 right-10 h-[2.5px] rounded-full bg-[#D8E0EE] dark:bg-white/10 overflow-hidden"
            >
              <div
                className={`h-full rounded-full bg-gradient-to-r from-[#C4161C] via-[#1A4A99] to-[#C4161C] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] origin-left motion-reduce:transition-none ${
                  processAnim.visible ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </div>

            {DESIGN_PROCESS.map((stage, idx) => (
              <div
                key={stage.num}
                style={{ transitionDelay: `${idx * 170}ms` }}
                className={`group relative rounded-2xl bg-white/82 dark:bg-[#1E1C29]/82 backdrop-blur-xl border border-white/90 dark:border-white/12 p-5 sm:p-6 shadow-[0_12px_30px_-20px_rgba(24,25,32,0.22)] hover:-translate-y-1.5 hover:shadow-[0_20px_38px_-20px_rgba(26,74,153,0.32)] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  processAnim.visible
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-7 scale-[0.94]'
                }`}
              >
                {/* Animated stage badge + title */}
                <div className="flex items-center gap-3.5 mb-5">
                  <span
                    style={{
                      backgroundColor: stage.accent,
                      transitionDelay: `${120 + idx * 170}ms`,
                    }}
                    className={`relative z-10 w-10 h-10 rounded-full text-white text-xs font-semibold flex items-center justify-center tabular-nums shrink-0 shadow-[0_8px_18px_-6px_rgba(26,74,153,0.5)] ring-4 ring-white/90 dark:ring-[#1E1C29] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
                      processAnim.visible ? 'scale-100' : 'scale-50'
                    }`}
                  >
                    {stage.num}
                  </span>
                  <h3 className="font-poppins font-semibold text-base text-[#181920] dark:text-[#F6EFF1] leading-snug">
                    {stage.title}
                  </h3>
                </div>

                {/* Staggered step bullets */}
                <ul className="space-y-2 text-[13px] text-[#4C5262] dark:text-[#CFCAD8]">
                  {stage.items.map((item, itemIdx) => (
                    <li
                      key={item}
                      style={{ transitionDelay: `${260 + idx * 170 + itemIdx * 70}ms` }}
                      className={`flex items-start gap-2.5 transition-all duration-500 ease-out motion-reduce:transition-none ${
                        processAnim.visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: stage.accent }}
                        className="mt-[0.52em] w-1.5 h-1.5 rounded-full shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Subtle directional arrow between stages on desktop */}
                {idx < DESIGN_PROCESS.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    className="hidden lg:block absolute -right-[18px] top-[30px] w-4 h-4 text-[#1A4A99]/60 dark:text-[#9BBDF2]/60 z-20"
                  />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3: PROBLEM STATEMENT */}
        <section>
          <h2 className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#C4161C] dark:text-[#F28A8E] mb-3.5 px-1">
            03 · Problem Statement
          </h2>
          <div className="rounded-3xl bg-[#1A4A99]/95 dark:bg-[#1A4A99]/88 backdrop-blur-2xl border border-white/20 text-white p-7 sm:p-11 shadow-[0_24px_56px_-26px_rgba(26,74,153,0.62)]">
            <p className="font-playfair italic text-xl sm:text-2xl lg:text-[1.68rem] leading-[1.58]">
              “New and occasional commuters cannot easily find AC local train timings and fares on M-Indicator, which causes confusion.”
            </p>
            <p className="mt-4 pt-4 border-t border-white/22 font-hindi text-base sm:text-lg text-[#F6EDC8] leading-[1.75]">
              नए और कभी-कभार सफ़र करने वाले यात्रियों को M-Indicator पर एसी लोकल का समय और किराया आसानी से नहीं मिलता, जिससे उलझन होती है।
            </p>
          </div>
        </section>

        {/* SECTION 4: EXISTING APP */}
        <section className="rounded-3xl bg-white/58 dark:bg-[#171520]/62 backdrop-blur-2xl backdrop-saturate-150 border border-white/80 dark:border-white/10 p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-34px_rgba(26,74,153,0.22)] dark:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]">
          <h2 className="mb-10 text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#1A4A99] dark:text-[#9BBDF2]">
            04 · Existing App
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Two real existing app screenshots */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 justify-items-center">
              {EXISTING_SCREENS.map((screen, idx) => (
                <div key={screen.id} className="w-full max-w-[260px] flex flex-col items-center">
                  <PhoneMockup
                    src={screen.src}
                    alt={screen.alt}
                    width={screen.width}
                    height={screen.height}
                    aspectClass="aspect-[739/1600]"
                    onClick={() => setLightboxIndex(idx)}
                  />
                </div>
              ))}
            </div>

            {/* Two clean frosted glass issue cards */}
            <div className="lg:col-span-5 space-y-5">
              {EXISTING_SCREENS.map((screen, idx) => (
                <div
                  key={`${screen.id}-callout`}
                  className={`rounded-2xl bg-white/82 dark:bg-[#201D2A]/82 backdrop-blur-xl border border-white/90 dark:border-white/12 border-l-4 ${
                    idx === 0 ? 'border-l-[#C4161C]' : 'border-l-[#1A4A99]'
                  } p-6 shadow-[0_14px_32px_-22px_rgba(24,25,32,0.24)]`}
                >
                  <span
                    className={`inline-block text-[11px] font-semibold tracking-[0.18em] uppercase mb-2 tabular-nums ${
                      idx === 0
                        ? 'text-[#C4161C] dark:text-[#F28A8E]'
                        : 'text-[#1A4A99] dark:text-[#9BBDF2]'
                    }`}
                  >
                    Issue 0{idx + 1}
                  </span>
                  <p className="font-medium text-[15px] sm:text-base text-[#181920] dark:text-[#F6EFF1] leading-[1.65]">
                    {screen.captionEn}
                  </p>
                  {screen.captionHi && (
                    <p className="mt-2 font-hindi text-sm sm:text-[15px] text-[#525866] dark:text-[#CFCAD8] leading-[1.7]">
                      {screen.captionHi}
                    </p>
                  )}
                </div>
              ))}
              <p className="text-xs text-[#646A7A] dark:text-[#A9A6B5]">
                Tap either screen to view full size
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 5: INFORMATION ARCHITECTURE (Plain, no outer box) */}
        <section className="py-2">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#1A4A99] dark:text-[#9BBDF2]">
              05 · Information Architecture
            </h2>

            <div className="inline-flex items-center gap-2 text-xs text-[#525866] dark:text-[#CFCAD8]">
              <span className="w-3 h-3 rounded-sm bg-[#C4161C] shrink-0" aria-hidden="true" />
              <span>Highlighted AC Train path</span>
            </div>
          </div>

          <div
            ref={iaAnim.ref}
            className="py-2 overflow-x-auto"
          >
            <div className="min-w-[880px] space-y-10">
              {/* TOP TREE: App Opening -> 5 main branches */}
              <div className="flex flex-col items-center">
                {/* Root */}
                <div
                  className={`px-6 py-2.5 rounded-lg bg-[#C4161C] text-white font-medium text-sm shadow-sm transition-all duration-500 ease-out motion-reduce:transition-none ${
                    iaAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
                  }`}
                >
                  App Opening
                </div>

                {/* Vertical stem */}
                <div
                  aria-hidden="true"
                  className={`w-[2px] h-6 bg-[#C4161C] transition-transform duration-500 origin-top motion-reduce:transition-none ${
                    iaAnim.visible ? 'scale-y-100' : 'scale-y-0'
                  }`}
                />

                {/* Horizontal distribution bar */}
                <div
                  aria-hidden="true"
                  className={`w-[82%] h-[2px] bg-[#CDD5E3] dark:bg-[#3A3548] relative transition-transform duration-700 origin-center motion-reduce:transition-none ${
                    iaAnim.visible ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />

                {/* 5 Columns */}
                <div className="w-full grid grid-cols-5 gap-4 pt-0">
                  {/* Menu */}
                  <div
                    style={{ transitionDelay: '150ms' }}
                    className={`flex flex-col items-center transition-all duration-500 motion-reduce:transition-none ${
                      iaAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                  >
                    <div className="w-[2px] h-5 bg-[#CDD5E3] dark:bg-[#3A3548]" aria-hidden="true" />
                    <div className="w-full text-center px-3 py-2 rounded-lg bg-[#F5F7FC] dark:bg-[#242132] border border-[#DFE5F0] dark:border-[#3A3548] text-xs font-semibold">
                      Menu
                    </div>
                  </div>

                  {/* Map [Highlighted path] */}
                  <div
                    style={{ transitionDelay: '240ms' }}
                    className={`flex flex-col items-center transition-all duration-500 motion-reduce:transition-none ${
                      iaAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                  >
                    <div className="w-[2px] h-5 bg-[#C4161C]" aria-hidden="true" />
                    <div className="w-full text-center px-3 py-2 rounded-lg bg-[#C4161C] text-white text-xs font-semibold shadow-sm">
                      Map
                    </div>
                    <div className="w-[2px] h-4 bg-[#C4161C]" aria-hidden="true" />
                    <div className="w-full space-y-2">
                      <div className="relative px-2.5 py-2 rounded-lg bg-[#F6EDC8] border-2 border-[#C4161C] text-[#181920] text-[11.5px] font-semibold text-center">
                        Local (Train)
                        <span className="ml-1.5 inline-block px-1.5 py-0.5 rounded bg-[#1A4A99] text-white text-[9.5px] font-bold align-middle">
                          AC
                        </span>
                      </div>
                      <div className="px-2.5 py-1.5 rounded-lg bg-[#F5F7FC] dark:bg-[#242132] border border-[#DFE5F0] dark:border-[#3A3548] text-[11.5px] text-center font-medium">
                        Metro
                      </div>
                    </div>
                  </div>

                  {/* Buy Ticket */}
                  <div
                    style={{ transitionDelay: '330ms' }}
                    className={`flex flex-col items-center transition-all duration-500 motion-reduce:transition-none ${
                      iaAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                  >
                    <div className="w-[2px] h-5 bg-[#CDD5E3] dark:bg-[#3A3548]" aria-hidden="true" />
                    <div className="w-full text-center px-3 py-2 rounded-lg bg-[#F5F7FC] dark:bg-[#242132] border border-[#DFE5F0] dark:border-[#3A3548] text-xs font-semibold">
                      Buy Ticket
                    </div>
                    <div className="w-[2px] h-4 bg-[#CDD5E3] dark:bg-[#3A3548]" aria-hidden="true" />
                    <div className="w-full space-y-2">
                      <div className="px-2.5 py-1.5 rounded-lg bg-[#F5F7FC] dark:bg-[#242132] border border-[#DFE5F0] dark:border-[#3A3548] text-[11.5px] text-center font-medium">
                        Bus
                      </div>
                      <div className="px-2.5 py-1.5 rounded-lg bg-[#F5F7FC] dark:bg-[#242132] border border-[#DFE5F0] dark:border-[#3A3548] text-[11.5px] text-center font-medium">
                        Chat
                      </div>
                    </div>
                  </div>

                  {/* Lost & Found */}
                  <div
                    style={{ transitionDelay: '420ms' }}
                    className={`flex flex-col items-center transition-all duration-500 motion-reduce:transition-none ${
                      iaAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                  >
                    <div className="w-[2px] h-5 bg-[#CDD5E3] dark:bg-[#3A3548]" aria-hidden="true" />
                    <div className="w-full text-center px-3 py-2 rounded-lg bg-[#F5F7FC] dark:bg-[#242132] border border-[#DFE5F0] dark:border-[#3A3548] text-xs font-semibold">
                      Lost &amp; Found
                    </div>
                    <div className="w-[2px] h-4 bg-[#CDD5E3] dark:bg-[#3A3548]" aria-hidden="true" />
                    <div className="w-full space-y-2">
                      {['Auto', 'Taxi', 'Ferry'].map((item) => (
                        <div
                          key={item}
                          className="px-2.5 py-1.5 rounded-lg bg-[#F5F7FC] dark:bg-[#242132] border border-[#DFE5F0] dark:border-[#3A3548] text-[11.5px] text-center font-medium"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Alerts */}
                  <div
                    style={{ transitionDelay: '510ms' }}
                    className={`flex flex-col items-center transition-all duration-500 motion-reduce:transition-none ${
                      iaAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                  >
                    <div className="w-[2px] h-5 bg-[#CDD5E3] dark:bg-[#3A3548]" aria-hidden="true" />
                    <div className="w-full text-center px-3 py-2 rounded-lg bg-[#F5F7FC] dark:bg-[#242132] border border-[#DFE5F0] dark:border-[#3A3548] text-xs font-semibold">
                      Alerts
                    </div>
                  </div>
                </div>
              </div>

              {/* Divider Heading: Local (Train) splits into A, B, C */}
              <div className="pt-8 border-t border-dashed border-[#CBD3E2] dark:border-[#3A3548] space-y-6">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-md bg-[#F6EDC8] border border-[#C4161C] text-[#181920] text-xs font-semibold">
                    Local (Train)
                  </span>
                  <span className="text-xs text-[#646A7A] dark:text-[#B8B4C6]">splits into:</span>
                </div>

                {/* A) Stations */}
                <div
                  style={{ transitionDelay: '580ms' }}
                  className={`rounded-xl bg-[#F5F7FC] dark:bg-[#221F30] border border-[#DFE5F0] dark:border-[#342F44] p-5 transition-all duration-600 motion-reduce:transition-none ${
                    iaAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#1A4A99] dark:text-[#9BBDF2] mb-4">
                    A) Stations
                  </p>
                  <div className="space-y-2.5">
                    {STATION_GROUPS.map((group) => (
                      <div key={group.code} className="flex items-center gap-2">
                        <span className="w-11 shrink-0 text-center py-1 rounded bg-[#1A4A99] text-white text-[11px] font-semibold">
                          {group.code}
                        </span>
                        <div className="flex items-center gap-1.5 flex-nowrap">
                          {Array.from({ length: group.count }).map((_, sIdx) => (
                            <span
                              key={sIdx}
                              className="px-2 py-1 rounded bg-white dark:bg-[#2A263A] border border-[#DCE1EC] dark:border-[#3F3A52] text-[10.5px] font-medium text-[#3B3E4A] dark:text-[#DDD9E6] whitespace-nowrap tabular-nums"
                            >
                              Station 0{sIdx + 1}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* B) AC Trains [Highlighted] */}
                <div
                  style={{ transitionDelay: '680ms' }}
                  className={`rounded-xl bg-[#F6EDC8]/55 dark:bg-[#252116] border-2 border-[#C4161C] p-5 transition-all duration-600 motion-reduce:transition-none ${
                    iaAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#C4161C] dark:text-[#F28A8E] mb-4">
                    B) AC Trains
                  </p>
                  <div className="flex items-center gap-2 flex-nowrap">
                    <span className="px-3 py-2 rounded-lg bg-[#C4161C] text-white text-xs font-semibold whitespace-nowrap">
                      AC Trains
                    </span>
                    <span className="text-[#C4161C] font-bold" aria-hidden="true">→</span>
                    <span className="px-3 py-2 rounded-lg bg-white dark:bg-[#1E1C28] border border-[#C4161C]/50 text-[#181920] dark:text-[#F6EFF1] text-[11.5px] font-medium whitespace-nowrap">
                      Form / Details (Source — Time, Destination — ETA)
                    </span>
                    <span className="text-[#C4161C] font-bold" aria-hidden="true">→</span>
                    <span className="px-3 py-2 rounded-lg bg-[#C4161C] text-white text-xs font-semibold whitespace-nowrap">
                      Search
                    </span>
                    <span className="text-[#C4161C] font-bold" aria-hidden="true">→</span>
                    <span className="px-3 py-2 rounded-lg bg-[#1A4A99] text-white text-xs font-semibold whitespace-nowrap">
                      Fare Chart
                    </span>
                    <span className="text-[#C4161C] font-bold" aria-hidden="true">→</span>
                    <span className="px-3 py-2 rounded-lg bg-white dark:bg-[#1E1C28] border border-[#1A4A99]/50 text-[#181920] dark:text-[#F6EFF1] text-[11.5px] font-medium whitespace-nowrap">
                      Fare Chart Opens
                    </span>
                  </div>
                </div>

                {/* C) Non-AC */}
                <div
                  style={{ transitionDelay: '780ms' }}
                  className={`rounded-xl bg-[#F5F7FC] dark:bg-[#221F30] border border-[#DFE5F0] dark:border-[#342F44] p-5 transition-all duration-600 motion-reduce:transition-none ${
                    iaAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
                  }`}
                >
                  <p className="text-xs font-semibold text-[#525866] dark:text-[#CFCAD8] mb-4">
                    C) Non-AC
                  </p>
                  <div className="flex items-center gap-2 flex-nowrap">
                    <span className="px-3 py-2 rounded-lg bg-white dark:bg-[#2A263A] border border-[#D4DBE8] dark:border-[#3F3A52] text-xs font-semibold whitespace-nowrap">
                      Non-AC
                    </span>
                    <span className="text-[#808699]" aria-hidden="true">→</span>
                    <span className="px-3 py-2 rounded-lg bg-white dark:bg-[#2A263A] border border-[#DCE1EC] dark:border-[#3F3A52] text-[11.5px] font-medium whitespace-nowrap">
                      Form / Details (Source — Time, Destination — ETA)
                    </span>
                    <span className="text-[#808699]" aria-hidden="true">→</span>
                    <span className="px-3 py-2 rounded-lg bg-white dark:bg-[#2A263A] border border-[#DCE1EC] dark:border-[#3F3A52] text-xs font-medium whitespace-nowrap">
                      Search
                    </span>
                    <span className="text-[#808699]" aria-hidden="true">→</span>
                    <span className="px-3 py-2 rounded-lg bg-white dark:bg-[#2A263A] border border-[#DCE1EC] dark:border-[#3F3A52] text-xs font-medium whitespace-nowrap">
                      Fare Chart
                    </span>
                    <span className="text-[#808699]" aria-hidden="true">→</span>
                    <span className="px-3 py-2 rounded-lg bg-white dark:bg-[#2A263A] border border-[#DCE1EC] dark:border-[#3F3A52] text-[11.5px] font-medium whitespace-nowrap">
                      Fare Chart Opens
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-2.5 text-xs text-[#646A7A] dark:text-[#A9A6B5] sm:hidden">
            Swipe sideways to explore the full diagram
          </p>
        </section>

        {/* SECTION 6: DESIGN SYSTEM */}
        <section className="rounded-3xl bg-white/58 dark:bg-[#171520]/62 backdrop-blur-2xl backdrop-saturate-150 border border-white/80 dark:border-white/10 p-6 sm:p-10 shadow-[0_24px_60px_-34px_rgba(26,74,153,0.22)] dark:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.6)]">
          <h2 className="mb-8 text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#1A4A99] dark:text-[#9BBDF2]">
            06 · Design System
          </h2>

          <div
            ref={dsAnim.ref}
            className="flex md:grid md:grid-cols-3 gap-5 overflow-x-auto no-scrollbar pb-2 md:pb-0 snap-x snap-mandatory"
          >
            {/* Panel 1: Typography */}
            <div className="min-w-[85vw] sm:min-w-[340px] md:min-w-0 snap-center rounded-2xl bg-white/84 dark:bg-[#1E1C29]/82 backdrop-blur-xl border border-white/90 dark:border-white/12 p-6 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1A4A99] dark:text-[#9BBDF2] mb-5">
                  01 · Typography
                </p>

                <div className="space-y-5 font-inter-spec">
                  <div
                    className={`transition-all duration-500 motion-reduce:transition-none ${
                      dsAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                  >
                    <p className="text-2xl font-semibold text-[#181920] dark:text-[#F6EFF1] tracking-tight">
                      Aa Bb Cc
                    </p>
                    <p className="text-xs text-[#525866] dark:text-[#CFCAD8] mt-0.5">
                      Inter Semi Bold (App Opening)
                    </p>
                  </div>

                  <div
                    style={{ transitionDelay: '120ms' }}
                    className={`pt-4 border-t border-[#E6EAF2] dark:border-white/10 transition-all duration-500 motion-reduce:transition-none ${
                      dsAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                  >
                    <p className="text-lg font-medium text-[#181920] dark:text-[#F6EFF1]">
                      Search AC Trains
                    </p>
                    <p className="text-xs text-[#525866] dark:text-[#CFCAD8] mt-0.5">
                      Inter Medium (Buttons)
                    </p>
                  </div>

                  <div
                    style={{ transitionDelay: '240ms' }}
                    className={`pt-4 border-t border-[#E6EAF2] dark:border-white/10 transition-all duration-500 motion-reduce:transition-none ${
                      dsAnim.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                    }`}
                  >
                    <p className="text-sm font-normal text-[#3B3E4A] dark:text-[#D7D2E0]">
                      Timings, stations &amp; fare details
                    </p>
                    <p className="text-xs text-[#525866] dark:text-[#CFCAD8] mt-0.5">
                      Inter Regular
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Panel 2: Color Palette */}
            <div className="min-w-[85vw] sm:min-w-[340px] md:min-w-0 snap-center rounded-2xl bg-white/84 dark:bg-[#1E1C29]/82 backdrop-blur-xl border border-white/90 dark:border-white/12 p-6 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#C4161C] dark:text-[#F28A8E] mb-5">
                  02 · Color Palette
                </p>

                <div className="grid grid-cols-3 gap-3 items-end h-32">
                  {PALETTE_SWATCHES.map((swatch, idx) => (
                    <div
                      key={swatch.hex}
                      style={{
                        backgroundColor: swatch.hex,
                        transitionDelay: dsAnim.visible ? `${idx * 180}ms` : '0ms',
                      }}
                      className={`rounded-xl p-2.5 flex flex-col justify-end border border-black/10 transition-all duration-[850ms] ease-[cubic-bezier(0.34,1.45,0.64,1)] origin-bottom motion-reduce:transition-none ${
                        swatch.textClass
                      } ${swatch.barHeight} ${
                        dsAnim.visible
                          ? 'scale-y-100 opacity-100'
                          : 'scale-y-0 opacity-0'
                      }`}
                    >
                      <span
                        style={{
                          transitionDelay: dsAnim.visible ? `${260 + idx * 180}ms` : '0ms',
                        }}
                        className={`text-[11px] font-semibold tabular-nums leading-tight transition-opacity duration-500 motion-reduce:transition-none ${
                          dsAnim.visible ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        {swatch.hex}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E6EAF2] dark:border-white/10">
                <p className="text-xs text-[#525866] dark:text-[#CFCAD8] leading-relaxed">
                  Inspired from the existing M-Indicator app only. Color codes may vary.
                </p>
              </div>
            </div>

            {/* Panel 3: Grid */}
            <div className="min-w-[85vw] sm:min-w-[340px] md:min-w-0 snap-center rounded-2xl bg-white/84 dark:bg-[#1E1C29]/82 backdrop-blur-xl border border-white/90 dark:border-white/12 p-6 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#1A4A99] dark:text-[#9BBDF2] mb-5">
                  03 · Grid
                </p>

                {/* Animated 4-column visual */}
                <div className="rounded-xl bg-[#F5F7FC] dark:bg-[#252232] border border-[#DFE5F0] dark:border-white/10 px-[9px] py-3">
                  <div className="grid grid-cols-4 gap-[10px] h-24">
                    {[0, 1, 2, 3].map((col) => (
                      <div
                        key={col}
                        style={{
                          transitionDelay: dsAnim.visible ? `${col * 140}ms` : '0ms',
                        }}
                        className={`rounded-md bg-[#C4161C]/22 border border-[#C4161C]/45 origin-top transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                          dsAnim.visible
                            ? 'scale-y-100 opacity-100'
                            : 'scale-y-0 opacity-0'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Compact values table */}
              <table className="mt-5 w-full text-xs border-collapse">
                <tbody className="divide-y divide-[#E6EAF2] dark:divide-white/10">
                  <tr>
                    <td className="py-2 text-[#525866] dark:text-[#CFCAD8]">Layout</td>
                    <td className="py-2 text-right font-semibold text-[#181920] dark:text-[#F6EFF1]">
                      4-column
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 text-[#525866] dark:text-[#CFCAD8]">Screen margin</td>
                    <td className="py-2 text-right font-semibold text-[#181920] dark:text-[#F6EFF1] tabular-nums">
                      9 px
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 text-[#525866] dark:text-[#CFCAD8]">Gutter</td>
                    <td className="py-2 text-right font-semibold text-[#181920] dark:text-[#F6EFF1] tabular-nums">
                      10 px
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION 7: FINAL SCREENS — iOS frosted glass slide carousel */}
        <section
          className="relative rounded-3xl overflow-hidden bg-white/54 dark:bg-[#161420]/62 backdrop-blur-2xl backdrop-saturate-150 border border-white/85 dark:border-white/12 p-6 sm:p-10 lg:p-12 shadow-[0_28px_68px_-32px_rgba(26,74,153,0.3)] dark:shadow-[0_28px_68px_-30px_rgba(0,0,0,0.72)]"
          onMouseEnter={() => setCarouselPaused(true)}
          onMouseLeave={() => setCarouselPaused(false)}
        >
          {/* Dedicated inner frosted color depth behind the sliding phones */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-16 left-[12%] w-72 h-72 rounded-full bg-[#1A4A99]/18 dark:bg-[#1A4A99]/35 blur-[85px]" />
            <div className="absolute -bottom-20 right-[10%] w-80 h-80 rounded-full bg-[#C4161C]/15 dark:bg-[#C4161C]/26 blur-[90px]" />
            <div className="absolute top-[30%] right-[35%] w-64 h-64 rounded-full bg-[#F6EDC8]/55 dark:bg-[#F6EDC8]/08 blur-[80px]" />
          </div>

          <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xs sm:text-[13px] font-semibold tracking-[0.22em] uppercase text-[#C4161C] dark:text-[#F28A8E]">
                07 · Final Screens
              </h2>
              <p className="mt-1.5 text-xs font-medium text-[#5C6374] dark:text-[#ABA9B8]">
                Slide through the redesigned flow · Tap any screen to enlarge
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToSlide(activeSlide - 1)}
                aria-label="Previous slide"
                className="min-w-[40px] min-h-[40px] rounded-full bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 border border-white/90 dark:border-white/15 backdrop-blur-md text-[#181920] dark:text-[#F6EFF1] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2 text-xs font-semibold tabular-nums text-[#4C5262] dark:text-[#CFCAD8]">
                0{activeSlide + 1} / 0{FINAL_SCREENS.length}
              </span>
              <button
                type="button"
                onClick={() => goToSlide(activeSlide + 1)}
                aria-label="Next slide"
                className="min-w-[40px] min-h-[40px] rounded-full bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 border border-white/90 dark:border-white/15 backdrop-blur-md text-[#181920] dark:text-[#F6EFF1] flex items-center justify-center shadow-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sliding viewport */}
          <div
            ref={screensAnim.ref}
            className="relative overflow-hidden py-2"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              style={{ transform: `translate3d(-${activeSlide * 100}%, 0, 0)` }}
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            >
              {FINAL_SCREENS.map((screen, idx) => (
                <div
                  key={screen.id}
                  className="w-full shrink-0 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center justify-items-center px-2"
                >
                  {/* Active phone centered on left */}
                  <div className="md:col-span-5 w-full max-w-[265px] flex justify-center">
                    <PhoneMockup
                      src={screen.src}
                      alt={screen.alt}
                      width={screen.width}
                      height={screen.height}
                      aspectClass="aspect-[1608/3525]"
                      fitMode="cover"
                      screenBgClass="bg-[#C4161C]"
                      onClick={() => setLightboxIndex(EXISTING_SCREENS.length + idx)}
                    />
                  </div>

                  {/* Description card beside the phone */}
                  <div className="md:col-span-7 w-full max-w-md md:max-w-lg text-center md:text-left space-y-4">
                    <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#C4161C] dark:text-[#F6EDC8] tabular-nums">
                      Step 0{idx + 1}
                    </span>
                    {screen.title && (
                      <h3 className="font-playfair font-semibold text-2xl sm:text-3xl text-[#181920] dark:text-white leading-tight">
                        {screen.title}
                      </h3>
                    )}
                    <p className="text-[15.5px] sm:text-base text-[#3B3E4A] dark:text-[#DBD4DE] leading-[1.75]">
                      {screen.captionEn}
                    </p>

                    {/* Mini thumbnail strip for quick jumping */}
                    <div className="pt-3 flex items-center justify-center md:justify-start gap-2.5">
                      {FINAL_SCREENS.map((thumb, tIdx) => (
                        <button
                          key={thumb.id}
                          type="button"
                          onClick={() => goToSlide(tIdx)}
                          aria-label={`View slide ${tIdx + 1}: ${thumb.title}`}
                          className={`relative rounded-lg overflow-hidden border-2 transition-all duration-300 cursor-pointer ${
                            tIdx === activeSlide
                              ? 'w-11 h-20 border-[#C4161C] shadow-md scale-105 opacity-100'
                              : 'w-9 h-16 border-white/70 dark:border-white/15 opacity-55 hover:opacity-90'
                          }`}
                        >
                          <img
                            src={thumb.src}
                            alt=""
                            aria-hidden="true"
                            className="w-full h-full object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Slide dot indicators */}
          <div className="mt-7 flex items-center justify-center gap-2">
            {FINAL_SCREENS.map((screen, idx) => (
              <button
                key={screen.id}
                type="button"
                onClick={() => goToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeSlide
                    ? 'w-8 bg-[#1A4A99] dark:bg-[#9BBDF2]'
                    : 'w-2 bg-[#BFC7D8] dark:bg-white/25 hover:bg-[#1A4A99]/60'
                }`}
              />
            ))}
          </div>
        </section>

        {/* END: Plain Behance CTA & Exact Respectful Note (No Box) */}
        <footer className="py-8 sm:py-10 flex flex-col items-center text-center gap-6">
          <a
            href={BEHANCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-xl bg-[#1A4A99] hover:bg-[#133875] text-white text-sm font-medium transition-colors duration-200 whitespace-nowrap shadow-[0_12px_26px_-12px_rgba(26,74,153,0.68)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A4A99] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0E0D14]"
          >
            <span>View on Behance</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>

          <p className="max-w-2xl text-xs sm:text-[13px] text-[#4C5262] dark:text-[#CFCAD8] leading-relaxed">
            This project is an initiative to make Mumbai local train journeys simpler and more accessible for first-time and occasional travellers—not a criticism of the existing M-Indicator app, but a small effort to build on something that commuters already rely on.
          </p>

          <a
            href="/#projects"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            className="group min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#CFD7E6] dark:border-white/15 bg-white/55 dark:bg-white/5 hover:border-[#1A4A99] dark:hover:border-[#9BBDF2] text-sm font-medium text-[#181920] dark:text-[#F6EFF1] hover:text-[#1A4A99] dark:hover:text-[#9BBDF2] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to work</span>
          </a>
        </footer>
      </main>

      {/* Lightbox Viewer */}
      {lightboxIndex !== null && activeScreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeScreen.alt}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#0F131C]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 min-w-[44px] min-h-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
            aria-label="Close enlarged screen"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepLightbox(-1);
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
            aria-label="Previous screen"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              stepLightbox(1);
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
            aria-label="Next screen"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-lg w-full flex flex-col items-center gap-3 cursor-default"
          >
            <img
              src={activeScreen.src}
              alt={activeScreen.alt}
              width={activeScreen.width}
              height={activeScreen.height}
              className="max-h-[78vh] w-auto max-w-full rounded-[1.5rem] object-contain shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
            />
            <div className="text-center space-y-1">
              {activeScreen.title && (
                <p className="text-sm font-medium text-[#F6EDC8]">{activeScreen.title}</p>
              )}
              <p className="text-xs text-[#ECEEF3]">{activeScreen.captionEn}</p>
              {activeScreen.captionHi && (
                <p className="font-hindi text-xs text-[#CBD2DE]">{activeScreen.captionHi}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MIndicatorPage;
