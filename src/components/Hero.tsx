import React, { useState, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import IndianTimeClock from './IndianTimeClock';
import BrowserQuoteCard from './BrowserQuoteCard';

const RESUME_URL = 'https://drive.google.com/drive/folders/1_SAtcgPR2ocQhWOhpc3EnT3EwAED3JGr?usp=sharing';

const CORE_SKILLS = [
  'User Research',
  'User Flows & IA',
  'Wireframing',
  'Prototyping',
  'Visual Design',
  'Storytelling',
];

const FigmaLogo: React.FC = () => (
  <svg viewBox="0 0 38 57" className="h-6 w-auto" fill="none" aria-hidden="true">
    <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
    <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
    <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
    <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
    <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
  </svg>
);

const IllustratorLogo: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-7 h-7" aria-hidden="true">
    <rect width="48" height="48" rx="9" fill="#330000" />
    <rect x="1.5" y="1.5" width="45" height="45" rx="7.5" fill="none" stroke="#FF9A00" strokeWidth="2" strokeOpacity="0.35" />
    <text x="24" y="31" textAnchor="middle" fill="#FF9A00" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="21" letterSpacing="-0.5">
      Ai
    </text>
  </svg>
);

const PhotoshopLogo: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-7 h-7" aria-hidden="true">
    <rect width="48" height="48" rx="9" fill="#001E36" />
    <rect x="1.5" y="1.5" width="45" height="45" rx="7.5" fill="none" stroke="#31A8FF" strokeWidth="2" strokeOpacity="0.35" />
    <text x="24" y="31" textAnchor="middle" fill="#31A8FF" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="21" letterSpacing="-0.5">
      Ps
    </text>
  </svg>
);

const InDesignLogo: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-7 h-7" aria-hidden="true">
    <rect width="48" height="48" rx="9" fill="#49021F" />
    <rect x="1.5" y="1.5" width="45" height="45" rx="7.5" fill="none" stroke="#FF3366" strokeWidth="2" strokeOpacity="0.35" />
    <text x="24" y="31" textAnchor="middle" fill="#FF3366" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="21" letterSpacing="-0.5">
      Id
    </text>
  </svg>
);

const AfterEffectsLogo: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-7 h-7" aria-hidden="true">
    <rect width="48" height="48" rx="9" fill="#00005B" />
    <rect x="1.5" y="1.5" width="45" height="45" rx="7.5" fill="none" stroke="#9999FF" strokeWidth="2" strokeOpacity="0.35" />
    <text x="24" y="31" textAnchor="middle" fill="#9999FF" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="21" letterSpacing="-0.5">
      Ae
    </text>
  </svg>
);

const AdobeXdLogo: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-7 h-7" aria-hidden="true">
    <rect width="48" height="48" rx="9" fill="#470137" />
    <rect x="1.5" y="1.5" width="45" height="45" rx="7.5" fill="none" stroke="#FF61F6" strokeWidth="2" strokeOpacity="0.35" />
    <text x="24" y="31" textAnchor="middle" fill="#FF61F6" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontSize="21" letterSpacing="-0.5">
      Xd
    </text>
  </svg>
);

const TOOLS = [
  { name: 'Figma', Logo: FigmaLogo },
  { name: 'Illustrator', Logo: IllustratorLogo },
  { name: 'Photoshop', Logo: PhotoshopLogo },
  { name: 'InDesign', Logo: InDesignLogo },
  { name: 'After Effects', Logo: AfterEffectsLogo },
  { name: 'Adobe XD', Logo: AdobeXdLogo },
];

