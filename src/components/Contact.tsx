import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const BEHANCE_URL = 'https://www.behance.net/janvigupta4';
const LINKEDIN_URL = 'https://www.linkedin.com/in/janvi-gupta-88206b217';
const RESUME_URL = 'https://drive.google.com/drive/folders/1_SAtcgPR2ocQhWOhpc3EnT3EwAED3JGr?usp=sharing';

export const Contact: React.FC = () => {
  const socialLinks = [
    { label: 'LinkedIn', href: LINKEDIN_URL },
    { label: 'Behance', href: BEHANCE_URL },
    { label: 'Resume', href: RESUME_URL },
  ];

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[#231B1E] dark:bg-[#0E0B0C] border-b border-[#382C31] dark:border-[#221B1E] text-[#FAF7F4] transition-colors duration-300"
    >
      <div className="w-full max-w-[1480px] mx-auto px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Closing Statement */}
          <ScrollReveal direction="up" distance="sm" className="lg:col-span-6">
            <p className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#E8A6B6] mb-3">
              Contact
            </p>
            <h2 className="font-playfair font-semibold text-3xl sm:text-4xl md:text-[2.6rem] text-[#FAF7F4] tracking-tight text-balance leading-[1.2]">
              Have something interesting to discuss?{' '}
              <span className="italic font-medium text-[#E8A6B6]">
                Let&apos;s connect
              </span>{' '}
              — I&apos;d love to hear from you!
            </h2>
            <p className="text-sm sm:text-base text-[#CFC3C7] mt-5">
              Always up for good conversations, collaborations &amp; new ideas.
            </p>
          </ScrollReveal>

          {/* Direct Channels & Links */}
          <ScrollReveal direction="up" distance="sm" delay={80} className="lg:col-span-6">
            <div className="divide-y divide-[#3A2E33] dark:divide-[#261E21] border-t border-b border-[#3A2E33] dark:border-[#261E21]">
              <a
                href="mailto:janviguptawork2@gmail.com"
                className="group py-5 flex items-center justify-between gap-4 transition-colors"
              >
                <div className="min-w-0">
                  <span className="block text-xs text-[#B8A8AE] mb-1">
                    Email
                  </span>
                  <span className="block text-base sm:text-lg font-medium text-[#FAF7F4] group-hover:text-[#E8A6B6] transition-colors lowercase break-all">
                    janviguptawork2@gmail.com
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#B8A8AE] group-hover:text-[#E8A6B6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </a>

              <div className="py-5">
                <span className="block text-xs text-[#B8A8AE] mb-2">
                  Phone
                </span>
                <div className="flex flex-col gap-2 text-[15px] font-medium text-[#FAF7F4] tabular-nums">
                  <a
                    href="tel:+919330765991"
                    className="w-fit hover:text-[#E8A6B6] transition-colors"
                  >
                    +91 9330765991
                  </a>
                  <a
                    href="tel:+919123792824"
                    className="w-fit hover:text-[#E8A6B6] transition-colors inline-flex flex-wrap items-baseline gap-1.5"
                  >
                    <span>+91 9123792824</span>
                    <span className="text-xs font-normal text-[#B8A8AE]">
                      (alternate mobile number)
                    </span>
                  </a>
                </div>
              </div>

              <div className="py-5">
                <span className="block text-xs text-[#B8A8AE] mb-3">
                  Elsewhere
                </span>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-sm font-medium text-[#FAF7F4] hover:text-[#E8A6B6] transition-colors whitespace-nowrap"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#B8A8AE] group-hover:text-[#E8A6B6] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
