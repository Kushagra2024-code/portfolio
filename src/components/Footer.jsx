import React from 'react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark-200/60 py-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
        <div>&copy; 2026 <span className="text-slate-200 font-medium">{PROFILE.name}</span> &bull; Built with React, Vite &amp; Tailwind CSS</div>
        <div className="flex items-center gap-4">
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
          <a href={PROFILE.portfolioUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Live Site</a>
        </div>
      </div>
    </footer>
  );
}
