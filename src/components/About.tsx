import React, { useState, useEffect, useRef } from 'react';
import { PenTool, Layout, Layers, Palette, Pause, Play, CheckCircle2, MousePointer } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface AboutProps {
  quote: string;
}

export const About: React.FC<AboutProps> = ({ quote }) => {
  const fullQuote = quote || "I gather moments like souvenirs and turn them into something of my own.";
  const [displayedQuote, setDisplayedQuote] = useState("");
  const [hasStartedTyping, setHasStartedTyping] = useState(false);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const [activeSkillId, setActiveSkillId] = useState<number>(0);
  const [isOrbitPaused, setIsOrbitPaused] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedQuote(fullQuote);
      setHasStartedTyping(true);
      setIsTypingComplete(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStartedTyping) {
          setHasStartedTyping(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasStartedTyping, fullQuote]);

  useEffect(() => {
    if (!hasStartedTyping || isTypingComplete) return;

    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullQuote.length) {
        setDisplayedQuote(fullQuote.slice(0, index));
        index++;
      } else {
        setIsTypingComplete(true);
        clearInterval(interval);
      }
    }, 45);

    return () => clearInterval(interval);
  }, [hasStartedTyping, isTypingComplete, fullQuote]);

  const skills = [
    {
      id: 0,
      title: "Wireframing & Prototyping",
      angle: 0,
      icon: PenTool,
      summary: "Low-to-high fidelity interactive Figma prototypes, user journeys, and responsive user flows.",
      deliverables: ["Interactive Figma Prototypes", "Wireframe Component Sets", "Micro-interaction specs"],
    },
    {
      id: 1,
      title: "Information Architecture",
      angle: 90,
      icon: Layout,
      summary: "Translating ambiguous problems into structured mental models, taxonomy, and intuitive wayfinding.",
      deliverables: ["User Journey Maps", "Taxonomy & Card Sorting", "Navigation Hierarchies"],
    },
    {
      id: 2,
      title: "Design Systems & Grids",
      angle: 180,
      icon: Layers,
      summary: "Scalable UI component libraries, 8pt spatial grid alignment, tokens, and WCAG AA accessibility standards.",
      deliverables: ["Semantic Token Architecture", "Component Variants & Auto-layout", "Responsive Grid Math"],
    },
    {
      id: 3,
      title: "Graphic Design & Branding",
      angle: 270,
      icon: Palette,
      summary: "Expressive visual hierarchy, typography craft, campaign creatives, and brand storytelling.",
      deliverables: ["Visual Identity Systems", "Marketing Collateral", "Editorial Typography"],
    },
  ];

  const activeSkill = skills[activeSkillId];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 md:py-28 bg-[#F6F5FA] dark:bg-[#090B11] border-b border-slate-200/80 dark:border-slate-800/80 relative overflow-hidden transition-colors duration-300"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 relative z-10">

        {/* Section Title */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-12 md:mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-[#111827] dark:text-white tracking-tight uppercase">
              ABOUT ME
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] dark:bg-[#A78BFA] mx-auto mt-3 rounded-full" />
          </div>
        </ScrollReveal>

        {/* Clean Figma-Inspired Progressive Typing Quote Canvas */}
        <ScrollReveal direction="up" distance="sm" delay={80}>
          <div className="mb-14 max-w-3xl mx-auto">
            <div className="relative rounded-3xl bg-white dark:bg-[#121522] border border-violet-200/70 dark:border-slate-800 p-6 sm:p-12 shadow-sm overflow-hidden">
              
              {/* Subtle Figma Canvas Dot Grid */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.04] dark:opacity-[0.07]"
                style={{
                  backgroundImage: `radial-gradient(currentColor 1.5px, transparent 1.5px)`,
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Subtle Figma Selection Frame Corner Handles around Quote */}
              <div className="relative z-10 border border-[#7C3AED]/35 dark:border-[#A78BFA]/35 bg-violet-50/35 dark:bg-[#18142E]/70 backdrop-blur-[2px] rounded-xl p-5 sm:p-8">
                <span className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-white dark:bg-[#121522] border-2 border-[#7C3AED] dark:border-[#A78BFA] rounded-[2px]" />
                <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-white dark:bg-[#121522] border-2 border-[#7C3AED] dark:border-[#A78BFA] rounded-[2px]" />
                <span className="absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 bg-white dark:bg-[#121522] border-2 border-[#7C3AED] dark:border-[#A78BFA] rounded-[2px]" />
                <span className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-white dark:bg-[#121522] border-2 border-[#7C3AED] dark:border-[#A78BFA] rounded-[2px]" />

                <blockquote className="min-h-[84px] flex items-center justify-center text-center">
                  <p className="font-editorial italic text-xl sm:text-3xl md:text-4xl text-slate-900 dark:text-slate-100 leading-snug">
                    <span>“{displayedQuote}</span>
                    {!isTypingComplete ? (
                      <span className="inline-flex items-center align-middle ml-0.5">
                        <span className="inline-block w-[2.5px] h-6 sm:h-8 bg-[#7C3AED] dark:bg-[#A78BFA] animate-figjam-caret rounded-xs" />
                        <MousePointer className="w-3.5 h-3.5 text-[#7C3AED] dark:text-[#A78BFA] fill-[#7C3AED] dark:fill-[#A78BFA] -ml-0.5 translate-y-3" />
                      </span>
                    ) : (
                      <span>”</span>
                    )}
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Refined Deep Plum-Indigo Orbital Skills Visualizer */}
        <div className="rounded-3xl bg-gradient-to-br from-[#1A1330] via-[#131026] to-[#1D1538] border border-violet-900/40 dark:border-slate-800 p-6 sm:p-10 md:p-12 text-white shadow-xl relative overflow-hidden">
          
          <div className="absolute top-0 right-0 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-fuchsia-700/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 md:gap-14">
            
            {/* Circular Orbit Visualizer (Mobile-safe sizing) */}
            <div
              onMouseEnter={() => setIsOrbitPaused(true)}
              onMouseLeave={() => setIsOrbitPaused(false)}
              className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 shrink-0 flex items-center justify-center select-none"
            >
              {/* Outer Soft Lavender Dashed Track */}
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-violet-200/60 pointer-events-none" />
              
              {/* Inner Concentric Track */}
              <div className="absolute inset-14 sm:inset-16 rounded-full border border-violet-200/25 pointer-events-none" />

              {/* Rotating Orbit Ring */}
              <div
                className={`absolute inset-4 rounded-full ${
                  isOrbitPaused ? 'paused' : 'animate-orbit-slow'
                }`}
              >
                {skills.map((skill) => {
                  const Icon = skill.icon;
                  const isSelected = activeSkillId === skill.id;
                  const rad = (skill.angle * Math.PI) / 180;
                  const x = 50 + 44 * Math.cos(rad);
                  const y = 50 + 44 * Math.sin(rad);

                  return (
                    <div
                      key={skill.id}
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        transform: 'translate(-50%, -50%)',
                      }}
                      className="absolute z-20"
                    >
                      <div className={isOrbitPaused ? 'paused' : 'animate-orbit-counter'}>
                        <button
                          type="button"
                          onClick={() => setActiveSkillId(skill.id)}
                          onMouseEnter={() => setActiveSkillId(skill.id)}
                          className={`group relative p-2.5 sm:p-3.5 rounded-full border-2 transition-all duration-300 cursor-pointer flex items-center justify-center shadow-md ${
                            isSelected
                              ? 'bg-[#7C3AED] border-white text-white shadow-[0_0_20px_rgba(167,139,250,0.65)] scale-110 ring-4 ring-violet-200/30'
                              : 'bg-white border-violet-100 text-slate-900 hover:scale-110'
                          }`}
                          aria-label={skill.title}
                        >
                          <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isSelected ? 'text-white' : 'text-[#7C3AED]'}`} />

                          <span className={`hidden sm:block absolute -bottom-7 whitespace-nowrap text-[10px] font-poppins font-bold px-2.5 py-0.5 rounded-md border shadow-md transition-all pointer-events-none ${
                            isSelected
                              ? 'bg-white text-slate-900 border-white opacity-100'
                              : 'bg-[#131026] text-white border-violet-700/60 opacity-0 group-hover:opacity-100'
                          }`}>
                            {skill.title}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Clean Central Hub */}
              <div className="relative z-10 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-white text-slate-900 border-4 border-violet-100 shadow-2xl flex flex-col items-center justify-center p-2.5 sm:p-3 text-center">
                <span className="text-[9px] sm:text-[10px] font-poppins text-violet-700 uppercase font-bold tracking-wider">
                  Focus
                </span>
                <span className="text-[11px] sm:text-xs font-poppins font-black text-slate-900 tracking-tight leading-tight mt-0.5">
                  {activeSkill.title}
                </span>

                <button
                  type="button"
                  onClick={() => setIsOrbitPaused(!isOrbitPaused)}
                  className="mt-1.5 sm:mt-2 text-[9px] font-poppins text-slate-500 hover:text-[#7C3AED] flex items-center gap-1 transition-colors cursor-pointer font-bold uppercase"
                  title={isOrbitPaused ? 'Resume Orbit' : 'Pause Orbit'}
                >
                  {isOrbitPaused ? <Play className="w-2.5 h-2.5 fill-current" /> : <Pause className="w-2.5 h-2.5 fill-current" />}
                  <span>{isOrbitPaused ? 'Play' : 'Pause'}</span>
                </button>
              </div>
            </div>

            {/* Active Detail Card */}
            <div className="w-full md:w-80 bg-white/10 backdrop-blur-md rounded-2xl p-5 sm:p-7 border border-violet-200/15 shadow-xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shadow-md shrink-0">
                  {React.createElement(activeSkill.icon, { className: 'w-4 h-4 text-white' })}
                </div>
                <div>
                  <span className="text-[10px] font-poppins text-violet-200 font-bold tracking-wider block tabular-nums">
                    0{activeSkill.id + 1}
                  </span>
                  <h4 className="font-poppins font-bold text-white text-sm tracking-tight">
                    {activeSkill.title}
                  </h4>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-violet-100/90 leading-relaxed mb-5">
                {activeSkill.summary}
              </p>

              <div className="space-y-2 pt-4 border-t border-white/10">
                <span className="text-[10px] font-poppins uppercase text-violet-200/75 font-bold tracking-wider block">
                  Core Competencies
                </span>
                {activeSkill.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-white/90 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#C4B5FD] shrink-0" />
                    <span>{item}</span>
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

export default About;
