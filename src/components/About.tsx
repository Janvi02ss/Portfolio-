import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface AboutProps {
  quote?: string;
}

interface MemoryPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizeClass: string;
  offsetClass: string;
}

const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    src: '/assets/aistudio/Sports_event_47f96e8d.jpeg',
    alt: 'Team celebration on the sports field',
    width: 1280,
    height: 960,
    sizeClass: 'h-[200px] sm:h-[255px] md:h-[295px]',
    offsetClass: 'translate-y-0 sm:-translate-y-2',
  },
  {
    src: '/assets/aistudio/Award_61eec4a3.jpeg',
    alt: 'Holding the cricket tournament winner trophy',
    width: 960,
    height: 1280,
    sizeClass: 'h-[230px] sm:h-[300px] md:h-[345px]',
    offsetClass: 'translate-y-3 sm:translate-y-4',
  },
  {
    src: '/assets/aistudio/NLDS_Conference_5d9c8d5f.jpeg',
    alt: 'Addressing peers during the NLDS conference session',
    width: 603,
    height: 450,
    sizeClass: 'h-[190px] sm:h-[240px] md:h-[275px]',
    offsetClass: '-translate-y-2 sm:-translate-y-4',
  },
  {
    src: '/assets/aistudio/nlds_1_b460c862.jpeg',
    alt: 'Presenting on stage at AIESEC NLDS 2023',
    width: 960,
    height: 1280,
    sizeClass: 'h-[235px] sm:h-[305px] md:h-[350px]',
    offsetClass: 'translate-y-1 sm:translate-y-2',
  },
  {
    src: '/assets/aistudio/NGO_7f014e13.jpeg',
    alt: 'Community outreach moment sharing smiles and toys with children',
    width: 592,
    height: 309,
    sizeClass: 'h-[195px] sm:h-[245px] md:h-[280px]',
    offsetClass: 'translate-y-3 sm:-translate-y-3',
  },
  {
    src: '/assets/aistudio/nlds_0ce54238.jpeg',
    alt: 'Group memory with fellow delegates at NLDS 2023',
    width: 1280,
    height: 960,
    sizeClass: 'h-[205px] sm:h-[265px] md:h-[305px]',
    offsetClass: '-translate-y-1 sm:translate-y-3',
  },
  {
    src: '/assets/aistudio/Leo_8c703288.jpeg',
    alt: 'Volunteering at the Lions Club annual district conference',
    width: 960,
    height: 1280,
    sizeClass: 'h-[235px] sm:h-[305px] md:h-[350px]',
    offsetClass: '-translate-y-2 sm:-translate-y-3',
  },
  {
    src: '/assets/aistudio/nlds_2_13e3de20.jpeg',
    alt: 'Friends and teammates gathered together at NLDS',
    width: 960,
    height: 1280,
    sizeClass: 'h-[225px] sm:h-[290px] md:h-[330px]',
    offsetClass: 'translate-y-2 sm:translate-y-4',
  },
  {
    src: '/assets/aistudio/MB_iLahi_3875e33a.jpeg',
    alt: 'Handwritten note held up against a warm city sunset',
    width: 1280,
    height: 960,
    sizeClass: 'h-[195px] sm:h-[250px] md:h-[285px]',
    offsetClass: '-translate-y-1 sm:-translate-y-2',
  },
  {
    src: '/assets/aistudio/UID_beb5bcc9.jpeg',
    alt: 'Receiving a memento of appreciation at university',
    width: 960,
    height: 1280,
    sizeClass: 'h-[230px] sm:h-[295px] md:h-[340px]',
    offsetClass: 'translate-y-2 sm:translate-y-2',
  },
  {
    src: '/assets/aistudio/nlds_3_62f5ba15.jpeg',
    alt: 'Outdoor sunny memory with a friend during conference activities',
    width: 960,
    height: 1280,
    sizeClass: 'h-[225px] sm:h-[285px] md:h-[325px]',
    offsetClass: '-translate-y-2 sm:-translate-y-4',
  },
  {
    src: '/assets/aistudio/Spirituality_0a40927a.jpeg',
    alt: 'Quiet moment of gratitude beside the ocean waves',
    width: 776,
    height: 988,
    sizeClass: 'h-[220px] sm:h-[280px] md:h-[320px]',
    offsetClass: 'translate-y-1 sm:translate-y-3',
  },
];

