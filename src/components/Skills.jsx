import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SKILL_GROUPS } from '../data/portfolioData';

export default function Skills() {
  const [active, setActive] = useState('All');
  const categories = ['All', ...SKILL_GROUPS.map((g) => g.category)];
  const filtered = active === 'All' ? SKILL_GROUPS : SKILL_GROUPS.filter((g) => g.category === active);
  const total = filtered.reduce((acc, g) => acc + g.items.length, 0);

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      className="py-16 sm:py-20 px-4 sm:px-6 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">02 / Tech Stack</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Technical Skills</h2>
          </div>
          <div className="text-xs font-mono text-slate-400">Showing {total} skills</div>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => setActive(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                active === cat
                  ? 'bg-sky-500 text-slate-950 font-semibold shadow-md shadow-sky-500/20'
                  : 'glass text-slate-300 hover:text-white hover:border-sky-400/30'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((group) => (
              <motion.div
                layout
                key={group.category}
                initial={{ opacity: 0, scale: 0.94, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                className="glass glass-hover rounded-2xl p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className={`px-2.5 py-1 rounded-lg text-xs font-mono border ${group.accent}`}>
                    {group.items.length}
                  </span>
                  <h3 className="font-bold text-white">{group.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span key={skill} className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-white/10 text-xs sm:text-sm font-medium text-slate-200">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
}
