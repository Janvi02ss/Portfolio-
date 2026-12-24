import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface MemoryPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizeClass: string;
  tiltClass: string;
}

const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    src: '/assets/aistudio/Sports_event_47f96e8d.jpeg',
    alt: 'Team celebration on the sports field',
    width: 1280,
    height: 960,
    sizeClass: 'w-[225px] sm:w-[265px] md:w-[290px]',
    tiltClass: '-rotate-[2.4deg] translate-y-2',
  },
  {
    src: '/assets/aistudio/Award_61eec4a3.jpeg',
    alt: 'Holding the cricket tournament winner trophy',
    width: 960,
    height: 1280,
    sizeClass: 'w-[195px] sm:w-[225px] md:w-[245px]',
    tiltClass: 'rotate-[1.8deg] -translate-y-2',
  },
  {
    src: '/assets/aistudio/NLDS_Conference_5d9c8d5f.jpeg',
    alt: 'Addressing peers during the NLDS conference session',
    width: 603,
    height: 450,
    sizeClass: 'w-[220px] sm:w-[260px] md:w-[285px]',
    tiltClass: '-rotate-[1.4deg] -translate-y-1',
  },
  {
    src: '/assets/aistudio/nlds_1_b460c862.jpeg',
    alt: 'Presenting on stage at AIESEC NLDS 2023',
    width: 960,
    height: 1280,
    sizeClass: 'w-[195px] sm:w-[225px] md:w-[245px]',
    tiltClass: 'rotate-[2.6deg] translate-y-2.5',
  },
  {
    src: '/assets/aistudio/NGO_7f014e13.jpeg',
    alt: 'Community outreach moment sharing smiles and toys with children',
    width: 592,
    height: 309,
    sizeClass: 'w-[240px] sm:w-[280px] md:w-[310px]',
    tiltClass: '-rotate-[2deg] -translate-y-1.5',
  },
  {
    src: '/assets/aistudio/nlds_0ce54238.jpeg',
    alt: 'Group memory with fellow delegates at NLDS 2023',
    width: 1280,
    height: 960,
    sizeClass: 'w-[225px] sm:w-[265px] md:w-[290px]',
    tiltClass: 'rotate-[1.6deg] translate-y-1.5',
  },
  {
    src: '/assets/aistudio/Leo_8c703288.jpeg',
    alt: 'Volunteering at the Lions Club annual district conference',
    width: 960,
    height: 1280,
    sizeClass: 'w-[195px] sm:w-[225px] md:w-[245px]',
    tiltClass: '-rotate-[2.8deg] translate-y-2',
  },
  {
    src: '/assets/aistudio/nlds_2_13e3de20.jpeg',
    alt: 'Friends and teammates gathered together at NLDS',
    width: 960,
    height: 1280,
    sizeClass: 'w-[195px] sm:w-[225px] md:w-[245px]',
    tiltClass: 'rotate-[2deg] -translate-y-2',
  },
  {
    src: '/assets/aistudio/MB_iLahi_3875e33a.jpeg',
    alt: 'Handwritten note held up against a warm city sunset',
    width: 1280,
    height: 960,
    sizeClass: 'w-[220px] sm:w-[260px] md:w-[285px]',
    tiltClass: '-rotate-[1.6deg] translate-y-1',
  },
  {
    src: '/assets/aistudio/UID_beb5bcc9.jpeg',
    alt: 'Receiving a memento of appreciation at university',
    width: 960,
    height: 1280,
    sizeClass: 'w-[195px] sm:w-[225px] md:w-[245px]',
    tiltClass: 'rotate-[2.4deg] -translate-y-1.5',
  },
  {
    src: '/assets/aistudio/nlds_3_62f5ba15.jpeg',
    alt: 'Outdoor sunny memory with a friend during conference activities',
    width: 960,
    height: 1280,
    sizeClass: 'w-[195px] sm:w-[225px] md:w-[245px]',
    tiltClass: '-rotate-[2.2deg] translate-y-2',
  },
  {
    src: '/assets/aistudio/Spirituality_0a40927a.jpeg',
    alt: 'Quiet moment of gratitude beside the ocean waves',
    width: 776,
    height: 988,
    sizeClass: 'w-[195px] sm:w-[225px] md:w-[245px]',
    tiltClass: 'rotate-[1.5deg] -translate-y-1',
  },
];

