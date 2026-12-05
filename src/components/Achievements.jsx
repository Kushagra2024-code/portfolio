import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaExternalLinkAlt } from 'react-icons/fa';
import { ACHIEVEMENTS } from '../data/portfolioData';

export default function Achievements() {
  return (
    <motion.section
      id="achievements"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      className="py-16 sm:py-20 px-4 sm:px-6 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">06 / Honors</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Achievements</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ACHIEVEMENTS.map((item, idx) => {
            const MotionTag = item.url ? motion.a : motion.div;
            const props = item.url ? { href: item.url, target: '_blank', rel: 'noopener noreferrer' } : {};
            return (
              <MotionTag
                key={item.title}
                {...props}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06, duration: 0.4 }}
                whileHover={{ y: -4 }}
                className="glass glass-hover rounded-2xl p-5 flex items-start gap-4 group"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${item.accent}`}>
                  <FaTrophy className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-semibold text-white group-hover:text-sky-300 transition-colors">{item.title}</h3>
                    {item.url && <FaExternalLinkAlt className="w-3 h-3 text-slate-400" />}
                  </div>
                  <p className="text-sm text-slate-400 mt-1">{item.detail}</p>
                </div>
              </MotionTag>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
