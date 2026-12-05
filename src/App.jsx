import React, { useEffect, useState } from 'react';
import { HiArrowUp } from 'react-icons/hi';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import OpenSource from './components/OpenSource';
import CompetitiveProgramming from './components/CompetitiveProgramming';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [scrollPct, setScrollPct] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(height > 0 ? Math.min(100, (top / height) * 100) : 0);
      setShowTop(top > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="bg-dark-300 text-slate-100 overflow-x-hidden min-h-screen relative">
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500 z-50 transition-all duration-100"
        style={{ width: `${scrollPct}%` }}
      />

      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="absolute -top-40 -left-32 w-96 h-96 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <Navbar />
      <main className="bg-grid">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <OpenSource />
        <CompetitiveProgramming />
        <Achievements />
        <Contact />
      </main>
      <Footer />

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 w-10 h-10 rounded-xl glass hover:border-sky-400/50 text-sky-400 flex items-center justify-center shadow-lg z-40 transition-all"
        >
          <HiArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