export const About: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryPhoto | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  return (
    <section
      id="gallery"
      className="py-20 md:py-24 bg-[#F6EFF1]/65 dark:bg-[#191416] border-b border-[#E8DCE0] dark:border-[#2E2528] relative overflow-hidden transition-colors duration-300"
    >
      {/* Gallery Header */}
      <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16 mb-8 md:mb-10">
        <ScrollReveal direction="up" distance="sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-5 border-b border-[#E6D6DC] dark:border-[#2E2528]">
            <h2 className="font-poppins font-medium text-xl sm:text-2xl md:text-[1.75rem] text-[#1E1A1B] dark:text-[#F6EFF1] leading-snug tracking-tight text-balance">
              The moments that have made me.
            </h2>
            <p className="text-xs sm:text-sm text-[#7A6B70] dark:text-[#A39499] whitespace-nowrap shrink-0 tabular-nums">
              Polaroid Collection · {MEMORY_PHOTOS.length} Photos
            </p>
          </div>
        </ScrollReveal>
      </div>

      {/* Continuous Right-to-Left Polaroid Gallery */}
      <div className="relative w-full py-6 sm:py-8 gallery-track-wrap overflow-hidden">
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 md:w-28 z-20 bg-gradient-to-r from-[#F7F1F2] dark:from-[#191416] to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 md:w-28 z-20 bg-gradient-to-l from-[#F7F1F2] dark:from-[#191416] to-transparent"
        />

        <div className="animate-slide-left items-center flex">
          {[0, 1].map((setIndex) => (
            <div
              key={setIndex}
              aria-hidden={setIndex === 1}
              className="flex items-center gap-7 sm:gap-9 md:gap-11 pr-7 sm:pr-9 md:pr-11 py-5"
            >
              {MEMORY_PHOTOS.map((photo, idx) => {
                const isLandscape = photo.width > photo.height;
                const photoFrameAspect =
                  photo.width / photo.height > 1.5
                    ? 'aspect-[16/10]'
                    : isLandscape
                      ? 'aspect-[4/3]'
                      : 'aspect-[3/4]';

                return (
                  <button
                    key={`${setIndex}-${idx}`}
                    type="button"
                    tabIndex={setIndex === 1 ? -1 : 0}
                    onClick={() => setSelectedPhoto(photo)}
                    className={`group relative shrink-0 polaroid-frame rounded-[3px] p-3 pb-10 sm:p-3.5 sm:pb-12 transition-all duration-500 ease-out hover:rotate-0 hover:-translate-y-2.5 hover:scale-[1.035] hover:z-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F475C] focus-visible:ring-offset-2 ${photo.sizeClass} ${photo.tiltClass}`}
                    aria-label={setIndex === 0 ? `View photograph: ${photo.alt}` : undefined}
                  >
                    <div
                      className={`w-full overflow-hidden rounded-[1px] bg-[#E8DFE2] ${photoFrameAspect}`}
                    >
                      <img
                        src={photo.src}
                        alt={setIndex === 0 ? photo.alt : ''}
                        width={photo.width}
                        height={photo.height}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover block transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Closing Personal Quote */}
      <div className="max-w-3xl mx-auto px-5 sm:px-8 mt-8 text-center">
        <ScrollReveal direction="up" distance="sm" delay={80}>
          <blockquote>
            <p className="font-editorial italic text-lg sm:text-xl md:text-[1.45rem] text-[#5A4F52] dark:text-[#CFC3C7] leading-relaxed tracking-tight text-balance">
              Some moments become memories, some memories become stories, and some stories become a part of who we are.
            </p>
          </blockquote>
        </ScrollReveal>
      </div>

      {/* Polaroid Lightbox Viewer */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.alt}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-[#0F0C0D]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 min-w-[44px] min-h-[44px] rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
            aria-label="Close photograph viewer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="polaroid-frame rounded-[3px] p-3.5 pb-12 sm:p-4 sm:pb-14 max-w-2xl w-auto cursor-default"
          >
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[72vh] w-auto h-auto object-contain block"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default About;
