import React, { useState, useEffect, useRef } from 'react';
import { PenTool, Layout, Layers, Palette, Pause, Play, CheckCircle2, MousePointer } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

interface AboutProps {
  quote: string;
}

export const About: React.FC<AboutProps> = ({ quote }) => {
  // Figma-board progressive typing reveal on scroll
  const fullQuote = quote || "I gather moments like souvenirs and turn them into something of my own.";
  const [displayedQuote, setDisplayedQuote] = useState("");
  const [hasStartedTyping, setHasStartedTyping] = useState(false);
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Orbital skills state
  const [activeSkillId, setActiveSkillId] = useState<number>(0);
  const [isOrbitPaused, setIsOrbitPaused] = useState<boolean>(false);

  // Trigger typing once scrolled into view (respecting reduced motion)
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
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasStartedTyping, fullQuote]);

  // Progressive Figma typing reveal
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
      angle: 0, // Top
      icon: PenTool,
      summary: "Low-to-high fidelity interactive Figma prototypes, user journeys, and responsive user flows.",
      deliverables: ["Interactive Figma Prototypes", "Wireframe Component Sets", "Micro-interaction specs"],
    },
    {
      id: 1,
      title: "Information Architecture",
      angle: 90, // Right
      icon: Layout,
      summary: "Translating ambiguous problems into structured mental models, taxonomy, and intuitive wayfinding.",
      deliverables: ["User Journey Maps", "Taxonomy & Card Sorting", "Navigation Hierarchies"],
    },
    {
      id: 2,
      title: "Design Systems & Grids",
      angle: 180, // Bottom
      icon: Layers,
      summary: "Scalable UI component libraries, 8pt spatial grid alignment, tokens, and WCAG AA accessibility standards.",
      deliverables: ["Semantic Token Architecture", "Component Variants & Auto-layout", "Responsive Grid Math"],
    },
    {
      id: 3,
      title: "Graphic Design & Branding",
      angle: 270, // Left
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
      className="py-24 md:py-32 bg-white border-t border-slate-200/90 relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">

        {/* Section Title: Poppins Bold Uppercase */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-14">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-[#0F172A] tracking-tight uppercase">
              ABOUT ME
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] mx-auto mt-3 rounded-full" />
          </div>
        </ScrollReveal>

        {/* Clean Figma-Inspired Progressive Typing Quote Canvas (No extra chrome labels) */}
        <ScrollReveal direction="up" distance="sm" delay={100}>
          <div className="mb-16 max-w-3xl mx-auto">
            <div className="relative rounded-3xl bg-[#FAFAF9] border border-slate-200 p-8 sm:p-14 shadow-xs overflow-hidden">
              
              {/* Subtle Figma Canvas Dot Grid */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.045]"
                style={{
                  backgroundImage: `radial-gradient(#0F172A 1.5px, transparent 1.5px)`,
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Subtle Figma Selection Frame Corner Handles around Quote */}
              <div className="relative z-10 border border-[#7C3AED]/30 bg-white/60 backdrop-blur-[2px] rounded-xl p-6 sm:p-8">
                <span className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 bg-white border-2 border-[#7C3AED] rounded-[2px]" />
                <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-white border-2 border-[#7C3AED] rounded-[2px]" />
                <span className="absolute -bottom-1.5 -left-1.5 w-2.5 h-2.5 bg-white border-2 border-[#7C3AED] rounded-[2px]" />
                <span className="absolute -bottom-1.5 -right-1.5 w-2.5 h-2.5 bg-white border-2 border-[#7C3AED] rounded-[2px]" />

                <blockquote className="min-h-[96px] sm:min-h-[84px] flex items-center justify-center text-center">
                  <p className="font-editorial italic text-2xl sm:text-3xl md:text-4xl text-slate-900 leading-snug">
                    <span>“{displayedQuote}</span>
                    {!isTypingComplete ? (
                      <span className="inline-flex items-center align-middle ml-0.5">
                        <span className="inline-block w-[2.5px] h-7 sm:h-8 bg-[#7C3AED] animate-figjam-caret rounded-xs" />
                        <MousePointer className="w-3.5 h-3.5 text-[#7C3AED] fill-[#7C3AED] -ml-0.5 translate-y-3" />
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

        {/* Skills Orbit in Black Background with White Orbit Circles */}
        <div className="rounded-3xl bg-[#090D16] border border-slate-800 p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
          
          {/* Subtle Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-900/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-950/30 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-10 md:gap-14">
            
            {/* The Circular Orbit Visualizer with White Orbit Rings */}
            <div
              onMouseEnter={() => setIsOrbitPaused(true)}
              onMouseLeave={() => setIsOrbitPaused(false)}
              className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 shrink-0 flex items-center justify-center select-none"
            >
              {/* Outer White Dashed Orbit Track */}
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-white/60 pointer-events-none shadow-[0_0_15px_rgba(255,255,255,0.15)]" />
              
              {/* Inner White Concentric Track */}
              <div className="absolute inset-16 rounded-full border border-white/30 pointer-events-none" />

              {/* The Rotating Orbit Ring (Continuous Movement & Play/Pause) */}
              <div
                className={`absolute inset-4 rounded-full ${
                  isOrbitPaused ? 'paused' : 'animate-orbit-slow'
                }`}
              >
                {/* 4 Orbital Nodes positioned around circle */}
                {skills.map((skill) => {
                  const Icon = skill.icon;
                  const isSelected = activeSkillId === skill.id;

                  // Compute orbital position (percentage from center)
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
                      {/* Counter-rotating container keeps content upright */}
                      <div
                        className={isOrbitPaused ? 'paused' : 'animate-orbit-counter'}
                      >
                        <button
                          onClick={() => setActiveSkillId(skill.id)}
                          onMouseEnter={() => setActiveSkillId(skill.id)}
                          className={`group relative p-3 sm:p-3.5 rounded-full border-2 transition-all duration-300 cursor-pointer flex items-center justify-center shadow-md ${
                            isSelected
                              ? 'bg-[#7C3AED] border-white text-white shadow-[0_0_20px_rgba(124,58,237,0.7)] scale-110 ring-4 ring-white/40'
                              : 'bg-white border-white text-slate-900 hover:scale-110 hover:shadow-white/20'
                          }`}
                          aria-label={skill.title}
                        >
                          <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isSelected ? 'text-white' : 'text-[#7C3AED]'}`} />

                          {/* Skill label tooltip badge in white card */}
                          <span className={`absolute -bottom-7 whitespace-nowrap text-[10px] font-poppins font-bold uppercase px-2.5 py-0.5 rounded-md border shadow-md transition-all pointer-events-none ${
                            isSelected
                              ? 'bg-white text-slate-900 border-white opacity-100'
                              : 'bg-slate-900 text-white border-slate-700 opacity-0 group-hover:opacity-100'
                          }`}>
                            {skill.title}
                          </span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Clean White Central Hub */}
              <div className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white text-slate-900 border-4 border-white shadow-2xl flex flex-col items-center justify-center p-3 text-center">
                <span className="w-2 h-2 rounded-full bg-[#7C3AED] mb-1 animate-pulse" />
                <span className="text-[10px] font-poppins text-slate-500 uppercase font-bold tracking-wider">
                  FOCUS
                </span>
                <span className="text-xs font-poppins font-black text-slate-900 tracking-tight leading-tight mt-0.5 uppercase">
                  {activeSkill.title}
                </span>

                {/* Pause/Play toggle indicator button */}
                <button
                  onClick={() => setIsOrbitPaused(!isOrbitPaused)}
                  className="mt-2 text-[9px] font-poppins text-slate-500 hover:text-[#7C3AED] flex items-center gap-1 transition-colors cursor-pointer font-bold uppercase"
                  title={isOrbitPaused ? 'Resume Orbit' : 'Pause Orbit'}
                >
                  {isOrbitPaused ? <Play className="w-2.5 h-2.5 fill-current" /> : <Pause className="w-2.5 h-2.5 fill-current" />}
                  <span>{isOrbitPaused ? 'PLAY' : 'PAUSE'}</span>
                </button>
              </div>

            </div>

            {/* Orbit Active Detail Card on Black Background */}
            <div className="w-full md:w-80 bg-slate-900/90 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-slate-800 shadow-xl">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shadow-md">
                  {React.createElement(activeSkill.icon, { className: 'w-4 h-4 text-white' })}
                </div>
                <div>
                  <span className="text-[10px] font-poppins uppercase text-[#DDD6FE] font-bold tracking-wider block">
                    0{activeSkill.id + 1}
                  </span>
                  <h4 className="font-poppins font-black text-white text-sm tracking-tight uppercase">
                    {activeSkill.title}
                  </h4>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-5">
                {activeSkill.summary}
              </p>

              <div className="space-y-2 pt-4 border-t border-slate-800">
                <span className="text-[10px] font-poppins uppercase text-slate-400 font-bold tracking-wider block">
                  Core Competencies
                </span>
                {activeSkill.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-200 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A78BFA] shrink-0" />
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
