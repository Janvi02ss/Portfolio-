import React, { useState } from 'react';
import { Compass, LayoutGrid, MousePointerClick, Layers, CheckCircle2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface DesignPointer {
  id: string;
  index: string;
  title: string;
  summary: string;
  highlights: string[];
  icon: React.FC<{ className?: string }>;
  renderInfographic: (isActive: boolean) => React.ReactNode;
}

export const DesignCraftSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('flows');

  const pointers: DesignPointer[] = [
    {
      id: 'flows',
      index: '01',
      title: 'User Flows & Information Architecture',
      summary:
        'Mapping how people actually think and move through a product—organizing complex screens into clear, intuitive pathways with zero guesswork.',
      highlights: ['User Journey Mapping', 'Screen Hierarchy & Sitemaps', 'Task-Flow Simplification'],
      icon: Compass,
      renderInfographic: () => (
        <svg viewBox="0 0 320 180" className="w-full h-auto" role="img" aria-label="User journey flow diagram">
          {/* Background frame */}
          <rect x="8" y="8" width="304" height="164" rx="14" className="fill-slate-50 dark:fill-[#0F1320] stroke-slate-200 dark:stroke-slate-700/80" strokeWidth="1.5" />
          {/* Connecting flow curve */}
          <path
            d="M 56 90 C 95 90, 95 52, 136 52 M 56 90 C 95 90, 95 128, 136 128 M 184 52 C 218 52, 218 90, 250 90 M 184 128 C 218 128, 218 90, 250 90"
            fill="none"
            className="stroke-[#7C3AED] dark:stroke-[#A78BFA]"
            strokeWidth="2.5"
            strokeDasharray="5 4"
          />
          {/* Entry Node */}
          <rect x="24" y="72" width="44" height="36" rx="10" className="fill-[#7C3AED]" />
          <circle cx="46" cy="90" r="6" className="fill-white" />
          {/* Branch Nodes */}
          <rect x="128" y="34" width="64" height="36" rx="10" className="fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="140" y1="48" x2="180" y2="48" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="3" strokeLinecap="round" />
          <line x1="140" y1="58" x2="168" y2="58" className="stroke-violet-400" strokeWidth="2.5" strokeLinecap="round" />

          <rect x="128" y="110" width="64" height="36" rx="10" className="fill-white dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.5" />
          <line x1="140" y1="124" x2="180" y2="124" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="3" strokeLinecap="round" />
          <line x1="140" y1="134" x2="164" y2="134" className="stroke-slate-300 dark:stroke-slate-500" strokeWidth="2.5" strokeLinecap="round" />

          {/* Destination Node */}
          <rect x="244" y="70" width="50" height="40" rx="12" className="fill-emerald-500/15 stroke-emerald-500" strokeWidth="2" />
          <path d="M 261 90 L 267 96 L 279 83" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: 'wireframes',
      index: '02',
      title: 'Wireframing & Responsive Grids',
      summary:
        'Structuring low-to-high fidelity interface layouts across desktop and mobile viewports so content breathes naturally on every screen size.',
      highlights: ['Mobile-First Layouts', 'Balanced Grid Structure', 'Clear Visual Hierarchy'],
      icon: LayoutGrid,
      renderInfographic: () => (
        <svg viewBox="0 0 320 180" className="w-full h-auto" role="img" aria-label="Responsive desktop and mobile wireframe infographic">
          {/* Desktop Frame */}
          <rect x="16" y="18" width="194" height="144" rx="12" className="fill-white dark:fill-[#0F1320] stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <rect x="16" y="18" width="194" height="22" rx="12" className="fill-slate-100 dark:fill-slate-800" />
          <circle cx="32" cy="29" r="3" className="fill-rose-400" />
          <circle cx="43" cy="29" r="3" className="fill-amber-400" />
          <circle cx="54" cy="29" r="3" className="fill-emerald-400" />
          {/* Hero Skeleton inside Desktop */}
          <rect x="28" y="52" width="100" height="46" rx="8" className="fill-violet-100/80 dark:fill-violet-950/60 stroke-[#7C3AED]/40" strokeWidth="1.5" strokeDasharray="4 3" />
          <rect x="136" y="52" width="62" height="46" rx="8" className="fill-slate-100 dark:fill-slate-800" />
          <rect x="28" y="108" width="52" height="40" rx="6" className="fill-slate-100 dark:fill-slate-800" />
          <rect x="87" y="108" width="52" height="40" rx="6" className="fill-slate-100 dark:fill-slate-800" />
          <rect x="146" y="108" width="52" height="40" rx="6" className="fill-slate-100 dark:fill-slate-800" />

          {/* Overlapping Mobile Frame */}
          <rect x="226" y="34" width="78" height="132" rx="14" className="fill-white dark:fill-[#161B2E] stroke-[#7C3AED] dark:stroke-[#A78BFA]" strokeWidth="2" />
          <rect x="253" y="42" width="24" height="3.5" rx="2" className="fill-slate-300 dark:fill-slate-600" />
          <rect x="236" y="56" width="58" height="36" rx="6" className="fill-violet-500/20 stroke-[#7C3AED]/50" strokeWidth="1.2" />
          <rect x="236" y="100" width="58" height="22" rx="5" className="fill-slate-100 dark:fill-slate-800" />
          <rect x="236" y="128" width="58" height="24" rx="5" className="fill-slate-100 dark:fill-slate-800" />
        </svg>
      ),
    },
    {
      id: 'prototypes',
      index: '03',
      title: 'Interactive Figma Prototyping',
      summary:
        'Turning static concepts into clickable, realistic Figma prototypes with smooth transitions, feedback cues, and testable interaction flows.',
      highlights: ['Clickable Prototype Flows', 'Smart Animate Transitions', 'Usability Validation'],
      icon: MousePointerClick,
      renderInfographic: () => (
        <svg viewBox="0 0 320 180" className="w-full h-auto" role="img" aria-label="Interactive Figma prototype flow infographic">
          <rect x="8" y="8" width="304" height="164" rx="14" className="fill-slate-50 dark:fill-[#0F1320] stroke-slate-200 dark:stroke-slate-700/80" strokeWidth="1.5" />
          {/* Screen A */}
          <rect x="34" y="26" width="90" height="128" rx="12" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <rect x="46" y="42" width="66" height="28" rx="6" className="fill-slate-100 dark:fill-slate-800" />
          <rect x="46" y="80" width="66" height="12" rx="4" className="fill-slate-200 dark:fill-slate-700" />
          <rect x="46" y="114" width="66" height="24" rx="8" className="fill-[#7C3AED]" />
          <circle cx="98" cy="126" r="10" className="fill-white/30" />
          <circle cx="98" cy="126" r="4" className="fill-white" />

          {/* Prototype Connector Curve */}
          <path d="M 112 126 C 165 126, 145 58, 194 58" fill="none" className="stroke-[#7C3AED] dark:stroke-[#A78BFA]" strokeWidth="2.5" />
          <polygon points="196,58 188,53 188,63" className="fill-[#7C3AED] dark:fill-[#A78BFA]" />

          {/* Screen B */}
          <rect x="198" y="26" width="90" height="128" rx="12" className="fill-white dark:fill-slate-900 stroke-[#7C3AED] dark:stroke-[#A78BFA]" strokeWidth="2" />
          <rect x="210" y="42" width="66" height="44" rx="8" className="fill-violet-500/15" />
          <path d="M 232 64 L 240 72 L 256 56" fill="none" className="stroke-[#7C3AED] dark:stroke-[#A78BFA]" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="210" y="96" width="66" height="10" rx="4" className="fill-slate-200 dark:fill-slate-700" />
          <rect x="210" y="114" width="46" height="10" rx="4" className="fill-slate-200 dark:fill-slate-700" />
        </svg>
      ),
    },
    {
      id: 'systems',
      index: '04',
      title: 'UI Systems & Digital Craft',
      summary:
        'Uniting accessible typography, thoughtful color palettes, and reusable UI components to deliver cohesive digital brand experiences.',
      highlights: ['Reusable Component Libraries', 'Accessible Color & Type', 'Cohesive Brand Interfaces'],
      icon: Layers,
      renderInfographic: () => (
        <svg viewBox="0 0 320 180" className="w-full h-auto" role="img" aria-label="UI components and color tokens infographic">
          <rect x="8" y="8" width="304" height="164" rx="14" className="fill-slate-50 dark:fill-[#0F1320] stroke-slate-200 dark:stroke-slate-700/80" strokeWidth="1.5" />
          {/* Typography Specimen Block */}
          <rect x="26" y="24" width="128" height="62" rx="10" className="fill-white dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="42" y="61" className="fill-slate-900 dark:fill-white font-poppins font-bold" fontSize="24">Aa</text>
          <line x1="86" y1="44" x2="138" y2="44" className="stroke-slate-700 dark:stroke-slate-200" strokeWidth="3" strokeLinecap="round" />
          <line x1="86" y1="56" x2="128" y2="56" className="stroke-slate-400" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="86" y1="68" x2="118" y2="68" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2.5" strokeLinecap="round" />

          {/* Color Swatches */}
          <rect x="26" y="98" width="128" height="54" rx="10" className="fill-white dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.5" />
          <circle cx="48" cy="125" r="11" className="fill-[#111827] dark:fill-slate-200" />
          <circle cx="76" cy="125" r="11" className="fill-[#7C3AED]" />
          <circle cx="104" cy="125" r="11" className="fill-[#A78BFA]" />
          <circle cx="132" cy="125" r="11" className="fill-[#DDD6FE]" />

          {/* Component Stack */}
          <rect x="168" y="24" width="126" height="128" rx="10" className="fill-white dark:fill-slate-900 stroke-slate-200 dark:stroke-slate-700" strokeWidth="1.5" />
          <rect x="184" y="40" width="94" height="28" rx="8" className="fill-[#7C3AED]" />
          <line x1="204" y1="54" x2="258" y2="54" className="stroke-white" strokeWidth="3" strokeLinecap="round" />

          <rect x="184" y="80" width="94" height="24" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-600" strokeWidth="1.2" />
          <circle cx="198" cy="92" r="5" className="fill-emerald-500" />
          <line x1="210" y1="92" x2="262" y2="92" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2.5" strokeLinecap="round" />

          <rect x="184" y="114" width="54" height="22" rx="11" className="fill-violet-100 dark:fill-violet-900/50" />
          <circle cx="226" cy="125" r="7" className="fill-[#7C3AED]" />
        </svg>
      ),
    },
  ];

  const activePointer = pointers.find((p) => p.id === activeId) || pointers[0];

  return (
    <section
      id="craft"
      className="py-20 md:py-28 bg-white dark:bg-[#0D1019] border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-[#111827] dark:text-white tracking-tight uppercase text-balance">
              UI, UX &amp; DIGITAL EXPERIENCES
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] dark:bg-[#A78BFA] mx-auto mt-3 rounded-full" />
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto mt-4">
              How I turn ideas into clear, usable, and thoughtful digital interfaces.
            </p>
          </div>
        </ScrollReveal>

        {/* Interactive Split & Card Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          
          {/* Interactive Pointer List (Left) */}
          <div className="lg:col-span-6 space-y-3">
            {pointers.map((pointer) => {
              const Icon = pointer.icon;
              const isActive = pointer.id === activeId;
              return (
                <button
                  key={pointer.id}
                  type="button"
                  onClick={() => setActiveId(pointer.id)}
                  onMouseEnter={() => setActiveId(pointer.id)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer group ${
                    isActive
                      ? 'bg-violet-50/70 dark:bg-[#171429] border-[#7C3AED] dark:border-[#A78BFA] shadow-sm'
                      : 'bg-[#FAFAF9] dark:bg-[#121623] border-slate-200/90 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-2.5 rounded-xl shrink-0 transition-colors ${
                        isActive
                          ? 'bg-[#7C3AED] text-white shadow-xs'
                          : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700 group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm sm:text-base font-poppins font-bold text-slate-900 dark:text-white tracking-tight">
                          <span className="text-[#7C3AED] dark:text-[#A78BFA] tabular-nums mr-2">
                            {pointer.index}.
                          </span>
                          {pointer.title}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-1.5">
                        {pointer.summary}
                      </p>

                      {/* Inline Infographic directly visible on Mobile when selected */}
                      {isActive && (
                        <div className="mt-4 lg:hidden rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-[#0D1019] p-3">
                          {pointer.renderInfographic(true)}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dedicated Desktop Infographic Preview Canvas (Right) */}
          <div className="hidden lg:block lg:col-span-6 sticky top-28">
            <div className="rounded-3xl bg-[#FAFAF9] dark:bg-[#121623] border border-slate-200/90 dark:border-slate-800 p-7 shadow-sm transition-all duration-300">
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-200/70 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-[#7C3AED] text-white">
                    {React.createElement(activePointer.icon, { className: 'w-4 h-4' })}
                  </div>
                  <div>
                    <span className="text-[11px] font-poppins font-semibold text-[#7C3AED] dark:text-[#A78BFA] block">
                      Focus Area {activePointer.index}
                    </span>
                    <h4 className="font-poppins font-bold text-slate-900 dark:text-white text-base">
                      {activePointer.title}
                    </h4>
                  </div>
                </div>
              </div>

              {/* Custom Vector Infographic */}
              <div className="rounded-2xl overflow-hidden mb-6 transition-transform duration-300">
                {activePointer.renderInfographic(true)}
              </div>

              {/* Clean Key Takeaways */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                {activePointer.highlights.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-200 font-medium bg-white dark:bg-[#0D1019] p-2.5 rounded-xl border border-slate-200/70 dark:border-slate-800"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#A78BFA] shrink-0" />
                    <span className="leading-snug">{item}</span>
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

export default DesignCraftSection;
