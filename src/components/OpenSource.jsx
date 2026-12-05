import React from 'react';
import { motion } from 'framer-motion';
import { FaCodeBranch, FaCheckCircle, FaExternalLinkAlt } from 'react-icons/fa';
import { OPEN_SOURCE } from '../data/portfolioData';

export default function OpenSource() {
  return (
    <motion.section
      id="opensource"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      className="py-16 sm:py-20 px-4 sm:px-6 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">04 / Community</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Open Source Contributions</h2>
        </div>

        <div className="space-y-6">
          {OPEN_SOURCE.map((item) => (
            <motion.div
              key={item.project}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass glass-hover rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-400/25 flex items-center justify-center text-indigo-400 shrink-0">
                    <FaCodeBranch className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.project}</h3>
                    <div className="flex flex-wrap gap-2 mt-1.5">
                      {item.tags.map((tag) => (
                        <span key={tag} className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-indigo-500/15 text-indigo-300 border border-indigo-400/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-center">
                    <div className="text-lg font-bold text-white">{item.prsOpened} PRs</div>
                    <div className="text-[11px] text-slate-400">Opened</div>
                  </div>
                  <div className="px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-400/25 text-center">
                    <div className="text-lg font-bold text-emerald-400">{item.prsMerged} Merged</div>
                    <div className="text-[11px] text-emerald-200/80">Accepted</div>
                  </div>
                  <a
                    href={item.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium text-slate-200 transition-colors"
                  >
                    <FaExternalLinkAlt className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              <ul className="space-y-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                {item.highlights.map((h, idx) => (
                  <motion.li
                    key={h}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <FaCheckCircle className="w-4 h-4 text-emerald-400 mt-1 shrink-0" />
                    <span>{h}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
