import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { PROJECTS } from '../data/portfolioData';

const TABS = ['All', 'Full-Stack', 'Mobile', 'Real-Time'];

export default function Projects() {
  const [tab, setTab] = useState('All');
  const [expanded, setExpanded] = useState({ 'collab-ide': true });

  const filtered = tab === 'All' ? PROJECTS : PROJECTS.filter((p) => p.categories.includes(tab));
  const toggle = (id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      className="py-16 sm:py-20 px-4 sm:px-6 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">03 / Featured Work</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Projects</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <motion.button
                key={t}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={() => setTab(t)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  tab === t
                    ? 'bg-sky-500 text-slate-950 font-semibold shadow-md shadow-sky-500/20'
                    : 'glass text-slate-300 hover:text-white hover:border-sky-400/30'
                }`}
              >
                {t}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((proj) => {
              const isOpen = !!expanded[proj.id];
              return (
                <motion.article
                  layout
                  key={proj.id}
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35 }}
                  className="glass glass-hover rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono bg-sky-500/15 text-sky-300 border border-sky-400/20">
                        {proj.badge}
                      </span>
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-sky-400 transition-colors"
                      >
                        <FaGithub className="w-4 h-4" />
                        <span>Code</span>
                      </a>
                    </div>

                    <h3 className="text-lg font-bold text-white leading-snug mb-2.5">{proj.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-4">{proj.summary}</p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {proj.tech.map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded-md text-[11px] font-mono bg-slate-900/90 border border-white/10 text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden space-y-2 text-xs text-slate-300 border-t border-white/10 pt-3 mb-4"
                        >
                          {proj.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <span className="text-sky-400 mt-0.5">&bull;</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggle(proj.id)}
                    className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-slate-200 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>{isOpen ? 'Hide Architecture Details' : 'View Architecture Details'}</span>
                    {isOpen ? <FaChevronUp className="w-3 h-3" /> : <FaChevronDown className="w-3 h-3" />}
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
}
