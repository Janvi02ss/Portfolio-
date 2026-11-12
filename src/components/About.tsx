import React from 'react';
import { Quote, Layers, Layout, Palette, Sparkles, MoveRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const FigmaIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
  <svg className={className} viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 28.5C19 33.7467 14.7467 38 9.5 38C4.25329 38 0 33.7467 0 28.5C0 23.2533 4.25329 19 9.5 19H19V28.5Z" fill="#0ACF83"/>
    <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#1ABCFE"/>
    <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
    <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
    <path d="M19 19V38H28.5C33.7467 38 38 33.7467 38 28.5C38 23.2533 33.7467 19 28.5 19H19Z" fill="#A259FF"/>
  </svg>
);

interface AboutProps {
  quote: string;
  paragraphs: string[];
}

export const About: React.FC<AboutProps> = ({ quote, paragraphs }) => {
  const uiUxPillars = [
    {
      title: 'WIREFRAMING & PROTOTYPING',
      category: 'UI/UX Design',
      desc: 'Translating concepts into interactive low-to-high fidelity Figma prototypes, user flows, and streamlined navigation structures.',
      icon: FigmaIcon,
      gradient: 'from-blue-500 to-indigo-600',
      badgeColor: 'bg-blue-100 text-blue-700',
      borderColor: 'border-blue-200 hover:border-blue-400',
    },
    {
      title: 'INFORMATION ARCHITECTURE',
      category: 'UI/UX Design',
      desc: 'Organizing intuitive navigation schemes, content hierarchies, and user journeys based on genuine human behavior and research.',
      icon: Layout,
      gradient: 'from-purple-500 to-indigo-600',
      badgeColor: 'bg-purple-100 text-purple-700',
      borderColor: 'border-purple-200 hover:border-purple-400',
    },
    {
      title: 'DESIGN SYSTEMS & GRIDS',
      category: 'Interface Systems',
      desc: 'Building scalable UI components, consistent typographic hierarchies, 8pt responsive grids, and accessible color palettes.',
      icon: Layers,
      gradient: 'from-emerald-500 to-teal-600',
      badgeColor: 'bg-emerald-100 text-emerald-700',
      borderColor: 'border-emerald-200 hover:border-emerald-400',
    },
    {
      title: 'GRAPHIC DESIGN & BRANDING',
      category: 'Visual Communication',
      desc: 'Creating visual identity systems, campaign creatives, promotional banners, and multimedia assets with Adobe Photoshop & Illustrator.',
      icon: Palette,
      gradient: 'from-rose-500 to-pink-600',
      badgeColor: 'bg-rose-100 text-rose-700',
      borderColor: 'border-rose-200 hover:border-rose-400',
    },
  ];

  const tools = [
    { name: 'Figma', color: 'bg-purple-100 text-purple-800 border-purple-200' },
    { name: 'Adobe Photoshop', color: 'bg-blue-100 text-blue-800 border-blue-200' },
    { name: 'Adobe Illustrator', color: 'bg-amber-100 text-amber-900 border-amber-200' },
    { name: 'Adobe InDesign', color: 'bg-rose-100 text-rose-800 border-rose-200' },
    { name: 'Adobe AfterEffects', color: 'bg-indigo-100 text-indigo-800 border-indigo-200' },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-gradient-to-b from-white via-slate-50/50 to-white border-t border-slate-200 relative overflow-hidden">
      {/* Decorative colorful ambient glows */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-blue-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-purple-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        {/* Section Header: Poppins Bold in ALL CAPS with vibrant purple gradient underline */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-poppins font-black text-[#0F172A] tracking-tight">
              ABOUT ME
            </h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-violet-600 mx-auto mt-4 rounded-full" />
          </div>
        </ScrollReveal>

        {/* Quote Callout Card with colorful border and subtle gradient */}
        <ScrollReveal direction="up" distance="sm" delay={100}>
          <div className="mb-14 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-blue-50/80 via-white to-purple-50/80 border-2 border-indigo-100/80 relative overflow-hidden shadow-sm group hover:shadow-md transition-shadow">
            <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500" />
            <Quote className="w-14 h-14 text-indigo-500/15 absolute top-4 right-4 sm:top-6 sm:right-6 pointer-events-none group-hover:scale-110 transition-transform" />
            <blockquote className="text-2xl sm:text-3xl font-about-italic text-slate-900 leading-relaxed font-normal pl-2 sm:pl-4">
              "{quote}"
            </blockquote>
          </div>
        </ScrollReveal>

        {/* Story Paragraphs with Colorful Highlights */}
        <div className="mb-16">
          <ScrollReveal direction="up" distance="sm" delay={150}>
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/90 shadow-xs space-y-6">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-poppins font-bold uppercase tracking-wider text-slate-500">
                  Core Background & Vision
                </span>
              </div>

              {paragraphs.map((para, idx) => (
                <p
                  key={idx}
                  className="font-about-italic text-lg sm:text-xl text-slate-800 leading-relaxed font-normal"
                >
                  {para}
                </p>
              ))}

              {/* Colorful software tools row */}
              <div className="pt-6 border-t border-slate-100">
                <span className="text-xs font-poppins font-bold uppercase tracking-wider text-slate-500 block mb-3">
                  PRIMARY DESIGN TOOLKIT
                </span>
                <div className="flex flex-wrap gap-2.5">
                  {tools.map((t) => (
                    <span
                      key={t.name}
                      className={`px-3 py-1.5 rounded-xl border text-xs font-poppins font-bold shadow-2xs hover:scale-105 transition-transform ${t.color}`}
                    >
                      {t.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* UI/UX & Graphic Design Pillars (Updated per user request) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-xs font-poppins font-bold uppercase tracking-wider text-purple-600 block">
                SPECIALIZATION
              </span>
              <h3 className="text-2xl sm:text-3xl font-poppins font-black text-[#0F172A] tracking-tight">
                UI/UX & GRAPHIC DESIGN PILLARS
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {uiUxPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <ScrollReveal
                  key={pillar.title}
                  direction="up"
                  distance="sm"
                  delay={100 + idx * 80}
                >
                  <div className={`h-full bg-white rounded-3xl p-7 border-2 ${pillar.borderColor} shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group`}>
                    <div>
                      {/* Top icon and badge */}
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${pillar.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className={`text-[11px] font-poppins font-bold uppercase tracking-wider px-3 py-1 rounded-full ${pillar.badgeColor}`}>
                          {pillar.category}
                        </span>
                      </div>

                      {/* Title */}
                      <h4 className="text-base sm:text-lg font-poppins font-black text-slate-900 uppercase tracking-tight mb-2.5 group-hover:text-blue-600 transition-colors">
                        {pillar.title}
                      </h4>

                      {/* Description */}
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center text-xs font-poppins font-bold uppercase tracking-wider text-blue-600 gap-1.5 opacity-90 group-hover:translate-x-1 transition-transform">
                      <span>EXPLORE METHODOLOGY</span>
                      <MoveRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
