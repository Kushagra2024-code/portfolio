import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  const [mouse, setMouse] = useState({ x: -500, y: -500 });

  useEffect(() => {
    const onScroll = () => {
      const top = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(height > 0 ? Math.min(100, (top / height) * 100) : 0);
      setShowTop(top > 400);
    };
    const onMove = (e) => setMouse({ x: e.clientX, y: e.clientY });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div className="bg-dark-300 text-slate-100 overflow-x-hidden min-h-screen relative">
      <div
        className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500 z-50 transition-all duration-100"
        style={{ width: `${scrollPct}%` }}
      />

      <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <div className="orb-1 absolute -top-40 -left-32 w-96 h-96 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="orb-2 absolute top-1/3 -right-32 w-[28rem] h-[28rem] rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="orb-3 absolute bottom-0 left-1/3 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl" />
        <div
          className="hidden md:block fixed w-[26rem] h-[26rem] rounded-full bg-sky-400/[0.07] blur-3xl -translate-x-1/2 -translate-y-1/2 transition-transform duration-150 ease-out"
          style={{ left: mouse.x, top: mouse.y }}
        />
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

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 12 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="fixed bottom-5 right-5 w-10 h-10 rounded-xl glass hover:border-sky-400/50 text-sky-400 flex items-center justify-center shadow-lg z-40"
          >
            <HiArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