export const About: React.FC<AboutProps> = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryPhoto | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  return (
    <section
      id="about"
      className="py-20 md:py-28 bg-[#F6F5FA] dark:bg-[#090B11] border-b border-slate-200/80 dark:border-slate-800/80 relative overflow-hidden transition-colors duration-300"
    >
      {/* 1. Section Heading */}
      <div className="max-w-5xl mx-auto px-5 sm:px-8 relative z-10">
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="font-playfair font-bold text-3xl sm:text-4xl md:text-5xl text-[#111827] dark:text-white tracking-tight text-balance">
              The Moments That Made Me
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] dark:bg-[#A78BFA] mx-auto mt-4 rounded-full" />
          </div>
        </ScrollReveal>
      </div>

      {/* 2. Photograph Gallery: Asymmetrical Visual Journal Sliding Right-to-Left */}
      <div className="relative w-full py-6 sm:py-8 gallery-track-wrap overflow-hidden">
        {/* Soft editorial edge fade scrims */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-16 md:w-28 z-20 bg-gradient-to-r from-[#F6F5FA] dark:from-[#090B11] to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-16 md:w-28 z-20 bg-gradient-to-l from-[#F6F5FA] dark:from-[#090B11] to-transparent"
        />

        {/* Continuous Right-to-Left Moving Track */}
        <div className="animate-slide-left items-center flex">
          {[0, 1].map((setIndex) => (
            <div
              key={setIndex}
              aria-hidden={setIndex === 1}
              className="flex items-center gap-5 sm:gap-7 md:gap-9 pr-5 sm:pr-7 md:pr-9 py-4"
            >
              {MEMORY_PHOTOS.map((photo, idx) => (
                <button
                  key={`${setIndex}-${idx}`}
                  type="button"
                  tabIndex={setIndex === 1 ? -1 : 0}
                  onClick={() => setSelectedPhoto(photo)}
                  style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                  className={`group relative shrink-0 rounded-2xl overflow-hidden bg-white dark:bg-[#121522] border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-500 ease-out hover:scale-[1.02] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] ${photo.sizeClass} ${photo.offsetClass}`}
                  aria-label={setIndex === 0 ? `View photograph: ${photo.alt}` : undefined}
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
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. Short Introductory Paragraph & 4. Closing Quote (Previous Minimal Style) */}
      <div className="max-w-3xl mx-auto px-5 sm:px-8 mt-10 sm:mt-14 relative z-10 text-center">
        <ScrollReveal direction="up" distance="sm" delay={80}>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
            “A collection of memories, experiences and people that have shaped who I am today. From sports to social impact, community involvement and being part of AIESEC, every experience has left me with something to cherish.”
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" distance="sm" delay={150}>
          <blockquote className="mt-8 sm:mt-10 pt-8 sm:pt-10 border-t border-slate-200/80 dark:border-slate-800/80">
            <p className="font-editorial italic text-xl sm:text-2xl md:text-[1.75rem] text-[#111827] dark:text-slate-100 leading-relaxed tracking-tight text-balance">
              Some moments become memories, some memories become stories, and some stories become a part of who we are.
            </p>
          </blockquote>
        </ScrollReveal>
      </div>

      {/* Minimal Lightbox Viewer on Tap/Click */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.alt}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 min-w-[44px] min-h-[44px] rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
            aria-label="Close photograph viewer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[88vh] rounded-2xl overflow-hidden shadow-2xl cursor-default"
          >
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[88vh] w-auto h-auto object-contain block"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default About;
