import React, { useState, useRef, useEffect } from 'react';
import { ArrowDown, FileText, ExternalLink, MousePointer } from 'lucide-react';
import IndianTimeClock from './IndianTimeClock';

export const Hero: React.FC = () => {
  const [isStickyExpanded, setIsStickyExpanded] = useState(false);
  const [isWireframeExpanded, setIsWireframeExpanded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tapPulse, setTapPulse] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const progress = Math.min(100, Math.max(0, Math.round((window.scrollY / totalScroll) * 100)));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleKineticWidgetTap = () => {
    setTapPulse(true);
    setTimeout(() => setTapPulse(false), 600);
    const nextSection = document.getElementById('craft');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const circleCircumference = 2 * Math.PI * 16;
  const strokeDashoffset = circleCircumference - (scrollProgress / 100) * circleCircumference;

  const marqueePhrases = [
    'USER EXPERIENCE',
    'INTERFACE DESIGN',
    'INTERACTIVE PROTOTYPING',
    'VISUAL STORYTELLING',
    'DIGITAL EXPERIENCES',
  ];

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative pt-24 sm:pt-28 md:pt-32 bg-[#FAFAF9] dark:bg-[#090B11] overflow-hidden transition-colors duration-300"
    >
      {/* Subtle architectural sketchbook grid backdrop */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.045] dark:opacity-[0.07]"
        style={{
          backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      {/* Soft Ambient Aura */}
      <div className="absolute -top-24 right-0 w-96 h-96 bg-violet-400/10 dark:bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-24 w-80 h-80 bg-indigo-300/10 dark:bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-5 sm:px-8 relative z-10 pb-14 md:pb-20">
        {/* Asymmetric Split-Screen Hero Layout (Stacked Portrait-First on Mobile, Split on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Right Column on Desktop (Shown First on Mobile for Visual Impact) */}
          <div className="lg:col-span-5 lg:order-2 flex flex-col items-center justify-center relative">
            <div className="relative group my-2 flex items-center justify-center">
              
              {/* Top-Left Kinetic Scroll & Tap Dial (Desktop) */}
              <button
                type="button"
                onClick={handleKineticWidgetTap}
                style={{
                  transform: `translate(${mousePos.x * -10}px, ${mousePos.y * -10}px)`,
                  transition: 'transform 0.15s ease-out',
                }}
                className={`hidden sm:flex absolute -top-4 -left-8 lg:-left-10 z-20 items-center gap-2.5 p-2 pr-3.5 rounded-full bg-white/95 dark:bg-[#141826]/95 backdrop-blur-sm border border-slate-200/90 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-[#7C3AED]/60 cursor-pointer select-none group/dial transition-all duration-300 ${
                  tapPulse ? 'scale-110 ring-4 ring-[#7C3AED]/25' : 'hover:scale-105'
                }`}
                title="Responds to scroll & tap — tap to explore"
                aria-label="Interactive scroll progress indicator"
              >
                <div className="relative w-8 h-8 flex items-center justify-center">
                  <svg className="w-8 h-8 -rotate-90" viewBox="0 0 40 40">
                    <circle
                      cx="20"
                      cy="20"
                      r="16"
                      fill="none"
                      className="stroke-slate-200 dark:stroke-slate-700"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="20"
                      cy="20"
                      r="16"
                      fill="none"
                      className="stroke-[#7C3AED] dark:stroke-[#A78BFA] transition-all duration-200"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray={circleCircumference}
                      strokeDashoffset={strokeDashoffset}
                    />
                  </svg>
                  <ArrowDown
                    style={{ transform: `rotate(${scrollProgress * 1.8}deg)` }}
                    className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#A78BFA] absolute transition-transform duration-200"
                  />
                </div>
                <div className="text-left">
                  <span className="block text-[10px] font-poppins font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100 leading-none tabular-nums">
                    {scrollProgress > 0 ? `${scrollProgress}% Read` : 'Scroll or Tap'}
                  </span>
                  <span className="block text-[9px] text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                    Explore Canvas
                  </span>
                </div>
              </button>

              {/* Circular Profile Photo */}
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-slate-900/10 dark:border-white/15 shadow-xl bg-white dark:bg-slate-900 p-1.5 transition-colors">
                <img
                  src="/assets/profile.jpg"
                  alt="Janvi Gupta — UI/UX and Visual Designer"
                  className="w-full h-full object-cover rounded-full transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />
              </div>

              {/* Animated Cursor Badge: "This is Janvi 👋" */}
              <div
                style={{
                  transform: `translate(${mousePos.x * 8}px, ${mousePos.y * 8}px)`,
                  transition: 'transform 0.1s ease-out',
                }}
                className="absolute -top-1 -right-2 sm:-right-6 z-30 bg-[#111827] dark:bg-[#1E2235] text-white shadow-lg rounded-full px-3.5 py-1.5 flex items-center gap-2 select-none border border-slate-700/80 transition-all hover:scale-105"
              >
                <MousePointer className="w-3.5 h-3.5 text-[#A78BFA] fill-[#7C3AED]" />
                <span className="font-poppins font-semibold text-xs tracking-tight whitespace-nowrap">
                  This is Janvi
                </span>
                <span className="animate-wave text-sm select-none" role="img" aria-label="waving hand">
                  👋
                </span>
              </div>

              {/* Interactive Sticky Note (Desktop) */}
              <button
                type="button"
                style={{
                  transform: `translate(${mousePos.x * 12}px, ${mousePos.y * 12}px)`,
                  transition: 'transform 0.15s ease-out',
                }}
                onClick={() => setIsStickyExpanded(!isStickyExpanded)}
                className={`hidden sm:block absolute -bottom-2 -right-8 lg:-right-10 z-20 cursor-pointer select-none transition-all duration-300 text-left ${
                  isStickyExpanded ? 'scale-105' : 'hover:-translate-y-1'
                }`}
                title="Tap sticky note to expand"
              >
                <div className="p-3 rounded-xl bg-[#FEF9C3] dark:bg-[#3A3114] border border-amber-300/80 dark:border-amber-600/50 shadow-md max-w-[185px] text-amber-950 dark:text-amber-100 text-xs rotate-2">
                  <div className="flex items-center justify-between text-[10px] text-amber-700/80 dark:text-amber-300/80 font-semibold mb-1">
                    <span>✦ Studio Note</span>
                    <span className="underline">tap</span>
                  </div>
                  <p className="font-medium leading-snug">
                    {isStickyExpanded
                      ? '“Clarity and empathy always win over decorative clutter.”'
                      : '“User clarity > ornamental noise”'}
                  </p>
                </div>
              </button>

              {/* Wireframe Personal Trait Card (Desktop) */}
              <button
                type="button"
                style={{
                  transform: `translate(${mousePos.x * -12}px, ${mousePos.y * 10}px)`,
                  transition: 'transform 0.15s ease-out',
                }}
                onClick={() => setIsWireframeExpanded(!isWireframeExpanded)}
                className={`hidden sm:block absolute -bottom-4 -left-8 lg:-left-12 z-20 cursor-pointer select-none transition-all duration-300 text-left ${
                  isWireframeExpanded ? 'scale-105' : 'hover:-translate-y-1'
                }`}
                title="Tap to inspect personal traits"
              >
                <div className="p-3 rounded-xl bg-white dark:bg-[#141826] border border-slate-200 dark:border-slate-700/80 shadow-md w-44 -rotate-2">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2 border-b border-slate-100 dark:border-slate-800 pb-1 font-poppins font-semibold">
                    <span className="text-[#7C3AED] dark:text-[#A78BFA]">Traits</span>
                    <span>{isWireframeExpanded ? 'expanded' : 'tap'}</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="w-full h-6 bg-slate-50 dark:bg-slate-800/80 rounded-md border border-dashed border-violet-300 dark:border-violet-500/40 flex items-center justify-center">
                      <span className="text-[10px] font-poppins font-bold text-slate-800 dark:text-slate-100 tracking-tight">
                        Storyteller
                      </span>
                    </div>
                    {isWireframeExpanded && (
                      <div className="grid grid-cols-2 gap-1.5 pt-1">
                        <div className="h-6 bg-violet-50 dark:bg-violet-950/60 rounded-md border border-violet-200 dark:border-violet-700/50 flex items-center justify-center text-[9px] text-violet-800 dark:text-violet-200 font-poppins font-bold">
                          Empathy
                        </div>
                        <div className="h-6 bg-slate-100 dark:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[9px] text-slate-800 dark:text-slate-200 font-poppins font-bold">
                          UI/UX
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            </div>

            {/* Mobile Interactive Tap Chips (Clean layout for 360px-640px viewports) */}
            <div className="flex sm:hidden flex-wrap items-center justify-center gap-2.5 mt-4">
              <button
                type="button"
                onClick={() => setIsWireframeExpanded(!isWireframeExpanded)}
                className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white dark:bg-[#141826] border border-slate-200 dark:border-slate-700 shadow-2xs text-xs font-poppins font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
              >
                {isWireframeExpanded ? 'Storyteller · Empathy · UI/UX' : 'Storyteller (tap)'}
              </button>
              <button
                type="button"
                onClick={() => setIsStickyExpanded(!isStickyExpanded)}
                className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-[#FEF9C3] dark:bg-[#3A3114] border border-amber-300/80 dark:border-amber-600/50 text-xs font-medium text-amber-950 dark:text-amber-100 cursor-pointer"
              >
                {isStickyExpanded ? 'Clarity > Noise' : '✦ Studio Note'}
              </button>
            </div>
          </div>

          {/* Left Column on Desktop: Editorial Story, Live IST Time & Location, and Actions */}
          <div className="lg:col-span-7 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left space-y-5">
            
            {/* Live Location & Indian Standard Time Row */}
            <div className="hero-enter inline-flex items-center px-3.5 py-1.5 rounded-xl bg-white/80 dark:bg-[#121623]/90 border border-slate-200/90 dark:border-slate-800 shadow-2xs transition-colors duration-200 hover:border-[#7C3AED]/40">
              <IndianTimeClock variant="hero" />
            </div>

            <div className="space-y-3 max-w-2xl">
              {/* Small Editorial Introduction Label */}
              <span className="hero-enter hero-delay-1 block text-[11px] font-poppins font-semibold tracking-[0.28em] uppercase text-slate-400 dark:text-slate-500">
                INTRODUCTION
              </span>

              {/* Main Welcoming Heading */}
              <h1 className="hero-enter hero-delay-2 text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold font-poppins text-[#111827] dark:text-white tracking-tight leading-[1.15] text-balance">
                Hello, I&apos;m Janvi Gupta.
              </h1>

              {/* Updated Designation */}
              <p className="hero-enter hero-delay-3 text-sm sm:text-base font-bold tracking-wide text-[#7C3AED] dark:text-[#A78BFA] font-poppins">
                UI/UX &amp; Experience Designer
              </p>

              {/* Updated Conversational Intro Copy */}
              <p className="hero-enter hero-delay-4 text-base sm:text-[17px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
                I enjoy exploring ideas and turning them into thoughtful, meaningful digital experiences. Beyond design, I&apos;m a sports enthusiast who loves staying active, trying new things and being involved in experiences that bring people together.
              </p>
            </div>

            {/* Action Buttons (Touch-Friendly, Single-Line & Subtle Hover Lift) */}
            <div className="hero-enter hero-delay-5 pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3.5 w-full sm:w-auto">
              <a
                href="https://drive.google.com/drive/folders/1_SAtcgPR2ocQhWOhpc3EnT3EwAED3JGr?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="group min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#111827] dark:bg-[#7C3AED] hover:bg-[#7C3AED] dark:hover:bg-[#6D28D9] text-white text-xs sm:text-sm font-poppins font-bold tracking-wide transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap"
              >
                <FileText className="w-4 h-4 transition-transform duration-200 group-hover:scale-105" />
                <span>View Resume</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </a>

              <a
                href="#projects"
                className="group min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-white dark:bg-[#141826] hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-[#7C3AED]/50 dark:hover:border-[#A78BFA]/50 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-poppins font-bold tracking-wide border border-slate-300 dark:border-slate-700 transition-all duration-200 shadow-2xs hover:shadow-sm hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap"
              >
                <span>Check Out My Work</span>
                <ArrowDown className="w-4 h-4 text-slate-500 dark:text-slate-400 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA]" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Signature Rhythmic Editorial Marquee Strip */}
      <div className="border-y border-slate-200/90 dark:border-slate-800 bg-white/80 dark:bg-[#0D101B]/90 py-3.5 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-8 text-[11px] sm:text-xs font-poppins font-bold tracking-[0.22em] text-slate-500 dark:text-slate-400 uppercase whitespace-nowrap">
          {[...marqueePhrases, ...marqueePhrases].map((phrase, idx) => (
            <span key={idx} className="inline-flex items-center gap-8">
              <span>{phrase}</span>
              <span className="text-[#7C3AED] dark:text-[#A78BFA]" aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
