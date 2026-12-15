import React from 'react';
import { Mail, Phone, ExternalLink, FileText, ArrowUpRight, Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.97 0 1.76-.79 1.76-1.76a1.76 1.76 0 0 0-3.52 0c0 .97.79 1.76 1.76 1.76m1.4 9.74v-8.37H5.06v8.37z" />
  </svg>
);

export const Contact: React.FC = () => {
  const contactChannels = [
    {
      id: 'email',
      title: 'EMAIL',
      value: 'janviguptawork2@gmail.com',
      actionUrl: 'mailto:janviguptawork2@gmail.com',
      actionType: 'Send Email',
      icon: Mail,
      gradient: 'from-[#7C3AED] to-[#4F46E5]',
      isEmail: true,
    },
    {
      id: 'phone1',
      title: '',
      value: '+91 9330765991',
      actionUrl: 'tel:+919330765991',
      actionType: 'Call Now',
      icon: Phone,
      gradient: 'from-violet-600 to-purple-600',
      isEmail: false,
    },
    {
      id: 'phone2',
      title: '',
      value: '+91 9123792824',
      actionUrl: 'tel:+919123792824',
      actionType: 'Call Now',
      icon: Phone,
      gradient: 'from-purple-600 to-indigo-600',
      isEmail: false,
    },
  ];

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-white dark:bg-[#0D1019] text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-slate-800/80 relative overflow-hidden transition-colors duration-300"
    >
      {/* Subtle Background Ambient Glow */}
      <div className="absolute top-10 right-10 w-80 h-80 bg-[#7C3AED]/10 dark:bg-[#7C3AED]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-indigo-500/10 dark:bg-indigo-900/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-5 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-[#111827] dark:text-white tracking-tight uppercase">
              GET IN TOUCH
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] dark:bg-[#A78BFA] mx-auto mt-3 rounded-full" />
            
            <p className="font-editorial italic text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-xl mx-auto mt-6 leading-relaxed">
              Have an interesting problem to solve, a project to explore, or simply want to connect? I’d love to hear from you
            </p>
          </div>
        </ScrollReveal>

        {/* Direct Contact Channels Grid */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {contactChannels.map((channel, idx) => {
              const Icon = channel.icon;

              return (
                <ScrollReveal
                  key={channel.id}
                  direction="up"
                  distance="sm"
                  delay={idx * 80}
                >
                  <a
                    href={channel.actionUrl}
                    className="bg-[#FAFAF9] dark:bg-[#131724] rounded-2xl p-6 border border-slate-200/90 dark:border-slate-800 shadow-2xs hover:border-[#7C3AED] dark:hover:border-[#A78BFA] hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full group"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${channel.gradient} text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        {channel.title && (
                          <span className="text-[10px] font-poppins text-[#7C3AED] dark:text-[#DDD6FE] uppercase font-bold tracking-wider">
                            {channel.title}
                          </span>
                        )}
                      </div>

                      <span
                        className={`text-sm sm:text-base font-semibold text-slate-900 dark:text-white group-hover:text-[#7C3AED] dark:group-hover:text-[#A78BFA] transition-colors block break-words ${
                          channel.isEmail ? 'lowercase' : 'font-poppins tabular-nums'
                        }`}
                      >
                        {channel.value}
                      </span>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between">
                      <span className="text-xs font-poppins font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA] flex items-center gap-1.5">
                        <span>{channel.actionType}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </a>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Social Profiles & Complete CV Bar */}
          <ScrollReveal direction="up" distance="sm" delay={200}>
            <div className="bg-[#FAFAF9] dark:bg-[#131724] rounded-2xl p-5 sm:p-6 border border-slate-200/90 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-2xs">
              
              {/* Profile links */}
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-poppins font-semibold">
                <span className="text-[11px] font-poppins uppercase text-slate-500 dark:text-slate-400 font-bold tracking-wider mr-1">
                  Profiles:
                </span>

                <a
                  href="https://www.linkedin.com/in/janvi-gupta-88206b217"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800/80 hover:bg-[#7C3AED] dark:hover:bg-[#7C3AED] text-slate-800 dark:text-white hover:text-white border border-slate-200 dark:border-slate-700 hover:border-[#7C3AED] transition-all shadow-2xs"
                >
                  <LinkedInIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>

                <a
                  href="https://www.behance.net/janvigupta4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800/80 hover:bg-[#7C3AED] dark:hover:bg-[#7C3AED] text-slate-800 dark:text-white hover:text-white border border-slate-200 dark:border-slate-700 hover:border-[#7C3AED] transition-all shadow-2xs"
                >
                  <span className="w-3.5 h-3.5 rounded bg-blue-600 text-white text-[8px] font-black flex items-center justify-center">
                    Bē
                  </span>
                  <span>Behance</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>

                <a
                  href="https://janvi-portfolio2.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800/80 hover:bg-[#7C3AED] dark:hover:bg-[#7C3AED] text-slate-800 dark:text-white hover:text-white border border-slate-200 dark:border-slate-700 hover:border-[#7C3AED] transition-all shadow-2xs"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400" />
                  <span>Live Showcase</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </div>

              {/* Resume PDF Action */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 border-slate-200 dark:border-slate-800">
                <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  Want the full breakdown?
                </span>
                <a
                  href="https://drive.google.com/drive/folders/1_SAtcgPR2ocQhWOhpc3EnT3EwAED3JGr?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#111827] dark:bg-[#7C3AED] hover:bg-[#7C3AED] dark:hover:bg-[#6D28D9] text-white text-xs font-poppins font-bold uppercase tracking-wider transition-all duration-200 shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>VIEW COMPLETE CV</span>
                  <ExternalLink className="w-3 h-3 opacity-80" />
                </a>
              </div>

            </div>
          </ScrollReveal>
        </div>

      </div>
    </section>
  );
};

export default Contact;
