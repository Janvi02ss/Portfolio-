import React, { useEffect, useState, useCallback } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, X, Sun, Moon } from 'lucide-react';
import { FreelanceProject } from '../data/portfolioContent';

interface FreelanceProjectsPageProps {
  freelance: FreelanceProject;
  onBack: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

interface CollageItem {
  id: string;
  client: string;
  deliverable: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  kind: 'menu' | 'story';
  matClass: string;
  tiltClass: string;
  offsetClass: string;
  imageClass: string;
}

export const FreelanceProjectsPage: React.FC<FreelanceProjectsPageProps> = ({
  freelance,
  onBack,
  theme,
  onToggleTheme,
}) => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Freelance Projects | Janvi Gupta';
    window.scrollTo({ top: 0, behavior: 'auto' });
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const menuImg = freelance.sections[0]?.images[0];
  const storyImg1 = freelance.sections[1]?.images[0];
  const storyImg2 = freelance.sections[1]?.images[1];

  // Exactly the 3 unique client pieces — pure floating images, no borders or mat boxes
  const collageCards: CollageItem[] = [
    menuImg && {
      id: 'c-healthy',
      client: 'The Healthy Whisk',
      deliverable: 'Menu Design',
      src: menuImg.src,
      alt: menuImg.alt,
      width: menuImg.width,
      height: menuImg.height,
      kind: 'menu' as const,
      matClass: '',
      tiltClass: '-rotate-[5deg]',
      offsetClass: 'md:translate-y-4',
      imageClass: 'w-[260px] sm:w-[310px] md:w-[345px] aspect-square object-cover rounded-2xl shadow-[0_26px_54px_-22px_rgba(30,20,24,0.28)] dark:shadow-[0_28px_58px_-20px_rgba(0,0,0,0.68)]',
    },
    storyImg1 && {
      id: 'c-ber-1',
      client: 'Ber Gourmet',
      deliverable: 'Social Media Stories',
      src: storyImg1.src,
      alt: storyImg1.alt,
      width: storyImg1.width,
      height: storyImg1.height,
      kind: 'story' as const,
      matClass: '',
      tiltClass: 'rotate-[1.5deg]',
      offsetClass: 'md:-translate-y-4',
      imageClass: 'w-[205px] sm:w-[235px] md:w-[255px] h-auto object-contain drop-shadow-[0_24px_38px_rgba(30,16,22,0.28)] dark:drop-shadow-[0_26px_44px_rgba(0,0,0,0.62)]',
    },
    storyImg2 && {
      id: 'c-ber-2',
      client: 'Ber Gourmet',
      deliverable: 'Social Media Stories',
      src: storyImg2.src,
      alt: storyImg2.alt,
      width: storyImg2.width,
      height: storyImg2.height,
      kind: 'story' as const,
      matClass: '',
      tiltClass: 'rotate-[4.5deg]',
      offsetClass: 'md:translate-y-3',
      imageClass: 'w-[235px] sm:w-[270px] md:w-[295px] h-auto object-contain drop-shadow-[0_24px_38px_rgba(30,16,22,0.26)] dark:drop-shadow-[0_26px_44px_rgba(0,0,0,0.6)]',
    },
  ].filter(Boolean) as CollageItem[];

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const stepLightbox = useCallback(
    (delta: number) => {
      if (collageCards.length <= 1) return;
      setLightboxIndex((prev) => {
        if (prev === null) return null;
        return (prev + delta + collageCards.length) % collageCards.length;
      });
    },
    [collageCards.length]
  );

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

  const activeItem = lightboxIndex !== null ? collageCards[lightboxIndex] : null;

