import { certifications, personalInfo } from '../data';
import { Award, ShieldCheck, Trophy, Palette, Disc, CheckCircle } from 'lucide-react';

export default function Achievements() {
  return (
    <section id="credentials" className="py-20 bg-dark-bg border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-bold text-gold font-mono tracking-widest uppercase block mb-2">
            Credentials & Interests
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-white">
            Certifications, Awards & Life Hobbies
          </h2>
          <p className="mt-3 text-base text-slate-400">
            A listing of validated certifications and awards that reinforce my analytical foundation, alongside creative outlets that preserve personal balance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Certifications (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-gold" />
              Professional Certifications
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-[#0b0b0b] rounded-2xl border border-white/10 p-6 shadow-md hover:border-gold/30 transition-all flex flex-col justify-between min-h-[220px]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 bg-gold/10 text-gold rounded-lg border border-gold/20 font-bold text-[10px] uppercase font-mono">
                        {cert.provider}
                      </span>
                    </div>
                    <h4 className="text-base font-serif font-bold text-white leading-tight">
                      {cert.title}
                    </h4>
                    <div className="space-y-2">
                      {cert.highlights.map((bullet, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2 text-xs text-slate-400 leading-relaxed">
                          <CheckCircle className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                          <span>{bullet}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="text-[10px] font-mono text-slate-500 mt-4 border-t border-white/5 pt-3">
                    Verified ID Status: Valid
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side: Achievements & Hobbies (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider flex items-center gap-2">
              <Award className="w-5 h-5 text-gold" />
              Special Distinction & Outlets
            </h3>

            {/* IIM Rohtak Box */}
            <div className="bg-gradient-to-br from-gold/15 to-[#0b0b0b] text-white rounded-2xl p-6 shadow-lg border border-gold/20 flex flex-col justify-between min-h-[160px] relative overflow-hidden">
              <div className="absolute top-2 right-2 opacity-10">
                <Trophy className="w-24 h-24 text-gold" />
              </div>

              <div className="space-y-3 relative z-10">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold/10 border border-gold/30 text-[10px] font-bold text-gold uppercase font-mono">
                  Competition Victory
                </div>
                <h4 className="text-base font-serif font-bold leading-snug text-white">
                  Secured 1st Place Out of 567 Students
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Secured top honor at "Branding Secret" conducted by the prestigious Indian Institute of Management (IIM), Rohtak.
                </p>
              </div>

              <div className="text-[10px] font-mono text-gold/60 mt-4 border-t border-white/5 pt-2 relative z-10">
                Host: IIM Rohtak • Academic Competition
              </div>
            </div>

            {/* Hobbies Box */}
            <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-6 shadow-md flex flex-col gap-4">
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest block">
                Creative Balanced Hobbies
              </h4>
              
              <div className="grid grid-cols-2 gap-4">
                
                {/* Mandala Art */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                  <Palette className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-sm font-bold text-white block">Mandala Art</span>
                    <span className="text-xs text-slate-400 block">Focus & detail symmetry patterns</span>
                  </div>
                </div>

                {/* Dancing */}
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3">
                  <Disc className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <span className="text-sm font-bold text-white block">Dancing</span>
                    <span className="text-xs text-slate-400 block">Somatic rhythm & active movement</span>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
