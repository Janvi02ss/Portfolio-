import React, { useState, useRef } from 'react';
import { ArrowDown, FileText, ExternalLink, MousePointer, Layers, Layout, Palette, Sparkles, Check, MoveRight, Eye } from 'lucide-react';

export const Hero: React.FC = () => {
  // Interactive "Curious About" toggles state
  const [activeCuriousTab, setActiveCuriousTab] = useState<string>('design-systems');

  // Interactive FigJam Sticky Note state
  const [isStickyExpanded, setIsStickyExpanded] = useState(false);
  const [isWireframeExpanded, setIsWireframeExpanded] = useState(false);

  // Mouse parallax state for subtle interactive feel
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const curiousAreas = [
    {
      id: 'design-systems',
      title: 'Colour & Design Systems',
      subtitle: 'Systemic consistency & tokens',
      icon: Palette,
      insight: 'Constructing robust token architectures, intentional contrast ratios, and semantic colour variables that seamlessly bridge Figma libraries with production code.',
      artifacts: ['Semantic color tokens', 'Accessible contrast (WCAG AA)', 'Figma component variants', 'Design-to-code alignment'],
    },
    {
      id: 'grids-layouts',
      title: 'Grids & Layouts',
      subtitle: 'Mathematical rhythm & spatial harmony',
      icon: Layout,
      insight: 'Employing rigorous 8pt/4pt spatial grids, modular horizontal scale, and adaptive flex layouts so every screen breathes naturally across mobile, tablet, and widescreen viewports.',
      artifacts: ['8pt spatial rules', 'Fluid responsive breakpoints', 'Nested border-radius math', 'Optical vertical balance'],
    },
    {
      id: 'information-architecture',
      title: 'Information Architecture',
      subtitle: 'Clarity, wayfinding & taxonomy',
      icon: Layers,
      insight: 'Distilling complex user workflows into clear mental models, logical user journeys, and hierarchy-driven navigation that eliminates cognitive friction.',
      artifacts: ['Card sorting & taxonomy', 'End-to-end user flows', 'Progressive disclosure', 'Navigation schemas'],
    },
    {
      id: 'visual-hierarchy',
      title: 'Visual Hierarchy',
      subtitle: 'Typographic order & focal control',
      icon: Sparkles,
      insight: 'Directing the user eye with deliberate scale, weight contrast, and restrained whitespace—ensuring key actions are immediately discoverable without visual clutter.',
      artifacts: ['Typographic scale (1.25 ratio)', 'Intentional negative space', 'Focal path orchestration', 'Content-first prioritization'],
    },
  ];

  const activeCuriousItem = curiousAreas.find((item) => item.id === activeCuriousTab) || curiousAreas[0];

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-[#FAFAF9]"
    >
      {/* Subtle architectural grid lines for authentic design workspace feel */}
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

          {/* Creative Workspace Composition around Portrait & Name */}
          <div className="relative mb-8 w-full max-w-2xl flex flex-col items-center">
            
            {/* Artifact 1: Figma Frame Selection Label (Top-Left) */}
            <div
              style={{
                transform: `translate(${mousePos.x * -10}px, ${mousePos.y * -10}px)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="hidden lg:flex absolute -top-8 -left-6 items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200/90 shadow-2xs text-[11px] font-mono text-slate-600 select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
              <span className="font-semibold text-slate-800">Frame: 01_Hero</span>
              <span className="text-slate-400">·</span>
              <span className="text-slate-500">Auto-layout ⬡</span>
            </div>

            {/* Artifact 2: Interactive FigJam Sticky Note (Top-Right) */}
            <div
              style={{
                transform: `translate(${mousePos.x * 12}px, ${mousePos.y * 12}px)`,
                transition: 'transform 0.15s ease-out',
              }}
              onClick={() => setIsStickyExpanded(!isStickyExpanded)}
              className={`hidden md:block absolute -top-4 -right-10 lg:-right-16 z-20 cursor-pointer select-none transition-all duration-300 ${
                isStickyExpanded ? 'scale-105' : 'hover:-translate-y-1'
              }`}
              title="Click sticky note to expand thought"
            >
              <div className="p-3.5 rounded-xl bg-[#FEF9C3] border border-amber-300/80 shadow-sm text-left max-w-[200px] text-amber-950 font-sans text-xs rotate-2 transition-transform">
                <div className="flex items-center justify-between text-[10px] text-amber-700/80 font-mono mb-1 font-semibold">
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

            {/* Centerpiece: Profile Photograph (Circle Layout) with Refined Animated Cursor */}
            <div className="relative group my-2">
              {/* Refined subtle border & quiet shadow in circle layout */}
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-slate-900/10 shadow-lg bg-white p-1">
                <img
                  src="/assets/profile.jpg"
                  alt="Janvi Gupta - UI/UX & Visual Designer"
                  className="w-full h-full object-cover rounded-full transition-transform duration-700 group-hover:scale-105"
                  loading="eager"
                />
              </div>

              {/* Refined Animated Figma-style Cursor Badge: "This is Janvi 👋" */}
              <div
                style={{
                  transform: `translate(${mousePos.x * 8}px, ${mousePos.y * 8}px)`,
                  transition: 'transform 0.1s ease-out',
                }}
                className="absolute -top-3.5 -right-4 sm:-right-8 z-30 bg-[#0F172A] text-white shadow-md rounded-full px-3 py-1.5 flex items-center gap-2 select-none border border-slate-700/80 transition-all hover:scale-105"
              >
                {/* Modern Figma Cursor Pointer */}
                <MousePointer className="w-3.5 h-3.5 text-[#A78BFA] fill-[#7C3AED]" />
                <span className="font-poppins font-semibold text-xs tracking-tight">
                  This is Janvi
                </span>
                <span className="animate-wave text-sm select-none" role="img" aria-label="waving hand">
                  👋
                </span>
              </div>

              {/* Artifact 3: Mini Wireframe Flow Preview Card (Bottom-Left) */}
              <div
                style={{
                  transform: `translate(${mousePos.x * -12}px, ${mousePos.y * 10}px)`,
                  transition: 'transform 0.15s ease-out',
                }}
                onClick={() => setIsWireframeExpanded(!isWireframeExpanded)}
                className={`hidden md:block absolute -bottom-5 -left-10 lg:-left-16 z-20 cursor-pointer select-none transition-all duration-300 ${
                  isWireframeExpanded ? 'scale-105' : 'hover:scale-102'
                }`}
                title="Click to toggle wireframe detail"
              >
                <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-sm text-left w-44 -rotate-2">
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 mb-2 border-b border-slate-100 pb-1">
                    <span className="text-[#7C3AED] font-semibold">Wireframe</span>
                    <span>{isWireframeExpanded ? 'expanded' : 'low-fi'}</span>
                  </div>
                  {/* Wireframe skeleton UI blocks */}
                  <div className="space-y-1.5">
                    <div className="w-16 h-2 bg-slate-200 rounded-sm" />
                    <div className="w-full h-5 bg-slate-100 rounded border border-dashed border-slate-300 flex items-center justify-center">
                      <span className="text-[8px] font-mono text-slate-400">❖ hero.component</span>
                    </div>
                    {isWireframeExpanded && (
                      <div className="grid grid-cols-2 gap-1 pt-1 animate-fadeIn">
                        <div className="h-6 bg-purple-50 rounded border border-purple-200 flex items-center justify-center text-[7px] text-purple-700 font-mono">card_A</div>
                        <div className="h-6 bg-slate-50 rounded border border-slate-200 flex items-center justify-center text-[7px] text-slate-600 font-mono">card_B</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>

            {/* Artifact 4: Design Shortcut Chip (Bottom-Right, subtle) */}
            <div
              style={{
                transform: `translate(${mousePos.x * 10}px, ${mousePos.y * -8}px)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="hidden lg:flex absolute bottom-0 -right-6 items-center gap-1.5 px-2.5 py-1 rounded-md bg-white border border-slate-200 shadow-2xs text-[10px] font-mono text-slate-500 select-none"
            >
              <span className="px-1 py-0.2 bg-slate-100 border border-slate-200 rounded text-[9px] text-slate-700 font-bold">⇧A</span>
              <span>Auto Layout</span>
            </div>

          </div>

          {/* Name & Title with Refined Typographic Scale */}
          <div className="space-y-2.5 max-w-2xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-poppins text-[#0F172A] tracking-tight leading-tight uppercase">
              JANVI GUPTA
            </h1>

            <p className="text-xs sm:text-sm font-bold tracking-wider text-slate-600 uppercase font-poppins">
              Human-Centered Design <span className="text-slate-300 mx-1.5">·</span> UI/UX <span className="text-slate-300 mx-1.5">·</span> Visual Experience
            </p>
          </div>

          {/* Action Buttons: Clean, Sophisticated Editorial Button System */}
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
              <span>Selected Work</span>
              <ArrowDown className="w-3.5 h-3.5 text-slate-500" />
            </a>
          </div>

        </div>

        {/* Section 3: "Curious About" Interactive Skills Section */}
        <div className="mt-20 pt-12 border-t border-slate-200/90">
          
          {/* Section Header */}
          <div className="text-center mb-8">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#7C3AED] font-semibold block mb-1">
              Things I love exploring through design
            </span>
            <h2 className="text-xl sm:text-2xl font-poppins font-black text-[#0F172A] tracking-tight uppercase">
              CURIOUS ABOUT
            </h2>
          </div>

          {/* Interactive Segmented Skill Area Toggles */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 max-w-4xl mx-auto mb-6">
            {curiousAreas.map((area) => {
              const Icon = area.icon;
              const isActive = activeCuriousTab === area.id;
              return (
                <button
                  key={area.id}
                  onClick={() => setActiveCuriousTab(area.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                    isActive
                      ? 'bg-white border-[#7C3AED] shadow-sm ring-1 ring-[#7C3AED]/20'
                      : 'bg-white/60 hover:bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className={`p-2 rounded-xl transition-colors ${
                      isActive ? 'bg-[#7C3AED] text-white' : 'bg-slate-100 text-slate-600'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED]" />
                    )}
                  </div>
                  <div>
                    <h3 className={`text-xs font-poppins font-bold tracking-tight leading-snug ${
                      isActive ? 'text-[#0F172A]' : 'text-slate-700'
                    }`}>
                      {area.title}
                    </h3>
                    <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                      {area.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Area Detailed Editorial Insight Panel */}
          <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs transition-all duration-300 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              <div className="md:col-span-8 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#7C3AED] font-semibold bg-purple-50 px-2 py-0.5 rounded-md border border-purple-100">
                    Active Focus
                  </span>
                  <h4 className="font-poppins font-black text-slate-900 text-base sm:text-lg tracking-tight">
                    {activeCuriousItem.title}
                  </h4>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeCuriousItem.insight}
                </p>
              </div>

              {/* Artifacts Checklist */}
              <div className="md:col-span-4 bg-slate-50/80 rounded-2xl p-4 border border-slate-100 space-y-2">
                <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block mb-1">
                  Deliverables & Artifacts
                </span>
                {activeCuriousItem.artifacts.map((artifact, aIdx) => (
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
