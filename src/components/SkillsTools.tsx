import React from 'react';
import ScrollReveal from './ScrollReveal';

const DESIGN_SKILLS = [
  'User Research & Flows',
  'Wireframing & Prototyping',
  'Information Architecture',
  'Visual Hierarchy & Layout',
  'Design Systems',
  'Brand & Graphic Design',
  'Creativity & Visual Thinking',
  'Problem-Solving',
  'Communication',
  'Innovation',
];

const FigmaLogo: React.FC = () => (
  <svg viewBox="0 0 38 57" className="w-7 h-7" fill="none" aria-hidden="true">
    <path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE" />
    <path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83" />
    <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
    <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
    <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
  </svg>
);

const IllustratorLogo: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
    <rect width="48" height="48" rx="9" fill="#330000" />
    <rect x="1.5" y="1.5" width="45" height="45" rx="7.5" fill="none" stroke="#FF9A00" strokeWidth="2" strokeOpacity="0.35" />
    <text
      x="24"
      y="31"
      textAnchor="middle"
      fill="#FF9A00"
      fontFamily="Arial, Helvetica, sans-serif"
      fontWeight="700"
      fontSize="21"
      letterSpacing="-0.5"
    >
      Ai
    </text>
  </svg>
);

const PhotoshopLogo: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
    <rect width="48" height="48" rx="9" fill="#001E36" />
    <rect x="1.5" y="1.5" width="45" height="45" rx="7.5" fill="none" stroke="#31A8FF" strokeWidth="2" strokeOpacity="0.35" />
    <text
      x="24"
      y="31"
      textAnchor="middle"
      fill="#31A8FF"
      fontFamily="Arial, Helvetica, sans-serif"
      fontWeight="700"
      fontSize="21"
      letterSpacing="-0.5"
    >
      Ps
    </text>
  </svg>
);

const InDesignLogo: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
    <rect width="48" height="48" rx="9" fill="#49021F" />
    <rect x="1.5" y="1.5" width="45" height="45" rx="7.5" fill="none" stroke="#FF3366" strokeWidth="2" strokeOpacity="0.35" />
    <text
      x="24"
      y="31"
      textAnchor="middle"
      fill="#FF3366"
      fontFamily="Arial, Helvetica, sans-serif"
      fontWeight="700"
      fontSize="21"
      letterSpacing="-0.5"
    >
      Id
    </text>
  </svg>
);

const AfterEffectsLogo: React.FC = () => (
  <svg viewBox="0 0 48 48" className="w-9 h-9" aria-hidden="true">
    <rect width="48" height="48" rx="9" fill="#00005B" />
    <rect x="1.5" y="1.5" width="45" height="45" rx="7.5" fill="none" stroke="#9999FF" strokeWidth="2" strokeOpacity="0.35" />
    <text
      x="24"
      y="31"
      textAnchor="middle"
      fill="#9999FF"
      fontFamily="Arial, Helvetica, sans-serif"
      fontWeight="700"
      fontSize="21"
      letterSpacing="-0.5"
    >
      Ae
    </text>
  </svg>
);

const TOOLS = [
  { name: 'Figma', category: 'Interface & Prototyping', Logo: FigmaLogo },
  { name: 'Adobe Illustrator', category: 'Vector & Identity', Logo: IllustratorLogo },
  { name: 'Adobe Photoshop', category: 'Image & Compositing', Logo: PhotoshopLogo },
  { name: 'Adobe InDesign', category: 'Editorial & Print', Logo: InDesignLogo },
  { name: 'Adobe After Effects', category: 'Motion & Visuals', Logo: AfterEffectsLogo },
];

export const SkillsTools: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-24 md:py-32 bg-[#FAF7F4] dark:bg-[#131011] border-b border-[#E8DCE0] dark:border-[#2E2528] transition-colors duration-300"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <ScrollReveal direction="up" distance="sm">
          <div className="pb-8 border-b border-[#E8DCE0] dark:border-[#2E2528]">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#9F475C] dark:text-[#E3A2B1] mb-3">
              Capabilities
            </p>
            <h2 className="font-playfair font-semibold text-3xl sm:text-4xl md:text-[2.6rem] text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight">
              Skills &amp; Tools
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Design Skills (Left Column) */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="up" distance="sm" delay={60}>
              <h3 className="text-sm font-semibold text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight mb-6">
                Design Skills
              </h3>
              <ul className="divide-y divide-[#E8DCE0] dark:divide-[#2E2528] border-t border-b border-[#E8DCE0] dark:border-[#2E2528]">
                {DESIGN_SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="py-3 text-[15px] text-[#4E4447] dark:text-[#CFC3C7] flex items-center justify-between"
                  >
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          {/* Tools with Authentic Brand Logos (Right Column) */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="up" distance="sm" delay={120}>
              <h3 className="text-sm font-semibold text-[#1E1A1B] dark:text-[#F6EFF1] tracking-tight mb-6">
                Tools
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {TOOLS.map(({ name, category, Logo }) => (
                  <div
                    key={name}
                    className="flex items-center gap-4 p-4 sm:p-5 rounded-xl bg-white dark:bg-[#1B1618] border border-[#E8DCE0] dark:border-[#2E2528] hover:border-[#D4A4B1] dark:hover:border-[#63444E] transition-colors duration-200"
                  >
                    <div className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0">
                      <Logo />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[15px] font-semibold text-[#1E1A1B] dark:text-[#F6EFF1] leading-snug">
                        {name}
                      </p>
                      <p className="text-xs text-[#6F6266] dark:text-[#A39499] mt-0.5">
                        {category}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsTools;
