import { useState, useEffect } from 'react';
import { personalInfo } from '../data';
import { Mail, Phone, Layers, Menu, X } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Playground', href: '#analytics-hub' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Credentials', href: '#credentials' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-dark-bg/90 backdrop-blur-md border-b border-white/10 py-4 shadow-xl' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-card-dark text-gold border border-white/10 flex items-center justify-center font-serif italic font-bold tracking-tight text-lg shadow-md transition-transform duration-300 group-hover:scale-105">
              IA
            </div>
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-white group-hover:text-gold transition-colors leading-none">
                {personalInfo.name}
              </span>
              <span className="text-[10px] text-gold font-mono tracking-wider uppercase mt-1">
                Business Analytics
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-xs tracking-widest uppercase font-medium text-slate-400 hover:text-gold transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Contact Actions (Desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-gold hover:bg-white/5 transition-colors px-3 py-1.5 rounded-lg border border-white/10"
            >
              <Mail className="w-3.5 h-3.5" />
              Email
            </a>
            <a
              href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 text-xs font-bold bg-gold hover:bg-gold-hover text-dark-bg px-4 py-2 rounded-xl transition-all shadow-sm"
            >
              <Phone className="w-3.5 h-3.5" />
              Let's Talk
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-400 hover:text-white focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Navigation Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card-dark border-b border-white/10 px-4 py-6 space-y-4 shadow-2xl absolute left-0 right-0 top-full">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-widest font-semibold text-slate-200 hover:text-gold transition-colors py-1 border-b border-white/5"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center justify-center gap-2 text-sm font-medium text-slate-300 bg-white/5 hover:bg-white/10 py-2.5 rounded-xl border border-white/10"
              >
                <Mail className="w-4 h-4 text-gold" />
                {personalInfo.email}
              </a>
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 text-sm font-bold text-dark-bg bg-gold hover:bg-gold-hover py-2.5 rounded-xl shadow-md"
              >
                <Phone className="w-4 h-4" />
                {personalInfo.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
