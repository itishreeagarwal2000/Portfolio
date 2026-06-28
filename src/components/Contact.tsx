import { useState } from 'react';
import { personalInfo } from '../data';
import { Mail, Phone, Copy, Check, MapPin, ExternalLink, Linkedin, Globe } from 'lucide-react';

export default function Contact() {
  const [copiedType, setCopiedType] = useState<'email' | 'phone' | null>(null);

  const handleCopy = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <footer className="bg-dark-bg text-white border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Touch-point Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          
          {/* Left Block (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gold text-dark-bg flex items-center justify-center font-bold tracking-tight shadow-md">
                IA
              </div>
              <span className="font-mono text-xs font-semibold text-slate-400 uppercase tracking-widest">
                Business Analytics Portfolio
              </span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-white">
              Let's Connect & Collaborate
            </h2>
            
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-lg">
              I am actively seeking corporate collaborations, analytics roles, and opportunities to apply machine learning models or statistical inferences to challenging data challenges.
            </p>

            {/* Geographical Base */}
            <div className="flex items-center gap-2 text-xs font-semibold text-gold bg-white/5 p-3 rounded-xl border border-white/10 w-fit">
              <MapPin className="w-4 h-4 text-gold" />
              <span>Based in Mumbai, Maharashtra, India</span>
            </div>
          </div>

          {/* Right Block (6 cols) - Interactive Touchpoints */}
          <div className="lg:col-span-6 flex flex-col gap-4 justify-center">
            
            {/* Email Touchpoint */}
            <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-gold/30 transition-all">
              <div className="flex items-center gap-3.5">
                <div className="p-3 bg-gold/10 rounded-xl text-gold border border-gold/20">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Email Address</span>
                  <a href={`mailto:${personalInfo.email}`} className="text-slate-200 font-semibold text-sm hover:text-gold transition-colors block mt-0.5">
                    {personalInfo.email}
                  </a>
                </div>
              </div>
              
              <button
                onClick={() => handleCopy(personalInfo.email, 'email')}
                className="p-2 border border-white/10 hover:border-gold/30 bg-[#121212] rounded-lg text-slate-400 hover:text-gold transition-all"
                title="Copy Email"
              >
                {copiedType === 'email' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            {/* Phone Touchpoint */}
            <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-5 flex items-center justify-between gap-4 hover:border-gold/30 transition-all">
              <div className="flex items-center gap-3.5">
                <div className="p-3 bg-gold/10 rounded-xl text-gold border border-gold/20">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider block">Phone Contact</span>
                  <a href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`} className="text-slate-200 font-semibold text-sm hover:text-gold transition-colors block mt-0.5">
                    {personalInfo.phone}
                  </a>
                </div>
              </div>
              
              <button
                onClick={() => handleCopy(personalInfo.phone, 'phone')}
                className="p-2 border border-white/10 hover:border-gold/30 bg-[#121212] rounded-lg text-slate-400 hover:text-gold transition-all"
                title="Copy Phone"
              >
                {copiedType === 'phone' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

          </div>

        </div>

        {/* Footer Sub-bar */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} Itishree Agarwal. All rights reserved. 
            Designed as an interactive analytics-focused portfolio showcase.
          </p>
          
          <div className="flex items-center gap-6 text-xs text-slate-500 font-semibold">
            <a href="#about" className="hover:text-gold transition-colors">About</a>
            <a href="#analytics-hub" className="hover:text-gold transition-colors">Playground</a>
            <a href="#skills" className="hover:text-gold transition-colors">Skills</a>
            <a href="#experience" className="hover:text-gold transition-colors">Experience</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
