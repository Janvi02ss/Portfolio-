import React, { useEffect, useState, useCallback } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight, X, Sun, Moon } from 'lucide-react';
import { FreelanceProject, FreelanceSection } from '../data/portfolioContent';

interface FreelanceProjectsPageProps {
  freelance: FreelanceProject;
  onBack: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

interface LightboxState {
  sectionId: string;
  index: number;
}

export const FreelanceProjectsPage: React.FC<FreelanceProjectsPageProps> = ({
  freelance,
  onBack,
  theme,
  onToggleTheme,
}) => {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Freelance Projects | Janvi Gupta';
    window.scrollTo({ top: 0, behavior: 'auto' });
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const activeSection: FreelanceSection | undefined = lightbox
    ? freelance.sections.find((s) => s.id === lightbox.sectionId)
    : undefined;

  const activeImage =
    activeSection && lightbox ? activeSection.images[lightbox.index] : undefined;

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const stepImage = useCallback(
    (delta: number) => {
      if (!lightbox || !activeSection) return;
      const total = activeSection.images.length;
      if (total <= 1) return;
      setLightbox({
        sectionId: lightbox.sectionId,
        index: (lightbox.index + delta + total) % total,
      });
    },
    [lightbox, activeSection]
  );

  useEffect(() => {
    if (!lightbox) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        stepImage(-1);
      } else if (e.key === 'ArrowRight') {
        stepImage(1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightbox, closeLightbox, stepImage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F4] dark:bg-[#131011] text-[#1E1A1B] dark:text-[#F6EFF1] transition-colors duration-300">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF7F4]/95 dark:bg-[#131011]/95 backdrop-blur-sm border-b border-[#E8DCE0] dark:border-[#2E2528]">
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

      {/* Main Content */}
      <main className="flex-1 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 lg:py-20">
        {/* Intro Header */}
        <div className="pb-12 sm:pb-14 border-b border-[#E8DCE0] dark:border-[#2E2528] flex flex-col items-center text-center gap-4">
          <img
            src={freelance.folderImage.src}
            alt={freelance.folderImage.alt}
            width={freelance.folderImage.width}
            height={freelance.folderImage.height}
            loading="eager"
            className="w-24 sm:w-28 h-auto block"
          />
          <div>
            <p className="font-poppins text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-2">
              {freelance.label}
            </p>
            <h1 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-[#8B1E41] dark:text-[#E88FA6] tracking-tight leading-tight">
              {freelance.title}
            </h1>
            <p className="mt-3 text-[15px] sm:text-base text-[#5A4F52] dark:text-[#CFC3C7] max-w-xl mx-auto">
              {freelance.intro}
            </p>
          </div>
        </div>

        {/* Editorial Split Showcase Sections */}
        <div className="divide-y divide-[#E8DCE0] dark:divide-[#2E2528]">
          {freelance.sections.map((section) => {
            const isSocial = section.layout === 'social';

            return (
              <section
                key={section.id}
                aria-labelledby={`section-${section.id}`}
                className="py-16 sm:py-20 lg:py-24"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                  {/* Editorial Copy Column */}
                  <div
                    className={`lg:col-span-4 text-center lg:text-left ${
                      isSocial ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {section.detailsNote && (
                      <p className="font-poppins text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-3">
                        {section.detailsNote}
                      </p>
                    )}
                    <h2
                      id={`section-${section.id}`}
                      className="font-playfair font-semibold text-3xl sm:text-4xl text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight leading-tight"
                    >
                      {section.title}
                    </h2>
                    {section.caption && (
                      <p className="mt-4 text-[15px] sm:text-base text-[#5A4F52] dark:text-[#CFC3C7] leading-[1.8] max-w-md mx-auto lg:mx-0">
                        {section.caption}
                      </p>
                    )}
                    <p className="mt-6 text-xs font-medium text-[#8B7A80] dark:text-[#A39499]">
                      Tap any visual to view full size
                    </p>
                  </div>

                  {/* Showcase Visual Column */}
                  <div
                    className={`lg:col-span-8 ${
                      isSocial ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    {!isSocial ? (
                      <div
                        className={
                          section.images.length === 1
                            ? 'max-w-2xl mx-auto lg:ml-auto lg:mr-0'
                            : 'grid grid-cols-1 sm:grid-cols-2 gap-6'
                        }
                      >
                        {section.images.map((image, idx) => (
                          <button
                            key={image.src}
                            type="button"
                            onClick={() => setLightbox({ sectionId: section.id, index: idx })}
                            className="group block w-full rounded-2xl overflow-hidden bg-white dark:bg-[#1C1618] border border-[#E8DCE0] dark:border-[#34282C] shadow-[0_18px_40px_-24px_rgba(30,26,27,0.22)] cursor-zoom-in transition-all duration-300 hover:border-[#8B1E41] dark:hover:border-[#E88FA6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E41]"
                            aria-label={`Enlarge ${image.alt}`}
                          >
                            <img
                              src={image.src}
                              alt={image.alt}
                              width={image.width}
                              height={image.height}
                              loading="lazy"
                              className="w-full h-auto block object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                            />
                          </button>
                        ))}
                      </div>
                    ) : (
                      /* Transparent floating iPhone cutouts — zero cream background, zero boxy frame */
                      <div className="w-full rounded-3xl bg-[#F4ECEF]/80 dark:bg-[#1D1518] border border-[#EADCE1]/80 dark:border-[#33252A] px-6 sm:px-10 lg:px-14 py-10 sm:py-14">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center justify-items-center">
                          {section.images.map((image, idx) => (
                            <button
                              key={image.src}
                              type="button"
                              onClick={() => setLightbox({ sectionId: section.id, index: idx })}
                              className={`group block cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B1E41] rounded-2xl transition-transform duration-500 ease-out hover:-translate-y-1.5 hover:scale-[1.02] ${
                                idx === 0
                                  ? 'w-full max-w-[235px] sm:max-w-[255px] lg:max-w-[275px]'
                                  : 'w-full max-w-[270px] sm:max-w-[295px] lg:max-w-[325px]'
                              }`}
                              aria-label={`Enlarge ${image.alt}`}
                            >
                              <img
                                src={image.src}
                                alt={image.alt}
                                width={image.width}
                                height={image.height}
                                loading="lazy"
                                className="w-full h-auto block select-none drop-shadow-[0_24px_34px_rgba(40,18,26,0.22)] dark:drop-shadow-[0_26px_44px_rgba(0,0,0,0.62)]"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Centered Bottom Back Link */}
        <div className="pt-8 border-t border-[#E8DCE0] dark:border-[#2E2528] flex justify-center">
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
      </main>

      {/* Click-to-Enlarge Lightbox Modal */}
      {lightbox && activeSection && activeImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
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

          {activeSection.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  stepImage(-1);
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
                  stepImage(1);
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
              src={activeImage.src}
              alt={activeImage.alt}
              width={activeImage.width}
              height={activeImage.height}
              className={`max-w-full max-h-[82vh] w-auto h-auto object-contain block ${
                activeSection.layout === 'social'
                  ? 'drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]'
                  : 'rounded-xl'
              }`}
            />
            <p className="text-xs sm:text-sm text-[#E5DCE0] text-center">
              {activeImage.alt}
              {activeSection.images.length > 1 && (
                <span className="ml-2 text-[#B8A8AE] tabular-nums">
                  ({lightbox.index + 1} / {activeSection.images.length})
                </span>
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FreelanceProjectsPage;
