import React, { useState, useRef, useEffect } from 'react';
import { ArrowDown, FileText, ExternalLink, MousePointer, Layers, Compass, Sparkles, Check, HeartHandshake } from 'lucide-react';

export const Hero: React.FC = () => {
  // Interactive Design Lenses state
  const [activeLensTab, setActiveLensTab] = useState<string>('micro-interactions');

  // Interactive FigJam Sticky Note & Wireframe state
  const [isStickyExpanded, setIsStickyExpanded] = useState(false);
  const [isWireframeExpanded, setIsWireframeExpanded] = useState(false);

  // Scroll & tap reactive animation state for top-left widget
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tapPulse, setTapPulse] = useState(false);

  // Mouse parallax state for subtle interactive feel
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
    const aboutEl = document.getElementById('about');
    if (aboutEl && scrollProgress < 5) {
      aboutEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const designLenses = [
    {
      id: 'micro-interactions',
      title: 'Emotional Micro-Interactions',
      subtitle: 'Tactile feedback & human motion',
      icon: Sparkles,
      insight: 'Crafting subtle kinetic responses, purposeful state transitions, and responsive hover cues that make digital interfaces feel intuitive, alive, and genuinely thoughtful.',
      artifacts: ['State-driven transitions', 'Tactile hover & tap feedback', 'Motion choreography', 'Reduced-motion empathy'],
    },
    {
      id: 'frictionless-journeys',
      title: 'Frictionless User Journeys',
      subtitle: 'Zero cognitive guesswork',
      icon: Compass,
      insight: 'Untangling dense workflows into effortless, goal-oriented user flows—anticipating hesitation points and guiding users smoothly from entry to resolution.',
      artifacts: ['Mental model mapping', 'Task-flow simplification', 'Edge-case empathy', 'Progressive disclosure'],
    },
    {
      id: 'intentional-space',
      title: 'Intentional Negative Space',
      subtitle: 'Spatial calm & optical balance',
      icon: Layers,
      insight: 'Using disciplined grid math and generous whitespace not as emptiness, but as an active structural tool that elevates legibility and focuses attention.',
      artifacts: ['8pt spatial rhythm', 'Optical focal control', 'Editorial breathing room', 'Cross-device fluidity'],
    },
    {
      id: 'narrative-systems',
      title: 'Narrative Design Systems',
      subtitle: 'Identity woven into scale',
      icon: HeartHandshake,
      insight: 'Uniting expressive brand storytelling with scalable UI component libraries, semantic tokens, and WCAG AA accessible contrast that bridges Figma and code.',
      artifacts: ['Semantic design tokens', 'Accessible type scales', 'Reusable UI variants', 'Brand-to-product cohesion'],
    },
  ];

  const activeLens = designLenses.find((item) => item.id === activeLensTab) || designLenses[0];
  const circleCircumference = 2 * Math.PI * 16;
  const strokeDashoffset = circleCircumference - (scrollProgress / 100) * circleCircumference;

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden bg-[#FAFAF9]"
    >
      {/* Subtle architectural dot grid for authentic design workspace feel */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `radial-gradient(#0F172A 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Main Hero Container */}
        <div className="flex flex-col items-center text-center">

          {/* Creative Workspace Composition around Circle Portrait */}
          <div className="relative mb-8 w-full max-w-2xl flex flex-col items-center">
            
            {/* Artifact 1 (Top-Left): Interactive Scroll & Tap Kinetic Dial (replaces Frame 01_Hero) */}
            <button
              type="button"
              onClick={handleKineticWidgetTap}
              style={{
                transform: `translate(${mousePos.x * -10}px, ${mousePos.y * -10}px)`,
                transition: 'transform 0.15s ease-out',
              }}
              className={`hidden md:flex absolute -top-4 -left-4 lg:-left-10 items-center gap-2.5 p-2 pr-3.5 rounded-full bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-sm hover:shadow-md hover:border-[#7C3AED]/50 cursor-pointer select-none group transition-all duration-300 ${
                tapPulse ? 'scale-110 ring-4 ring-[#7C3AED]/25' : 'hover:scale-105'
              }`}
              title="Responds to scroll & tap — tap to explore"
              aria-label="Interactive scroll progress indicator"
            >
              <div className="relative w-9 h-9 flex items-center justify-center">
                <svg className="w-9 h-9 -rotate-90" viewBox="0 0 40 40">
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="20"
                    cy="20"
                    r="16"
                    fill="none"
                    stroke="#7C3AED"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={circleCircumference}
                    strokeDashoffset={strokeDashoffset}
                    className="transition-all duration-200"
                  />
                </svg>
                <ArrowDown
                  style={{ transform: `rotate(${scrollProgress * 1.8}deg)` }}
                  className="w-3.5 h-3.5 text-[#7C3AED] absolute transition-transform duration-200 group-hover:translate-y-0.5"
                />
              </div>
              <div className="text-left">
                <span className="block text-[10px] font-poppins font-bold uppercase tracking-wider text-slate-800 leading-none">
                  {scrollProgress > 0 ? `${scrollProgress}% Explored` : 'Scroll or Tap'}
                </span>
                <span className="block text-[9px] text-slate-400 font-medium mt-0.5">
                  Interactive Canvas
                </span>
              </div>
            </button>

            {/* Artifact 2: Interactive FigJam Sticky Note (Top-Right) */}
            <div
              style={{
                transform: `translate(${mousePos.x * 12}px, ${mousePos.y * 12}px)`,
                transition: 'transform 0.15s ease-out',
              }}
              onClick={() => setIsStickyExpanded(!isStickyExpanded)}
              className={`hidden md:block absolute -top-2 -right-6 lg:-right-14 z-20 cursor-pointer select-none transition-all duration-300 ${
                isStickyExpanded ? 'scale-105' : 'hover:-translate-y-1'
              }`}
              title="Click sticky note to expand thought"
            >
              <div className="p-3.5 rounded-xl bg-[#FEF9C3] border border-amber-300/80 shadow-sm text-left max-w-[195px] text-amber-950 font-sans text-xs rotate-2 transition-transform">
                <div className="flex items-center justify-between text-[10px] text-amber-700/80 font-semibold mb-1">
                  <span>✦ Note</span>
                  <span className="text-[9px] underline">tap</span>
                </div>
                <p className="font-medium leading-snug">
                  {isStickyExpanded
                    ? '“Clarity and user empathy always triumph over decorative clutter.”'
                    : '“User clarity > ornamental noise ✦”'}
                </p>
              </div>
            </div>

            {/* Centerpiece: Profile Photograph (Circle Layout Only) with Refined Animated Cursor */}
            <div className="relative group my-2">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-slate-900/10 shadow-lg bg-white p-1">
                <img
                  src="/assets/profile.jpg"
                  alt="Janvi Gupta - UI/UX & Visual Designer"
                  className="w-full h-full object-cover rounded-full transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />
              </div>

              {/* Refined Animated Cursor Badge: "This is Janvi 👋" */}
              <div
                style={{
                  transform: `translate(${mousePos.x * 8}px, ${mousePos.y * 8}px)`,
                  transition: 'transform 0.1s ease-out',
                }}
                className="absolute -top-2 -right-4 sm:-right-8 z-30 bg-[#0F172A] text-white shadow-md rounded-full px-3.5 py-1.5 flex items-center gap-2 select-none border border-slate-700/80 transition-all hover:scale-105"
              >
                <MousePointer className="w-3.5 h-3.5 text-[#A78BFA] fill-[#7C3AED]" />
                <span className="font-poppins font-semibold text-xs tracking-tight">
                  This is Janvi
                </span>
                <span className="animate-wave text-sm select-none" role="img" aria-label="waving hand">
                  👋
                </span>
              </div>

              {/* Artifact 3: Mini Wireframe Preview Card (Bottom-Left) with Personal UX Traits */}
              <div
                style={{
                  transform: `translate(${mousePos.x * -12}px, ${mousePos.y * 10}px)`,
                  transition: 'transform 0.15s ease-out',
                }}
                onClick={() => setIsWireframeExpanded(!isWireframeExpanded)}
                className={`hidden md:block absolute -bottom-4 -left-10 lg:-left-16 z-20 cursor-pointer select-none transition-all duration-300 ${
                  isWireframeExpanded ? 'scale-105' : 'hover:scale-102'
                }`}
                title="Tap to inspect wireframe traits"
              >
                <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm text-left w-44 -rotate-2">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mb-2 border-b border-slate-100 pb-1 font-poppins font-semibold">
                    <span className="text-[#7C3AED]">Wireframe</span>
                    <span>{isWireframeExpanded ? 'expanded' : 'tap'}</span>
                  </div>
                  {/* Wireframe UI blocks showing concise informative words about Janvi */}
                  <div className="space-y-1.5">
                    <div className="w-14 h-1.5 bg-slate-200 rounded-full" />
                    <div className="w-full h-6 bg-slate-50 rounded-md border border-dashed border-purple-300 flex items-center justify-center">
                      <span className="text-[10px] font-poppins font-bold text-slate-800 tracking-tight">
                        Storyteller
                      </span>
                    </div>
                    {isWireframeExpanded && (
                      <div className="grid grid-cols-2 gap-1.5 pt-1 animate-fadeIn">
                        <div className="h-6 bg-purple-50 rounded-md border border-purple-200 flex items-center justify-center text-[9px] text-purple-800 font-poppins font-bold">
                          Empathy
                        </div>
                        <div className="h-6 bg-slate-100 rounded-md border border-slate-200 flex items-center justify-center text-[9px] text-slate-800 font-poppins font-bold">
                          UI/UX
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>

          </div>

          {/* Mobile Interactive Artifacts Row (prevents overlap on mobile screens) */}
          <div className="flex md:hidden flex-wrap items-center justify-center gap-2.5 mb-6">
            <button
              type="button"
              onClick={() => setIsWireframeExpanded(!isWireframeExpanded)}
              className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs text-xs font-poppins font-semibold text-slate-800 flex items-center gap-1.5 cursor-pointer"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
              <span>{isWireframeExpanded ? 'Storyteller · Empathy · UI/UX' : 'Storyteller (tap)'}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsStickyExpanded(!isStickyExpanded)}
              className="px-3 py-1.5 rounded-xl bg-[#FEF9C3] border border-amber-300/80 text-xs font-medium text-amber-950 cursor-pointer"
            >
              {isStickyExpanded ? 'Clarity > Noise' : '✦ Note'}
            </button>
          </div>

          {/* Name & Title */}
          <div className="space-y-2.5 max-w-2xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-poppins text-[#0F172A] tracking-tight leading-tight uppercase">
              JANVI GUPTA
            </h1>

            <p className="text-xs sm:text-sm font-bold tracking-wider text-slate-600 uppercase font-poppins">
              Human-Centered Design <span className="text-slate-300 mx-1.5">·</span> UI/UX <span className="text-slate-300 mx-1.5">·</span> Visual Experience
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="/assets/Janvi_Gupta_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0F172A] hover:bg-[#7C3AED] text-white text-xs font-poppins font-bold tracking-wider uppercase transition-all duration-300 shadow-sm hover:shadow-md cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View Resume (PDF)</span>
              <ExternalLink className="w-3 h-3 opacity-70 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white hover:bg-slate-100 text-slate-800 text-xs font-poppins font-bold tracking-wider uppercase border border-slate-300 transition-all duration-300 shadow-2xs hover:shadow-xs cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Check Out My Work</span>
              <ArrowDown className="w-3.5 h-3.5 text-slate-500" />
            </a>
          </div>

        </div>

        {/* Improvised Design Lenses Section (Replaced "Curious About" & "Things I love exploring through design") */}
        <div className="mt-20 pt-14 border-t border-slate-200/90">
          
          {/* Bigger, Crisp Poppins Heading */}
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-[#0F172A] tracking-tight uppercase">
              WHAT DRIVES MY DESIGN CRAFT
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] mx-auto mt-3 rounded-full" />
          </div>

          {/* Interactive Distinct Skill Area Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto mb-6">
            {designLenses.map((lens) => {
              const Icon = lens.icon;
              const isActive = activeLensTab === lens.id;
              return (
                <button
                  key={lens.id}
                  onClick={() => setActiveLensTab(lens.id)}
                  className={`p-4 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between group ${
                    isActive
                      ? 'bg-white border-[#7C3AED] shadow-md ring-1 ring-[#7C3AED]/20 -translate-y-0.5'
                      : 'bg-white/70 hover:bg-white border-slate-200 hover:border-slate-300 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7C3AED] text-white' : 'bg-slate-100 text-slate-600 group-hover:text-[#7C3AED]'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
                    )}
                  </div>
                  <div>
                    <h3 className={`text-xs font-poppins font-bold tracking-tight leading-snug uppercase ${
                      isActive ? 'text-[#0F172A]' : 'text-slate-700'
                    }`}>
                      {lens.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">
                      {lens.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Lens Detailed Insight Panel */}
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs transition-all duration-300">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              <div className="md:col-span-8 space-y-2.5">
                <span className="text-[11px] font-poppins font-bold uppercase tracking-wider text-[#7C3AED] block">
                  Design Perspective
                </span>
                <h4 className="font-poppins font-black text-slate-900 text-base sm:text-lg tracking-tight uppercase">
                  {activeLens.title}
                </h4>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeLens.insight}
                </p>
              </div>

              {/* Artifacts Checklist */}
              <div className="md:col-span-4 bg-slate-50/90 rounded-2xl p-4 border border-slate-100 space-y-2">
                <span className="text-[10px] font-poppins font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  In Practice
                </span>
                {activeLens.artifacts.map((artifact, aIdx) => (
                  <div key={aIdx} className="flex items-center gap-2 text-[11px] text-slate-700 font-medium">
                    <Check className="w-3.5 h-3.5 text-[#7C3AED] shrink-0" />
                    <span>{artifact}</span>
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
