import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaBookOpen, FaCalendarAlt } from 'react-icons/fa';
import { PROFILE } from '../data/portfolioData';

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55 }}
      className="py-16 sm:py-20 px-4 sm:px-6 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-sky-400 mb-2">01 / Background</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Education &amp; Coursework</h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass glass-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-sky-500/15 border border-sky-400/20 flex items-center justify-center text-sky-400">
                    <FaGraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{PROFILE.education.institution}</h3>
                    <p className="text-sm text-slate-400">{PROFILE.education.city}</p>
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-400/20">
                  CGPA: {PROFILE.education.cgpa}
                </span>
              </div>

              <p className="text-base font-medium text-slate-200 mb-2">{PROFILE.education.degree}</p>
              <p className="text-sm text-slate-400 flex items-center gap-2">
                <FaCalendarAlt className="w-3.5 h-3.5 text-sky-400" />
                <span>{PROFILE.education.duration}</span>
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 grid sm:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-xs text-slate-400 uppercase tracking-wider">Focus</div>
                <div className="font-medium text-slate-200 mt-0.5">Full-Stack &amp; Mobile</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 uppercase tracking-wider">Systems</div>
                <div className="font-medium text-slate-200 mt-0.5">Real-Time &amp; AI/ML</div>
              </div>
              <div>
                <div className="text-xs text-slate-400 uppercase tracking-wider">Contests</div>
                <div className="font-medium text-slate-200 mt-0.5">60+ Rated Contests</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5 glass glass-hover rounded-2xl p-6 sm:p-7"
          >
            <div className="flex items-center gap-2.5 mb-5">
              <FaBookOpen className="w-5 h-5 text-indigo-400" />
              <h3 className="text-lg font-bold text-white">Relevant Coursework</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {PROFILE.coursework.map((course, idx) => (
                <motion.span
                  key={course}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.04 }}
                  whileHover={{ y: -2, borderColor: 'rgba(56, 189, 248, 0.4)' }}
                  className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-white/10 text-xs sm:text-sm text-slate-200"
                >
                  {course}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
