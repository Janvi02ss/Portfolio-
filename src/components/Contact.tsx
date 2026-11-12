import React, { useState } from 'react';
import { Mail, Phone, ExternalLink, Copy, Check, FileText, Download, Sparkles, Send } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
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
      title: 'PRIMARY WORK EMAIL',
      value: 'janviguptawork2@gmail.com',
      actionUrl: 'mailto:janviguptawork2@gmail.com',
      icon: Mail,
      accent: 'from-purple-500 to-indigo-600',
      badgeColor: 'bg-purple-100 text-purple-700',
    },
    {
      id: 'phone1',
      title: 'DIRECT PHONE',
      value: '+91 9330765991',
      actionUrl: 'tel:+919330765991',
      icon: Phone,
      accent: 'from-violet-500 to-purple-600',
      badgeColor: 'bg-violet-100 text-violet-700',
    },
    {
      id: 'phone2',
      title: 'ALTERNATIVE CONTACT',
      value: '+91 9123792824',
      actionUrl: 'tel:+919123792824',
      icon: Phone,
      accent: 'from-indigo-500 to-blue-600',
      badgeColor: 'bg-indigo-100 text-indigo-700',
    },
  ];

  return (
    <section id="contact" className="py-20 md:py-28 bg-gradient-to-b from-slate-50 via-purple-50/20 to-white border-t border-slate-200 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-purple-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header: Poppins Bold in ALL CAPS */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-poppins font-black text-[#0F172A] tracking-tight">
              CONTACT
            </h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-violet-600 mx-auto mt-4 rounded-full" />
            <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto mt-4">
              Open to UI/UX opportunities, visual design collaborations, and creative conversations.
            </p>
          </div>
        </ScrollReveal>

        {/* Direct Contact Channels Card */}
        <div className="max-w-4xl mx-auto space-y-6">
          
          {/* Main Direct Channels Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {contactChannels.map((channel, idx) => {
              const Icon = channel.icon;
              return (
                <ScrollReveal
                  key={channel.id}
                  direction="up"
                  distance="sm"
                  delay={idx * 100}
                >
                  <div className="bg-white rounded-3xl p-6 border-2 border-slate-200/90 shadow-sm hover:shadow-xl hover:border-purple-300 transition-all duration-300 group flex flex-col justify-between h-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${channel.accent} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className={`text-[10px] font-poppins font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${channel.badgeColor}`}>
                          Direct
                        </span>
                      </div>

                      <span className="text-[11px] font-poppins font-bold uppercase tracking-wider text-slate-400 block mb-1">
                        {channel.title}
                      </span>

                      <a
                        href={channel.actionUrl}
                        className="text-sm font-semibold text-slate-900 hover:text-purple-600 transition-colors block break-words"
                      >
                        {channel.value}
                      </a>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <a
                        href={channel.actionUrl}
                        className="text-xs font-poppins font-bold uppercase tracking-wider text-purple-600 hover:text-purple-700 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                      >
                        <span>Connect</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>

                      <button
                        onClick={() => handleCopy(channel.value, channel.id)}
                        className="p-2 rounded-xl bg-slate-50 hover:bg-purple-100 text-slate-500 hover:text-purple-700 transition-colors cursor-pointer"
                        title="Copy to clipboard"
                      >
                        {copiedItem === channel.id ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* Social Platforms & Resume Quick Access */}
          <ScrollReveal direction="up" distance="sm" delay={250}>
            <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/90 shadow-sm hover:shadow-lg transition-shadow">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                
                {/* Social Badges */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-poppins font-bold uppercase tracking-wider text-slate-500 mr-1">
                    PROFILES:
                  </span>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/janvi-gupta-88206b217"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-50 hover:bg-purple-50 text-slate-800 hover:text-purple-700 border border-slate-200 hover:border-purple-300 text-xs font-poppins font-bold transition-all shadow-2xs hover:scale-105"
                  >
                    <LinkedInIcon className="w-4 h-4 text-purple-600" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>

                  {/* Behance */}
                  <a
                    href="https://www.behance.net/janvi_gupta4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-50 hover:bg-purple-50 text-slate-800 hover:text-purple-700 border border-slate-200 hover:border-purple-300 text-xs font-poppins font-bold transition-all shadow-2xs hover:scale-105"
                  >
                    <span className="w-4 h-4 rounded bg-purple-600 text-white text-[9px] font-black flex items-center justify-center">
                      Bē
                    </span>
                    <span>Behance</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>

                  {/* Portfolio */}
                  <a
                    href="https://janvi-portfolio2.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-slate-50 hover:bg-purple-50 text-slate-800 hover:text-purple-700 border border-slate-200 hover:border-purple-300 text-xs font-poppins font-bold transition-all shadow-2xs hover:scale-105"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                    <span>Live Showcase</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </div>

                {/* Attached Resume Quick Button */}
                <div className="flex items-center gap-2.5 shrink-0">
                  <a
                    href="/assets/Janvi_Gupta_Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-poppins font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>VIEW RESUME (PDF)</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </a>

                  <a
                    href="/assets/Janvi_Gupta_Resume.pdf"
                    download="Janvi_Gupta_Resume.pdf"
                    className="p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-purple-600 transition-colors shadow-2xs cursor-pointer"
                    title="Download Resume PDF"
                  >
                    <Download className="w-4 h-4" />
                  </a>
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
