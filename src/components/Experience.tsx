import { experiences } from '../data';
import { Briefcase, Calendar, CheckSquare, Sparkles, Building, ArrowRight } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-dark-bg border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-bold text-gold font-mono tracking-widest uppercase block mb-2">
            Professional History
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-white">
            Work Experience & Internships
          </h2>
          <p className="mt-3 text-base text-slate-400">
            A chronological timeline of my operational roles and analytical internships in globally recognized companies and startups.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-white/10 pl-6 sm:pl-8 ml-4 sm:ml-6 space-y-12 max-w-4xl">
          
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative">
              
              {/* Timeline marker icon */}
              <span className="absolute -left-[39px] sm:-left-[47px] top-1.5 flex items-center justify-center w-8 h-8 rounded-full bg-[#0b0b0b] border-4 border-dark-bg text-gold shadow-md">
                <Briefcase className="w-3.5 h-3.5" />
              </span>

              {/* Experience Card */}
              <div className="bg-[#0b0b0b] rounded-2xl border border-white/10 p-6 sm:p-8 shadow-md hover:border-gold/30 transition-all">
                
                {/* Meta details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/5">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-gold/10 border border-gold/20 text-[10px] font-bold text-gold uppercase tracking-wide">
                      {exp.type}
                    </span>
                    <h3 className="text-xl font-bold text-white font-serif">{exp.role}</h3>
                    <div className="flex items-center gap-1.5 text-sm text-slate-400 font-medium">
                      <Building className="w-4 h-4 text-gold" />
                      <span>{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 bg-white/5 border border-white/10 px-3.5 py-1.5 rounded-xl self-start sm:self-center">
                    <Calendar className="w-3.5 h-3.5 text-gold" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* KPI Metrics Chips */}
                {exp.metrics && exp.metrics.length > 0 && (
                  <div className="flex flex-wrap gap-3 py-4">
                    {exp.metrics.map((metric, mIdx) => (
                      <div
                        key={mIdx}
                        className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2"
                      >
                        <span className="text-xs text-slate-400 font-medium">{metric.label}:</span>
                        <span className="text-sm font-extrabold text-gold font-mono">{metric.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Bullet Highlights */}
                <div className="space-y-3.5 mt-2">
                  {exp.highlights.map((highlight, hIdx) => {
                    // Highlight numbers, percentages, and tech tags to stand out beautifully
                    const formattedText = highlight
                      .replace(/(100%|30%|1500\+|98%|4.9\/5|12\+|16%|87%)/g, '<strong>$1</strong>')
                      .replace(/(Python|Streamlit|Tableau|Power BI|SAP|Readsoft|SQL|MongoDB|Redis|ELK|Datadog|AWS|Jira)/g, '<strong>$1</strong>');

                    return (
                      <div key={hIdx} className="flex items-start gap-3 text-slate-400 text-sm sm:text-base leading-relaxed">
                        <span className="text-gold mt-1.5 shrink-0 flex h-2 w-2 relative">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold/70 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-gold"></span>
                        </span>
                        <p 
                          className="[&>strong]:text-gold [&>strong]:font-semibold" 
                          dangerouslySetInnerHTML={{ __html: formattedText }}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Link to Playgrounds */}
                <div className="mt-6 pt-5 border-t border-white/5 flex justify-end">
                  <a
                    href="#analytics-hub"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:text-gold-hover transition-colors group"
                  >
                    <span>Interact with associated simulation</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
