import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Mail, Terminal, Server, Cloud } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section
      id="about"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden bg-grid-pattern"
    >
      {/* Subtle Ambient Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[320px] sm:w-[600px] h-[320px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs sm:text-sm text-cyan-400 font-mono mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Software Engineer • Backend & Cloud Systems</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
              {personalInfo.name}
            </span>
            .
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 text-lg sm:text-xl font-medium text-slate-200"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed"
          >
            {personalInfo.summary}
          </motion.p>

          {/* CTA Buttons (Mobile-first stacked, row on sm+) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-col sm:flex-row gap-3.5 sm:items-center"
          >
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm sm:text-base transition-all shadow-lg shadow-cyan-500/20"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.githubRepos}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-100 font-medium text-sm sm:text-base transition-all"
            >
              <Github className="w-4 h-4 text-cyan-400" />
              <span>GitHub Profile</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 text-slate-300 font-medium text-sm sm:text-base transition-all"
            >
              <Mail className="w-4 h-4 text-cyan-400" />
              <span>Get in Touch</span>
            </a>
          </motion.div>

          {/* Quick Tech Focus Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-10 pt-8 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800/70">
              <Server className="w-5 h-5 text-cyan-400 shrink-0" />
              <div>
                <p className="text-xs font-mono text-slate-400">Backend & APIs</p>
                <p className="text-sm font-semibold text-slate-200">Java, Node.js, Django</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800/70">
              <Cloud className="w-5 h-5 text-sky-400 shrink-0" />
              <div>
                <p className="text-xs font-mono text-slate-400">Cloud & DevOps</p>
                <p className="text-sm font-semibold text-slate-200">AWS, Docker, K8s</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/50 border border-slate-800/70">
              <Terminal className="w-5 h-5 text-indigo-400 shrink-0" />
              <div>
                <p className="text-xs font-mono text-slate-400">Frontend & Mobile</p>
                <p className="text-sm font-semibold text-slate-200">React, React Native</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
