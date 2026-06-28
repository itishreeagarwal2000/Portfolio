import { useState } from 'react';
import { projects } from '../data';
import { Project } from '../types';
import { Layers, ArrowRight, Code, Database, Sparkles, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Projects() {
  const [filter, setFilter] = useState<'All' | 'Corporate' | 'Academic'>('All');

  const filteredProjects = projects.filter(p => {
    if (filter === 'All') return true;
    return p.category === filter;
  });

  const handleInteract = (title: string) => {
    // Scroll to the hub
    const element = document.getElementById('analytics-hub');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }

    // Trigger custom event to notify DashboardHub to switch tabs
    let tabToSelect = 'kpi';
    if (title.includes('Fraud')) {
      tabToSelect = 'fraud';
    } else if (title.includes('Customer') || title.includes('Shipping')) {
      tabToSelect = 'insights';
    }

    // Dispatch custom event
    const event = new CustomEvent('switch-analytics-tab', { detail: tabToSelect });
    window.dispatchEvent(event);
  };

  return (
    <section id="projects" className="py-20 bg-dark-bg border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <span className="text-xs font-bold text-gold font-mono tracking-widest uppercase block mb-2">
              Analytical Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-white">
              Featured Case Studies & Models
            </h2>
            <p className="mt-3 text-base text-slate-400">
              Explore concrete examples of machine learning algorithms, database schemas, and statistical regression models I have constructed.
            </p>
          </div>

          {/* Filtering buttons */}
          <div className="flex bg-[#0b0b0b] p-1 rounded-xl border border-white/10 self-start md:self-auto shrink-0">
            {(['All', 'Corporate', 'Academic'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  filter === cat
                    ? 'bg-gold text-dark-bg shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat === 'All' ? 'All Projects' : cat === 'Corporate' ? 'Corporate & Internships' : 'Academic Projects'}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
                key={proj.title}
                className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-6 shadow-md hover:border-gold/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category and Metric Tags */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-gold/10 border border-gold/20 text-[10px] font-bold text-gold uppercase tracking-wider">
                      {proj.category}
                    </span>
                    {proj.metrics && proj.metrics.length > 0 && (
                      <span className="text-xs font-black text-gold font-mono bg-gold/10 px-2 py-0.5 rounded border border-gold/20">
                        {proj.metrics[0].value} {proj.metrics[0].label.replace('Accuracy', 'Acc').replace('Reduction', 'Red')}
                      </span>
                    )}
                  </div>

                  {/* Titles */}
                  <div className="space-y-1 mb-4">
                    <h3 className="text-lg font-serif font-bold text-white group-hover:text-gold transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs font-mono text-slate-500">
                      {proj.subtitle}
                    </p>
                  </div>

                  {/* Bullet description list */}
                  <ul className="space-y-2.5 mb-6 text-slate-400 text-xs sm:text-sm">
                    {proj.description.map((desc, dIdx) => {
                      const highlightedText = desc
                        .replace(/(87%|16%|10\+|228|30)/g, '<strong>$1</strong>')
                        .replace(/(SQL|Tableau|Python|Scikit-learn|MongoDB|OLS|GDP|CO2|CRE|R² ≈ 0\.75)/g, '<strong>$1</strong>');

                      return (
                        <li key={dIdx} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-gold font-bold shrink-0">•</span>
                          <span 
                            className="[&>strong]:text-gold [&>strong]:font-semibold"
                            dangerouslySetInnerHTML={{ __html: highlightedText }}
                          />
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  {/* Technology Tags Grid */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5 mb-5">
                    {proj.technologies.map(tech => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono text-slate-300 bg-white/5 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Call to action */}
                  {['Customer Insights Analysis', 'Amazon Shipping Analytics', 'Credit Card Fraud Detection'].includes(proj.title) ? (
                    <button
                      onClick={() => handleInteract(proj.title)}
                      className="w-full flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-dark-bg font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-md group"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-dark-bg" />
                      <span>Launch Live Simulation</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  ) : (
                    <div className="w-full py-2.5 text-center bg-white/5 border border-white/10 rounded-xl text-[11px] font-semibold text-slate-500 font-mono">
                      Static Academic Core Case
                    </div>
                  )}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
