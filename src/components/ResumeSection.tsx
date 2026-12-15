import React, { useState } from 'react';
import { FileText, Download, ExternalLink, Mail, Phone, Eye, Check, Copy, GraduationCap, Briefcase, Award } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.97 0 1.76-.79 1.76-1.76a1.76 1.76 0 0 0-3.52 0c0 .97.79 1.76 1.76 1.76m1.4 9.74v-8.37H5.06v8.37z" />
  </svg>
);

export const ResumeSection: React.FC = () => {
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [showPdfEmbed, setShowPdfEmbed] = useState(false);

  const resumeUrl = 'https://drive.google.com/drive/folders/1_SAtcgPR2ocQhWOhpc3EnT3EwAED3JGr?usp=sharing';

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2500);
  };

  return (
    <section id="resume" className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white border-t border-slate-200 relative">
      {/* Anchor alias for backwards compatibility if user navigates to contact */}
      <div id="contact" className="absolute -top-10" />

      <div className="max-w-5xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header: Poppins Bold in ALL CAPS */}
        <ScrollReveal direction="up" distance="sm">
          <div className="text-center mb-16">
            <span className="inline-block px-3.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-poppins font-bold uppercase tracking-wider mb-3">
              Curriculum Vitae & Credentials
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-poppins font-black text-[#0F172A] tracking-tight">
              RESUME
            </h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 mx-auto mt-4 rounded-full" />
            <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto mt-4">
              Explore my verified design background, academic qualifications, UI/UX toolkit, and professional experience.
            </p>
          </div>
        </ScrollReveal>

        {/* Primary Interactive Resume Hub Card */}
        <ScrollReveal direction="up" distance="sm" delay={100}>
          <div className="rounded-3xl bg-white border-2 border-slate-200 shadow-xl overflow-hidden mb-12">
            
            {/* Top Bar with Primary PDF Action Buttons */}
            <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-600/30 border border-blue-400/40 flex items-center justify-center text-blue-400 shrink-0 shadow-inner">
                  <FileText className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-poppins font-black tracking-tight text-white">
                    JANVI GUPTA — RESUME
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 font-medium mt-0.5">
                    Human-Centered Design | UI/UX | Digital Experiences (PDF)
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-poppins font-bold uppercase tracking-wider transition-all shadow-md hover:shadow-lg cursor-pointer hover:scale-105 active:scale-95"
                >
                  <Eye className="w-4 h-4" />
                  <span>OPEN RESUME (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <a
                  href={resumeUrl}
                  download="Janvi_Gupta_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white text-xs font-poppins font-bold uppercase tracking-wider border border-slate-600 transition-all shadow-xs hover:shadow-md cursor-pointer hover:scale-105 active:scale-95"
                >
                  <Download className="w-4 h-4 text-blue-400" />
                  <span>DOWNLOAD PDF</span>
                </a>

                <button
                  onClick={() => setShowPdfEmbed(!showPdfEmbed)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-poppins font-semibold uppercase tracking-wider border border-slate-700 transition-colors cursor-pointer"
                >
                  <span>{showPdfEmbed ? 'Hide Inline Preview' : 'Preview Inside Page'}</span>
                </button>
              </div>
            </div>

            {/* Optional Interactive Inline PDF Embed */}
            {showPdfEmbed && (
              <div className="p-4 bg-slate-900 border-b border-slate-700 animate-fadeIn">
                <div className="w-full h-[600px] rounded-2xl overflow-hidden border border-slate-700 bg-white">
                  <iframe
                    src={`${resumeUrl}#toolbar=1&navpanes=0`}
                    title="Janvi Gupta Resume PDF"
                    className="w-full h-full"
                  />
                </div>
              </div>
            )}

            {/* Resume Highlights Grid */}
            <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Column 1: Education */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-poppins font-bold uppercase tracking-wider text-blue-600 border-b border-slate-100 pb-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>EDUCATION</span>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-blue-600 uppercase">2025 – Present</span>
                    <h4 className="font-poppins font-bold text-slate-900 text-sm mt-0.5">
                      Master's in Visual Experimental Design
                    </h4>
                    <p className="text-slate-600 mt-1">Karnavati University, UID - Ahmedabad</p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">2021 – 2024</span>
                    <h4 className="font-poppins font-bold text-slate-900 text-sm mt-0.5">
                      Bachelor's in Animation, Multimedia & Graphics
                    </h4>
                    <p className="text-slate-600 mt-1">iLEAD institute - Kolkata</p>
                    <span className="inline-block mt-2 px-2 py-0.5 bg-blue-50 text-blue-700 font-bold rounded-md text-[10px]">
                      CGPA: 7.93
                    </span>
                  </div>
                </div>
              </div>

              {/* Column 2: Experience & Leadership */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-poppins font-bold uppercase tracking-wider text-purple-600 border-b border-slate-100 pb-2">
                  <Briefcase className="w-4 h-4" />
                  <span>WORK & LEADERSHIP</span>
                </div>

                <div className="space-y-4 text-xs">
                  <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100">
                    <span className="text-[10px] font-bold text-purple-600 uppercase">May 2026 – Aug 2026</span>
                    <h4 className="font-poppins font-bold text-slate-900 text-sm mt-0.5">
                      Graphic Design Intern
                    </h4>
                    <p className="text-slate-700 font-medium">Feliks Marketing — Mumbai, India</p>
                    <p className="text-slate-500 text-[11px] mt-1 leading-relaxed">
                      Social media presence, brand marketing strategies, creative campaign assets.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                    <span className="text-[10px] font-bold text-slate-500 uppercase">Nov 2023 – May 2025</span>
                    <h4 className="font-poppins font-bold text-slate-900 text-sm mt-0.5">
                      Graphic Design Intern
                    </h4>
                    <p className="text-slate-700 font-medium">Marched Solutions LLP — Remote</p>
                    <p className="text-slate-500 text-[11px] mt-1 leading-relaxed">
                      Digital brand collateral, promotional creatives, campaign identity.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100 flex items-start gap-2.5">
                    <Award className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <div>
                      <h5 className="font-poppins font-bold text-[11px] text-slate-900 uppercase">
                        NSS Unit at iLEAD — Vice-President
                      </h5>
                      <p className="text-[10px] text-slate-600">
                        Led social initiatives and organized community engagement programs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 3: Contact & Direct Links */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-poppins font-bold uppercase tracking-wider text-emerald-600 border-b border-slate-100 pb-2">
                  <Mail className="w-4 h-4" />
                  <span>DIRECT CONTACT CHANNELS</span>
                </div>

                <div className="space-y-2.5 text-xs">
                  {/* Email */}
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                    <a
                      href="mailto:janviguptawork2@gmail.com"
                      className="text-slate-900 hover:text-blue-600 font-semibold truncate flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                      <span className="truncate">janviguptawork2@gmail.com</span>
                    </a>
                    <button
                      onClick={() => handleCopy('janviguptawork2@gmail.com', 'email')}
                      className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer"
                      title="Copy email"
                    >
                      {copiedText === 'email' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Phone */}
                  <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2">
                    <a
                      href="tel:+919330765991"
                      className="text-slate-900 hover:text-blue-600 font-semibold truncate flex items-center gap-2"
                    >
                      <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>+91 9330765991</span>
                    </a>
                    <button
                      onClick={() => handleCopy('+919330765991', 'phone')}
                      className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer"
                      title="Copy phone number"
                    >
                      {copiedText === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/janvi-gupta-88206b217"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-slate-900 hover:text-blue-600 hover:border-blue-300 transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <LinkedInIcon className="w-4 h-4 text-blue-600" />
                      <span className="font-semibold">LinkedIn Profile</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </a>

                  {/* Behance */}
                  <a
                    href="https://www.behance.net/janvigupta4"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between text-slate-900 hover:text-blue-600 hover:border-blue-300 transition-all group"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded bg-blue-600 text-white text-[9px] font-black flex items-center justify-center">
                        Bē
                      </span>
                      <span className="font-semibold">Behance Portfolio</span>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </a>
                </div>
              </div>

            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};

export default ResumeSection;