  const openBySrc = (src: string) => {
    const idx = collageCards.findIndex((item) => item.src === src);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#131011] text-[#1E1A1B] dark:text-[#F6EFF1] transition-colors duration-300 overflow-x-clip">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#131011]/95 backdrop-blur-md border-b border-[#EFE6E9] dark:border-[#2E2528]">
        <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 h-16 flex items-center justify-between gap-4">
          <a
            href="/#projects"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
            className="group min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-[#1E1A1B] dark:text-[#F6EFF1] hover:text-[#8B1E41] dark:hover:text-[#E88FA6] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E41] rounded-md px-1"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to work</span>
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-[#5A4F52] dark:text-[#CFC3C7] hover:text-[#9F475C] dark:hover:text-[#E3A2B1] hover:bg-[#F4E3E7] dark:hover:bg-[#261D20] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F475C]"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Collage Showcase — Exactly 3 Unique Pieces, No Borders */}
      <main className="flex-1 flex flex-col justify-between py-12 sm:py-16 lg:py-20">
        <div className="max-w-2xl mx-auto px-5 sm:px-8 text-center">
          <p className="text-xs sm:text-[13px] font-medium text-[#8B7D82] dark:text-[#B6A7AC] tracking-wide">
            {freelance.label}
          </p>
          <h1 className="mt-2 font-poppins font-medium text-2xl sm:text-3xl md:text-[2.1rem] text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
            Graphic Design Projects
          </h1>
          <p className="mt-2.5 text-sm text-[#6C5E63] dark:text-[#BFAEB4]">
            Menu design, social media stories &amp; client-based visuals
          </p>
        </div>

        {/* Centered Floating Tilted Mockups (Pure Images, No Borders) */}
        <div className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 my-12 sm:my-16">
          <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-10 sm:gap-12 lg:gap-14 py-6">
            {collageCards.map((card, idx) => (
              <button
                key={card.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`Enlarge ${card.client} — ${card.deliverable}`}
                className={`group relative shrink-0 flex items-center justify-center transition-all duration-500 ease-out hover:rotate-0 hover:-translate-y-4 hover:scale-[1.03] hover:z-30 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E41] focus-visible:ring-offset-4 rounded-2xl ${card.tiltClass} ${card.offsetClass}`}
              >
                <img
                  src={card.src}
                  alt={card.alt}
                  width={card.width}
                  height={card.height}
                  loading="eager"
                  decoding="async"
                  className={`block select-none ${card.imageClass}`}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Client Details Index */}
        <div className="w-full max-w-4xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {freelance.sections.map((section) => {
              const firstImg = section.images[0];
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => firstImg && openBySrc(firstImg.src)}
                  className="group rounded-xl border border-[#ECE2E6] dark:border-[#2E2528] bg-[#FAF7F4]/70 dark:bg-[#191416] hover:border-[#8B1E41] dark:hover:border-[#E88FA6] px-6 py-5 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E41]"
                >
                  {section.detailsNote && (
                    <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#9F475C] dark:text-[#E3A2B1]">
                      {section.detailsNote}
                    </p>
                  )}
                  <h2 className="mt-1.5 font-playfair font-semibold text-xl sm:text-2xl text-[#1E1A1B] dark:text-[#F6EFF1] group-hover:text-[#8B1E41] dark:group-hover:text-[#E88FA6] transition-colors">
                    {section.title}
                  </h2>
                  <p className="mt-1.5 text-xs text-[#7C6D72] dark:text-[#A99BA0]">
                    {section.images.length}{' '}
                    {section.images.length === 1 ? 'visual' : 'visuals'} · Tap to view full size
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-12 pt-8 border-t border-[#EFE6E9] dark:border-[#2E2528] flex justify-center">
            <a
              href="/#projects"
              onClick={(e) => {
                e.preventDefault();
                onBack();
              }}
              className="group min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#D8C5CB] dark:border-[#3D3035] hover:border-[#8B1E41] dark:hover:border-[#E88FA6] text-sm font-medium text-[#1E1A1B] dark:text-[#F6EFF1] hover:text-[#8B1E41] dark:hover:text-[#E88FA6] transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>Back to work</span>
            </a>
          </div>
        </div>
      </main>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.alt}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-[#131011]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              closeLightbox();
            }}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 min-w-[44px] min-h-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
            aria-label="Close enlarged image"
          >
            <X className="w-5 h-5" />
          </button>

          {collageCards.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  stepLightbox(-1);
                }}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
                aria-label="Previous image"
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
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full flex flex-col items-center gap-4 cursor-default"
          >
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              width={activeItem.width}
              height={activeItem.height}
              className={`max-w-full max-h-[82vh] w-auto h-auto object-contain block ${
                activeItem.kind === 'story'
                  ? 'drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]'
                  : 'rounded-xl'
              }`}
            />
            <p className="text-xs sm:text-sm text-[#E5DCE0] text-center">
              <span className="font-medium text-white">{activeItem.client}</span>
              {' — '}
              {activeItem.deliverable}
              <span className="ml-2 text-[#B8A8AE] tabular-nums">
                ({lightboxIndex + 1} / {collageCards.length})
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FreelanceProjectsPage;
