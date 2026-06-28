import { useState } from 'react';
import { skills } from '../data';
import { Skill } from '../types';
import { Database, Code, Cpu, LineChart, Wrench, Search, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  const categories = ['All', 'Databases', 'Programming', 'Data Engineering', 'Data Visualization', 'Data Tools'];

  const filteredSkills = skills.filter(s => {
    if (activeCategory === 'All') return true;
    return s.category === activeCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Databases':
        return <Database className="w-5 h-5 text-gold" />;
      case 'Programming':
        return <Code className="w-5 h-5 text-gold" />;
      case 'Data Engineering':
        return <Cpu className="w-5 h-5 text-gold" />;
      case 'Data Visualization':
        return <LineChart className="w-5 h-5 text-gold" />;
      case 'Data Tools':
        return <Wrench className="w-5 h-5 text-gold" />;
      default:
        return <Cpu className="w-5 h-5 text-gold" />;
    }
  };

  return (
    <section id="skills" className="py-20 bg-dark-bg border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <span className="text-xs font-bold text-gold font-mono tracking-widest uppercase block mb-2">
            Technical Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-white">
            Competencies & Specializations
          </h2>
          <p className="mt-3 text-base text-slate-400">
            A comprehensive overview of my domain expertise in database administration, statistical modelling, data pipeline engineering, and interactive corporate visual analytics.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-white/10 pb-6">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedSkill(null); // Clear selected details on category switch
              }}
              className={`px-4.5 py-2 rounded-xl text-sm font-medium transition-all duration-150 border ${
                activeCategory === cat
                  ? 'bg-gold border-gold text-dark-bg font-bold shadow-sm'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Main Display Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Grid: List of filtered Skills (7 Cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((sk) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  key={sk.name}
                  onClick={() => setSelectedSkill(sk)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col gap-3 group relative overflow-hidden ${
                    selectedSkill?.name === sk.name
                      ? 'border-gold bg-gold/10 shadow-md shadow-gold/5'
                      : 'border-white/10 bg-[#0b0b0b] hover:bg-[#121212] hover:border-gold/30 shadow-sm'
                  }`}
                >
                  {/* Icon & Name */}
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/5 rounded-xl shadow-sm border border-white/10 group-hover:border-gold/30 group-hover:scale-105 transition-transform">
                      {getCategoryIcon(sk.category)}
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-white text-sm leading-tight group-hover:text-gold transition-colors">
                        {sk.name}
                      </span>
                      <span className="text-[10px] font-mono text-slate-500 mt-0.5">
                        {sk.category}
                      </span>
                    </div>
                  </div>

                  {/* Meter Bar */}
                  <div className="space-y-1 mt-1">
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                      <span>Proficiency</span>
                      <span className="font-semibold text-gold">{sk.level}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${sk.level}%` }}
                        transition={{ duration: 0.4 }}
                        className="h-full bg-gold rounded-full"
                      />
                    </div>
                  </div>

                  {/* Selection indicator hint */}
                  <div className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition-opacity text-slate-500">
                    <Search className="w-3.5 h-3.5" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Right Grid: Skill Deep Dive Card (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            {selectedSkill ? (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#0b0b0b] text-white rounded-3xl p-6 shadow-xl border border-white/10 flex flex-col gap-6"
              >
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-white/5 rounded-xl border border-white/10">
                      {getCategoryIcon(selectedSkill.category)}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-white leading-tight">
                        {selectedSkill.name}
                      </h3>
                      <span className="text-[11px] font-mono text-gold tracking-wider uppercase block mt-1">
                        {selectedSkill.category}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-xl font-bold text-gold">
                    {selectedSkill.level}%
                  </span>
                </div>

                {/* Sub-competencies List */}
                <div className="space-y-4">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">
                    Core Sub-Competencies Covered:
                  </span>
                  <div className="flex flex-col gap-2.5">
                    {selectedSkill.details.map((item, index) => (
                      <div key={index} className="flex items-start gap-2.5 text-sm text-slate-300 leading-normal">
                        <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Integration note */}
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-[11px] text-slate-400 leading-relaxed">
                  <strong className="text-gold font-semibold">Analytical Context:</strong> Leveraged {selectedSkill.name} during professional deliverables at IBM and Amasol to accelerate insight queries, automate reporting workflows, and construct analytical dashboards.
                </div>
              </motion.div>
            ) : (
              <div className="bg-white/5 border border-dashed border-white/10 rounded-3xl p-8 text-center flex flex-col items-center justify-center min-h-[300px]">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gold mb-4 border border-white/10">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-white text-sm">Deep-Dive Technical View</h3>
                <p className="text-xs text-slate-400 mt-1.5 max-w-xs mx-auto leading-relaxed">
                  Select any competency card on the left to inspect specific sub-skills, mathematical modeling techniques, and corporate applicability notes.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
