import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Award, BookOpen } from 'lucide-react';
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-16 sm:py-24 border-t border-slate-800/70 bg-slate-900/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-12"
        >
          <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-cyan-400">
            Academic Background
          </p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
            Education
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="p-5 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
            <div className="flex items-start sm:items-center gap-3.5">
              <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  {education.institution}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 mt-0.5">
                  {education.degree}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs sm:text-sm text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    {education.location}
                  </span>
                  <span>•</span>
                  <span className="font-mono">{education.period}</span>
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-950 border border-cyan-500/30 text-cyan-300 font-mono text-sm self-start md:self-auto">
              <Award className="w-4 h-4 text-cyan-400" />
              <span>CGPA: {education.cgpa}</span>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-mono text-slate-400 mb-3">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>Relevant Coursework</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {education.coursework.map((course) => (
                <span
                  key={course}
                  className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs sm:text-sm text-slate-300"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
