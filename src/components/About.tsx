import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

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
    tiltClass: '-rotate-[2.4deg] translate-y-1.5',
  },
  {
    src: '/assets/aistudio/Award_61eec4a3.jpeg',
    alt: 'Holding the cricket tournament winner trophy',
    width: 960,
    height: 1280,
    sizeClass: 'w-[195px] sm:w-[225px] md:w-[245px]',
    tiltClass: 'rotate-[1.8deg] -translate-y-1.5',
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
    tiltClass: 'rotate-[2.6deg] translate-y-2',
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
    tiltClass: '-rotate-[2.6deg] translate-y-2',
  },
  {
    src: '/assets/aistudio/nlds_2_13e3de20.jpeg',
    alt: 'Friends and teammates gathered together at NLDS',
    width: 960,
    height: 1280,
    sizeClass: 'w-[195px] sm:w-[225px] md:w-[245px]',
    tiltClass: 'rotate-[2deg] -translate-y-1.5',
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
    tiltClass: '-rotate-[2.2deg] translate-y-1.5',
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

// Three lines breaking after each comma with highlighted words ("memories", "stories", "who we are")
const QUOTE_LINES = [
  'Some moments become memories,',
  'some memories become stories,',
  'and some stories become a part of who we are.',
];
const FULL_QUOTE = QUOTE_LINES.join('\n');
const FULL_QUOTE_SR = QUOTE_LINES.join(' ');
const HIGHLIGHT_TERMS = ['memories', 'stories', 'who we are'];

function renderHighlightedLine(text: string): React.ReactNode {
  if (!text) return null;
  const pattern = new RegExp(`(${HIGHLIGHT_TERMS.join('|')})`, 'gi');
  const parts = text.split(pattern);
  return parts.map((part, i) => {
    const isHighlight = HIGHLIGHT_TERMS.some(
      (term) => term.toLowerCase() === part.toLowerCase()
    );
    return isHighlight ? (
      <span key={i} className="text-[#B52D66]">
        {part}
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    );
  });
}

export const About: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<MemoryPhoto | null>(null);
  const [isTouching, setIsTouching] = useState(false);
  const [typedCount, setTypedCount] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? FULL_QUOTE.length
        : 0;
    }
    return 0;
  });

  const quoteRef = useRef<HTMLDivElement>(null);
  const hasPlayedRef = useRef(false);

  useEffect(() => {
    if (!selectedPhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  // One-time typing animation (~50ms per character) triggered when quote scrolls into view
  useEffect(() => {
    const mq =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    if (mq?.matches) {
      hasPlayedRef.current = true;
      setTypedCount(FULL_QUOTE.length);
      return;
    }

    const el = quoteRef.current;
    if (!el || hasPlayedRef.current) return;

    let timer: number | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          observer.disconnect();

          let count = 0;
          timer = window.setInterval(() => {
            count += 1;
            setTypedCount(count);
            if (count >= FULL_QUOTE.length && timer !== null) {
              window.clearInterval(timer);
              timer = null;
            }
          }, 50);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timer !== null) window.clearInterval(timer);
    };
  }, []);

  const visibleQuote = FULL_QUOTE.slice(0, typedCount);
  const visibleLines = visibleQuote.split('\n');

  return (
    <section
      id="gallery"
      className="pt-12 sm:pt-14 pb-8 gallery-dotted-bg border-b border-[#F2D5DF] relative overflow-x-clip"
    >
      {/* Centred Heading — No label, no divider line */}
      <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 mb-6 sm:mb-8 text-center">
        <h2 className="font-bricolage font-medium text-2xl sm:text-3xl md:text-[2.1rem] text-[#4A1D33] leading-snug tracking-tight text-balance">
          The moments that have made me.
        </h2>
      </div>

      {/* Polaroid Carousel — Smooth continuous scroll + touch swipeable on mobile */}
      <div className="relative w-full overflow-x-clip">
        {/* Very light edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-12 md:w-16 z-20 bg-gradient-to-r from-[#FFF6F9]/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-12 md:w-16 z-20 bg-gradient-to-l from-[#FFF6F9]/85 to-transparent"
        />

        <div
          className="gallery-track-wrap w-full overflow-x-auto no-scrollbar touch-pan-x"
          onTouchStart={() => setIsTouching(true)}
          onTouchEnd={() => setIsTouching(false)}
          onTouchCancel={() => setIsTouching(false)}
        >
          <div
            className="animate-slide-left items-center flex"
            style={isTouching ? { animationPlayState: 'paused' } : undefined}
          >
            {[0, 1].map((setIndex) => (
              <div
                key={setIndex}
                aria-hidden={setIndex === 1}
                className="flex items-center gap-6 sm:gap-8 md:gap-10 pr-6 sm:pr-8 md:pr-10 py-4"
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
                      className={`group relative shrink-0 gallery-polaroid-frame rounded-[3px] p-2.5 pb-9 sm:p-3 sm:pb-11 transition-transform duration-300 ease-out hover:rotate-0 hover:-translate-y-2 hover:z-30 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B52D66] focus-visible:ring-offset-2 ${photo.sizeClass} ${photo.tiltClass}`}
                      aria-label={setIndex === 0 ? `View photograph: ${photo.alt}` : undefined}
                    >
                      <div
                        className={`w-full overflow-hidden rounded-[1px] bg-[#FFF0F5] ${photoFrameAspect}`}
                      >
                        <img
                          src={photo.src}
                          alt={setIndex === 0 ? photo.alt : ''}
                          width={photo.width}
                          height={photo.height}
                          loading="eager"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Three-Line Typed Quote (Reserved Space Prevents Layout Shift) */}
      <div
        ref={quoteRef}
        className="max-w-3xl mx-auto px-5 sm:px-8 mt-6 text-center"
      >
        <blockquote className="relative">
          <span className="sr-only">{FULL_QUOTE_SR}</span>

          {/* Invisible sizing ghost reserves exact 3-line height so nothing shifts */}
          <p
            aria-hidden="true"
            className="invisible pointer-events-none select-none font-fraunces font-light not-italic text-lg sm:text-xl md:text-[1.45rem] leading-[1.5] text-[#4A1D33]"
          >
            {QUOTE_LINES.map((line, i) => (
              <span key={i} className="block text-balance">
                {line}
              </span>
            ))}
          </p>

          {/* Animated visual typed quote */}
          <p
            aria-hidden="true"
            className="absolute inset-0 font-fraunces font-light not-italic text-lg sm:text-xl md:text-[1.45rem] leading-[1.5] text-[#4A1D33]"
          >
            {QUOTE_LINES.map((_, i) => (
              <span key={i} className="block text-balance">
                {renderHighlightedLine(visibleLines[i] || '')}
              </span>
            ))}
          </p>
        </blockquote>
      </div>

      {/* Polaroid Lightbox Viewer */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.alt}
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-[#230E18]/88 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 min-w-[44px] min-h-[44px] rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center border border-white/25 transition-colors cursor-pointer"
            aria-label="Close photograph viewer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="gallery-polaroid-frame rounded-[3px] p-3 pb-10 sm:p-4 sm:pb-12 max-w-2xl w-auto cursor-default"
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
