import Header from './components/Header';
import Hero from './components/Hero';
import DashboardHub from './components/DashboardHub';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="relative min-h-screen flex flex-col font-sans antialiased text-slate-200 bg-dark-bg selection:bg-gold/20 selection:text-gold">
      {/* Navigation Header */}
      <Header />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* About & Quick Pitch */}
        <Hero />

        {/* Business Analytics Interactive Hub */}
        <DashboardHub />

        {/* Technical Stack / Skills Grid */}
        <Skills />

        {/* Chronological Work Experience */}
        <Experience />

        {/* Project Case Studies */}
        <Projects />

        {/* Extra Credentials & Certifications */}
        <Achievements />
      </main>

      {/* Footer & Copyable Contact Details */}
      <Contact />
    </div>
  );
}
