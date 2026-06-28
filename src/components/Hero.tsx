import { personalInfo } from '../data';
import { Mail, Phone, Calendar, MapPin, ArrowDown, GraduationCap, BarChart2, ShieldCheck, Database } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section id="about" className="relative pt-32 pb-20 bg-dark-bg overflow-hidden">
      
      {/* Decorative Gradients for luxury feel */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-96 h-96 rounded-full bg-gold/5 blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 translate-y-12 -translate-x-12 w-96 h-96 rounded-full bg-gold/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* NMIMS tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold shadow-sm w-fit animate-fade-in">
              <GraduationCap className="w-4 h-4 text-gold" />
              <span>NMIMS Mumbai • MBA Business Analytics (2025-27)</span>
            </div>

            {/* Main Greeting */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light tracking-tight text-white leading-[1.1]">
                Hi, I'm <span className="font-serif italic text-gold font-normal">{personalInfo.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-light text-slate-300 font-serif italic">
                {personalInfo.title}
              </p>
            </div>

            {/* Brief introductory text */}
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
              I specialize in bridging the gap between raw data, machine learning pipelines, and executive-level business decisions. 
              My background spans robust process delivery at <strong className="text-gold font-semibold">IBM</strong>, purchasing workflow management at <strong className="text-gold font-semibold">Rio Tinto</strong>, 
              and designing enterprise-scale real-time tracking dashboards.
            </p>

            {/* Quick stats grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-white/10">
              <div className="space-y-1">
                <span className="text-2xl sm:text-3xl font-serif text-white font-medium">1500+</span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Monthly Invoices</span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl sm:text-3xl font-serif text-gold font-medium">30%</span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Report Prep Saved</span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl sm:text-3xl font-serif text-gold font-medium">100%</span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Sprint Auto-Report</span>
              </div>
              <div className="space-y-1">
                <span className="text-2xl sm:text-3xl font-serif text-gold font-medium">87%</span>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block">Fraud Model Accuracy</span>
              </div>
            </div>

            {/* Hero Quick Contacts & CTA */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#analytics-hub"
                className="px-6 py-3.5 bg-gold hover:bg-gold-hover text-dark-bg font-bold rounded-xl text-sm shadow-md transition-all duration-200"
              >
                Launch Analytics Hub
              </a>
              <a
                href="#projects"
                className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 rounded-xl font-semibold text-sm transition-all shadow-sm"
              >
                View Projects
              </a>
              
              {/* Quick social email links */}
              <div className="flex items-center gap-3 ml-2">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-gold transition-colors"
                  title="Send Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="p-2 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 hover:text-gold transition-colors"
                  title="Call Phone"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Hero Right Visual Column - Bento Dashboard preview (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Decorative Card */}
              <div className="bg-card-dark rounded-3xl p-6 shadow-2xl border border-white/10 relative overflow-hidden flex flex-col gap-6 text-white min-h-[380px]">
                
                {/* Header of Bento Card */}
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <Database className="w-4.5 h-4.5 text-gold" />
                    <span className="text-xs font-mono font-semibold tracking-wider text-slate-300">SYSTEM STATS ARCHIVE</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-gold/10 text-gold font-mono text-[10px] border border-gold/20">
                    ACTIVE
                  </span>
                </div>

                {/* Dashboard Metrics Inside Card */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                    <span className="text-[10px] text-slate-400 block uppercase font-semibold">SQL Executions</span>
                    <span className="text-xl font-bold font-mono text-gold block mt-1">10+ Tables</span>
                    <span className="text-[9px] text-slate-500 mt-1 block">Optimized schema models</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                    <span className="text-[10px] text-slate-400 block uppercase font-semibold">Regression</span>
                    <span className="text-xl font-bold font-mono text-gold block mt-1">R² ≈ 0.75</span>
                    <span className="text-[9px] text-slate-500 mt-1 block">Canadian SDI OLS model</span>
                  </div>
                </div>

                {/* Micro SVG Area */}
                <div className="flex-1 bg-[#080808] rounded-2xl p-4 border border-white/10 flex flex-col justify-between">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                    <span>REGIONAL LOGISTICAL MATRIX</span>
                    <span className="text-gold font-semibold">99.2% on SLA</span>
                  </div>

                  {/* Tiny simulated chart bar */}
                  <div className="flex items-end gap-1.5 h-16 pt-3">
                    <div className="w-full bg-white/10 rounded h-1/3 hover:h-1/2 transition-all" />
                    <div className="w-full bg-white/10 rounded h-2/3 hover:h-4/5 transition-all" />
                    <div className="w-full bg-gold/80 rounded h-1/2 hover:h-2/3 transition-all" />
                    <div className="w-full bg-white/10 rounded h-3/4 hover:h-5/6 transition-all" />
                    <div className="w-full bg-white/40 rounded h-5/6 hover:h-full transition-all" />
                    <div className="w-full bg-white/10 rounded h-2/5 hover:h-1/2 transition-all" />
                  </div>
                </div>

                {/* Highlight banner in Bento card */}
                <div className="flex items-center gap-2 text-[11px] text-slate-400 bg-white/5 p-2.5 rounded-xl border border-white/10">
                  <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                  <span>Verified credentials from IBM, Meta & NMIMS</span>
                </div>

              </div>

              {/* Backing decorative cards */}
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-gold/5 rounded-3xl -z-10 border border-gold/10" />
              <div className="absolute -bottom-8 -right-8 w-full h-full bg-gold/5 rounded-3xl -z-20 border border-gold/10" />

            </div>
          </div>

        </div>
      </div>

      {/* Floating prompt for interactive scroll */}
      <div className="hidden sm:flex justify-center mt-12 animate-bounce">
        <a href="#analytics-hub" className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-gold transition-colors">
          <span>Scroll to explore the analytics playground</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </a>
      </div>

    </section>
  );
}
