import React from 'react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-8 border-t border-slate-800/80 text-center text-xs sm:text-sm text-slate-500">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
        <p className="font-mono text-xs text-slate-500">
          Built with React, Tailwind CSS & Framer Motion
        </p>
      </div>
    </footer>
  );
}
