import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { CP_PROFILES } from '../data/portfolioData';

export default function CompetitiveProgramming() {
  return (
    <motion.section
      id="cp"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      className="py-16 sm:py-20 px-4 sm:px-6 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">05 / Problem Solving</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Competitive Programming</h2>
          </div>
          <div className="inline-flex items-center gap-4 px-4 py-2 rounded-xl glass text-sm">
            <span className="text-slate-300"><strong className="text-white font-bold">1600+</strong> Problems</span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-slate-300"><strong className="text-white font-bold">60+</strong> Contests</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {CP_PROFILES.map((cp, idx) => (
            <motion.a
              key={cp.platform}
              href={cp.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.45 }}
              whileHover={{ y: -5 }}
              className="glass glass-hover rounded-2xl p-6 block group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${cp.badgeClass}`}>
                  {cp.title}
                </span>
                <FaExternalLinkAlt className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-400 transition-colors" />
              </div>
              <h3 className="text-xl font-bold text-white">{cp.platform}</h3>
              <p className="text-xs font-mono text-slate-400 mt-0.5">{cp.handle}</p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-900/70 border border-white/5">
                  <div className="text-xs text-slate-400">Max Rating</div>
                  <div className={`text-xl font-extrabold mt-0.5 ${cp.ratingClass}`}>{cp.rating}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/70 border border-white/5">
                  <div className="text-xs text-slate-400">{cp.rankLabel}</div>
                  <div className="text-xl font-extrabold text-white mt-0.5">{cp.rankValue}</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${cp.percent}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.0, delay: 0.2 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    className={`h-full rounded-full bg-gradient-to-r ${cp.barClass}`}
                  />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