export const Hero: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <section
      id="about"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative isolate bg-[#FDFBFC] dark:bg-[#140F12] pt-28 sm:pt-32 md:pt-36 pb-20 md:pb-24 border-b border-[#E8DCE0] dark:border-[#2E2528] transition-colors duration-300 overflow-x-clip"
    >
      {/* Drifting soft radial-gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden z-0"
      >
        <div className="about-blob about-blob-1" />
        <div className="about-blob about-blob-2" />
        <div className="about-blob about-blob-3" />
      </div>

      <div id="top" className="sr-only" aria-hidden="true" />

      <div className="relative z-10 w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Profile Portrait — Larger & Uncropped */}
          <div className="lg:col-span-5 lg:order-2 flex justify-center lg:justify-end">
            <div className="hero-portrait-enter relative flex flex-col items-center w-full max-w-[26.5rem]">
              {/* Small Browser-Window Quote Card directly above profile photo */}
              <div className="w-full mb-5">
                <BrowserQuoteCard />
              </div>

              {/* Soft Ambient Blush Halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#F2D5DD]/65 via-[#FAF0F2]/30 to-transparent dark:from-[#9F475C]/20 dark:via-transparent blur-xl -z-10"
              />

              <div
                style={{
                  transform: `translate3d(${mousePos.x * 6}px, ${mousePos.y * 6}px, 0)`,
                  transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="group relative w-64 sm:w-72 md:w-80 lg:w-[24rem] xl:w-[26.5rem] aspect-[1134/1239] rounded-[24px] overflow-hidden border-[6px] border-white dark:border-[#2A2125] bg-[#1F1A18] shadow-[0_26px_58px_-22px_rgba(30,20,24,0.3)] dark:shadow-[0_28px_62px_-22px_rgba(0,0,0,0.68)]"
              >
                <img
                  src="/assets/aistudio/WhatsApp_Image_2026-12-24_at_3.38.15_PM_e35f47f9.jpeg"
                  alt="Portrait of Janvi Gupta, UI/UX and Experience Designer"
                  width={1134}
                  height={1239}
                  referrerPolicy="no-referrer"
                  loading="eager"
                  className="w-full h-full object-contain block"
                />
              </div>

              <div className="mt-4 inline-flex items-center gap-1.5 select-none">
                <span className="text-xs sm:text-sm font-normal tracking-wide text-[#6A5D61] dark:text-[#CFC3C7]">
                  This is Janvi
                </span>
                <span className="animate-wave text-sm" role="img" aria-label="waving hand">
                  👋
                </span>
              </div>
            </div>
          </div>

          {/* Monumental Light Typography & Personal Introduction */}
          <div className="lg:col-span-7 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="hero-enter mb-6">
              <IndianTimeClock variant="hero" />
            </div>

            <h1 className="hero-enter hero-delay-1 font-dm-serif font-normal text-[2.65rem] sm:text-[3.75rem] md:text-[4.5rem] lg:text-[4.75rem] xl:text-[5.5rem] leading-[1.04] tracking-[-0.015em] whitespace-nowrap select-none text-black dark:text-[#F6EFF1]">
              Janvi Gupta
            </h1>

            <p className="hero-enter hero-delay-2 mt-4 font-nunito text-xs sm:text-[13px] font-medium tracking-[0.22em] uppercase text-[#5A4F52] dark:text-[#CFC3C7]">
              UI/UX &amp; Experience Designer
            </p>

            <div className="hero-enter hero-delay-3 mt-7 text-[15px] sm:text-[16.5px] max-w-xl">
              <p className="font-bricolage font-medium not-italic text-[#000000] dark:text-[#FAF4F6] leading-[1.82]">
                I&apos;m an{' '}
                <span className="about-highlight">ambivert by choice</span>, someone who enjoys both the quiet moments and the energy of new experiences.
              </p>
              <p className="mt-4 font-lora font-normal not-italic text-[#4f3d45] dark:text-[#D9C8CE] leading-[1.9]">
                Since childhood, I dreamt of becoming a pilot, but today, I let my creativity take flight through design. I&apos;ve always been an active and curious child, constantly immersing myself in something new, whether it was playing sports, getting lost in books, or putting my thoughts into words in my journal.
              </p>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="hero-enter hero-delay-4 mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <a
                href="#projects"
                className="group min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[6px] bg-[#9F475C] hover:bg-[#873A4D] dark:bg-[#A64F64] dark:hover:bg-[#B85B71] text-white text-sm font-medium transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F475C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F4] dark:focus-visible:ring-offset-[#131011]"
              >
                <span>Selected Work</span>
                <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              </a>

              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[44px] inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-[6px] border border-[#D8C5CB] dark:border-[#6B545D] hover:border-[#9F475C] dark:hover:border-[#E3A2B1] text-[#1E1A1B] dark:text-[#F6EFF1] hover:text-[#9F475C] dark:hover:text-[#E3A2B1] text-sm font-medium transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9F475C]"
              >
                <span>View Resume</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Skills I have + Software Logos */}
            <div className="hero-enter hero-delay-5 mt-10 pt-7 border-t border-[#E8DCE0] dark:border-[#2E2528] w-full max-w-xl">
              <h2 className="font-dm-serif font-normal text-xl sm:text-[1.4rem] text-[#1E1A1B] dark:text-[#F6EFF1] tracking-normal leading-snug">
                Skills I have
              </h2>
              <p className="mt-1.5 text-[13.5px] text-[#5A4F52] dark:text-[#CFC3C7] leading-relaxed">
                {CORE_SKILLS.join(' · ')}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                {TOOLS.map(({ name, Logo }) => (
                  <div
                    key={name}
                    className="flex flex-col items-center gap-1.5 min-w-[54px]"
                    title={name}
                  >
                    <div className="w-11 h-11 rounded-lg bg-white dark:bg-[#1A1517] border border-[#E8DCE0] dark:border-[#33272B] flex items-center justify-center shadow-[0_1px_2px_rgba(30,26,27,0.04)] transition-transform duration-200 hover:-translate-y-0.5">
                      <Logo />
                    </div>
                    <span className="text-[11px] text-[#5A4F52] dark:text-[#CFC3C7] font-medium whitespace-nowrap">
                      {name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
