import React, { useState } from 'react';
import { Mail, Phone, ExternalLink, Copy, Check, FileText, ArrowUpRight, Sparkles } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.97 0 1.76-.79 1.76-1.76a1.76 1.76 0 0 0-3.52 0c0 .97.79 1.76 1.76 1.76m1.4 9.74v-8.37H5.06v8.37z" />
  </svg>
);

export const Contact: React.FC = () => {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 2500);
  };

  const contactChannels = [
    {
      id: 'email',
      title: 'EMAIL',
      value: 'janviguptawork2@gmail.com',
      actionUrl: 'mailto:janviguptawork2@gmail.com',
      actionType: 'Send Email',
      icon: Mail,
      gradient: 'from-[#7C3AED] to-[#4F46E5]',
    },
    {
      id: 'phone1',
      title: '', // Removed "direct phone" text as requested
      value: '+91 9330765991',
      actionUrl: 'tel:+919330765991',
      actionType: 'Call Now',
      icon: Phone,
      gradient: 'from-violet-600 to-purple-600',
    },
    {
      id: 'phone2',
      title: '', // Removed "alternative contact" text as requested
      value: '+91 9123792824',
      actionUrl: 'tel:+919123792824',
      actionType: 'Call Now',
      icon: Phone,
      gradient: 'from-purple-600 to-indigo-600',
    },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 bg-[#090D16] text-white border-t border-slate-800 relative overflow-hidden">
      
      {/* Background Animated Elements */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-[#7C3AED]/20 rounded-full blur-3xl pointer-events-none animate-pulse-subtle" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-indigo-900/20 rounded-full blur-3xl pointer-events-none animate-float-1" />
      
      {/* Subtle Dot Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: `radial-gradient(#FFFFFF 1.5px, transparent 1.5px)`,
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-4xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-poppins font-black text-white tracking-tight uppercase">
              GET IN TOUCH
            </h2>
            <div className="w-16 h-1 bg-[#7C3AED] mx-auto mt-3 rounded-full" />
            
            {/* Requested Exact Editorial Intro Quote */}
            <p className="font-editorial italic text-lg sm:text-xl text-slate-300 max-w-xl mx-auto mt-6 leading-relaxed">
              “Have an interesting problem to solve, a project to explore, or simply want to connect? I’d love to hear from you.”
            </p>
          </div>
        </ScrollReveal>

        {/* Direct Contact Channels Grid with Refined Dark Card Banners */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {contactChannels.map((channel, idx) => {
              const Icon = channel.icon;
              const isCopied = copiedItem === channel.id;

              return (
                <ScrollReveal
                  key={channel.id}
                  direction="up"
                  distance="sm"
                  delay={idx * 80}
                >
                  <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl p-6 border border-slate-800 shadow-xl hover:border-[#7C3AED] hover:shadow-[0_0_25px_rgba(124,58,237,0.25)] transition-all duration-300 flex flex-col justify-between h-full group">
                    <div>
                      {/* Top Row with Gradient Icon */}
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${channel.gradient} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        {channel.title && (
                          <span className="text-[10px] font-mono text-[#DDD6FE] uppercase font-bold tracking-wider">
                            {channel.title}
                          </span>
                        )}
                      </div>

                      {/* Contact Value */}
                      <a
                        href={channel.actionUrl}
                        className="text-base font-bold text-white hover:text-[#A78BFA] transition-colors block break-words font-poppins"
                      >
                        {channel.value}
                      </a>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between">
                      <a
                        href={channel.actionUrl}
                        className="text-xs font-poppins font-bold uppercase tracking-wider text-[#A78BFA] hover:text-white flex items-center gap-1 transition-colors"
                      >
                        <span>{channel.actionType}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>

                      <button
                        onClick={() => handleCopy(channel.value, channel.id)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-[#7C3AED] text-slate-300 hover:text-white transition-all cursor-pointer text-xs flex items-center gap-1 shadow-2xs"
                        title="Copy to clipboard"
                      >
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-[10px] text-emerald-400 font-mono font-bold">COPIED</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span className="text-[10px] text-slate-400 font-mono">COPY</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Social Profiles & Resume Row on Dark Theme */}
          <ScrollReveal direction="up" distance="sm" delay={250}>
            <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl p-6 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
              
              {/* Profile links */}
              <div className="flex flex-wrap items-center gap-3 text-xs font-poppins font-semibold">
                <span className="text-[10px] font-mono uppercase text-slate-400 font-bold mr-1">
                  PROFILES:
                </span>

                <a
                  href="https://www.linkedin.com/in/janvi-gupta-88206b217"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800/80 hover:bg-[#7C3AED] text-white border border-slate-700 hover:border-[#7C3AED] transition-all shadow-2xs hover:scale-105"
                >
                  <LinkedInIcon className="w-3.5 h-3.5 text-blue-400" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <a
                  href="https://www.behance.net/janvi_gupta4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800/80 hover:bg-[#7C3AED] text-white border border-slate-700 hover:border-[#7C3AED] transition-all shadow-2xs hover:scale-105"
                >
                  <span className="w-3.5 h-3.5 rounded bg-blue-600 text-white text-[8px] font-black flex items-center justify-center">
                    Bē
                  </span>
                  <span>Behance</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>

                <a
                  href="https://janvi-portfolio2.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800/80 hover:bg-[#7C3AED] text-white border border-slate-700 hover:border-[#7C3AED] transition-all shadow-2xs hover:scale-105"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Live Showcase</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>

              {/* View Resume PDF Action */}
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="/assets/Janvi_Gupta_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-poppins font-bold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>RESUME (PDF)</span>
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
