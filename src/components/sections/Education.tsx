import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Award } from 'lucide-react';
import { education } from '../../data/portfolio';
import { AnimatedSection, SectionTitle } from '../common/SectionShell';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export function Education() {
  return (
    <AnimatedSection id="education">
      <SectionTitle title="Education" subtitle="Academic Timeline" />

      <div className="max-w-[860px] mx-auto relative">
        {/* Vertical Timeline Line */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-7 top-6 bottom-6 w-0.5 bg-gradient-to-b from-violet-500 via-sky-400 to-emerald-400 opacity-35"
        />

        <div className="space-y-8">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="relative sm:pl-20"
            >
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute left-1.5 top-7 w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 items-center justify-center shadow-lg shadow-violet-600/30 z-10"
              >
                <GraduationCap size={22} className="text-white" />
              </div>

              <Card className="p-6 sm:p-8">
                <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      {edu.gradeBadge && <Badge variant="purple">{edu.gradeBadge}</Badge>}
                    </div>
                    <h3
                      className="text-xl font-bold text-slate-50 m-0"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {edu.degree}
                    </h3>
                    <p className="text-sky-400 font-semibold text-sm sm:text-base mt-1 mb-0">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10">
                      <Calendar size={14} className="text-sky-400" /> {edu.year}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-emerald-300 font-bold px-3.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/35">
                      <Award size={15} /> {edu.percentage}
                    </span>
                  </div>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                  {edu.description}
                </p>

                <div className="space-y-1.5">
                  {edu.highlights.map((h, hIdx) => (
                    <div
                      key={hIdx}
                      className="text-xs sm:text-sm text-slate-400 flex items-center gap-2"
                    >
                      <span className="text-violet-400">•</span>
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
