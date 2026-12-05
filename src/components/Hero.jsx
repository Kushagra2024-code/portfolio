import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { PROFILE } from '../data/portfolioData';

function Counter({ target, suffix = '' }) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    const duration = 1100;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(target * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);
  return <>{val}{suffix}</>;
}

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="relative pt-14 pb-20 sm:pt-20 sm:pb-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
        <motion.div variants={stagger} initial="hidden" animate="show" className="lg:col-span-8 space-y-6">
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass text-xs sm:text-sm font-medium text-sky-300">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>B.Tech CS &amp; Business @ IIIT Lucknow &bull; CGPA {PROFILE.education.cgpa}</span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-white">
            Hi, I&apos;m <span className="text-gradient">{PROFILE.name}</span>
          </motion.h1>

          <motion.div variants={fadeUp} className="text-lg sm:text-2xl font-mono text-slate-300 min-h-[2rem] flex items-center">
            <span className="text-sky-400 mr-2">&gt;</span>
            <TypeAnimation
              sequence={[
                'Full-Stack Developer',
                2000,
                'Competitive Programmer',
                2000,
                'Flutter & Real-Time Systems Builder',
                2000,
                'Open Source Contributor (AnkiDroid)',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </motion.div>

          <motion.p variants={fadeUp} className="text-slate-400 text-base sm:text-lg max-w-2xl leading-relaxed">
            Computer Science undergraduate at <strong className="text-slate-200 font-semibold">{PROFILE.education.institution}</strong> building real-time distributed web &amp; mobile systems, contributing to open source (<strong className="text-slate-200 font-semibold">AnkiDroid</strong>), and competing at high ratings across Codeforces, LeetCode, and CodeChef.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 pt-2">
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 text-slate-950 font-semibold text-sm shadow-lg shadow-sky-500/20"
            >
              <span>Explore Projects</span>
              <FaArrowRight className="w-3.5 h-3.5" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass hover:border-sky-400/40 text-slate-200 hover:text-white font-medium text-sm"
            >
              <FaGithub className="w-4 h-4" />
              <span>GitHub</span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass hover:border-sky-400/40 text-slate-200 hover:text-white font-medium text-sm"
            >
              <FaLinkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl glass hover:border-sky-400/40 text-slate-200 hover:text-white font-medium text-sm"
            >
              <FaEnvelope className="w-4 h-4" />
              <span>Get in Touch</span>
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4"
        >
          <div className="glass float-card rounded-2xl p-6 space-y-5 relative overflow-hidden">
            <div className="flex items-center gap-4">
              {!imgError ? (
                <img
                  src="/images/profile.jpg"
                  alt="Kushagra"
                  onError={() => setImgError(true)}
                  className="w-16 h-16 rounded-2xl object-cover border border-sky-400/30 shadow-xl"
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 via-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-extrabold text-white shadow-xl">
                  K
                </div>
              )}
              <div>
                <h2 className="text-lg font-bold text-white">{PROFILE.name}</h2>
                <p className="text-xs font-mono text-sky-400">{PROFILE.handle}</p>
                <p className="text-xs text-slate-400 mt-0.5">{PROFILE.education.city}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-900/70 border border-white/5 p-3">
                <div className="text-xl font-extrabold text-white"><Counter target={1600} suffix="+" /></div>
                <div className="text-xs text-slate-400">Problems Solved</div>
              </div>
              <div className="rounded-xl bg-slate-900/70 border border-white/5 p-3">
                <div className="text-xl font-extrabold text-sky-400"><Counter target={2121} /></div>
                <div className="text-xs text-slate-400">LeetCode Guardian</div>
              </div>
              <div className="rounded-xl bg-slate-900/70 border border-white/5 p-3">
                <div className="text-xl font-extrabold text-indigo-400"><Counter target={1672} /></div>
                <div className="text-xs text-slate-400">Codeforces Expert</div>
              </div>
              <div className="rounded-xl bg-slate-900/70 border border-white/5 p-3">
                <div className="text-xl font-extrabold text-amber-400"><Counter target={2004} /></div>
                <div className="text-xs text-slate-400">CodeChef 5★</div>
              </div>
            </div>

            <div className="pt-1 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
              <span>Amazon ML Challenge &apos;26</span>
              <span className="font-mono font-semibold text-emerald-400">Rank 155</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
