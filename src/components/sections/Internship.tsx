import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { internship } from '../../data/portfolio';
import { AnimatedSection, SectionTitle } from '../common/SectionShell';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export function Internship() {
  return (
    <AnimatedSection id="internship">
      <SectionTitle title="Internship" subtitle="Industry Exposure" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-[860px] mx-auto"
      >
        <Card className="p-6 sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-pink-500 to-violet-600 flex items-center justify-center shrink-0 shadow-lg shadow-violet-600/25">
                <Briefcase size={24} className="text-white" />
              </div>
              <div>
                <h3
                  className="text-xl sm:text-2xl font-extrabold text-slate-50 m-0"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {internship.title}
                </h3>
                <p className="text-sky-400 text-base font-semibold mt-1 mb-0">
                  {internship.company}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              <Badge variant="cyan" className="px-3 py-1 text-xs">
                <Calendar size={13} /> {internship.period}
              </Badge>
              <Badge variant="emerald" className="px-3 py-1 text-xs">
                {internship.badge}
              </Badge>
            </div>
          </div>

          <ul className="space-y-3 mb-6 p-0 list-none">
            {internship.description.map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="text-slate-300 text-sm sm:text-base leading-relaxed flex items-start gap-3"
              >
                <span className="text-sky-400 mt-0.5 shrink-0">▹</span>
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>

          <div>
            <span className="block text-xs font-bold tracking-wider uppercase text-slate-400 mb-2.5">
              Skills &amp; Techniques Applied
            </span>
            <div className="flex flex-wrap gap-2">
              {internship.skillsGained.map((sk) => (
                <span
                  key={sk}
                  className="px-3 py-1 rounded-lg bg-violet-500/12 border border-violet-500/25 text-xs font-medium text-violet-300"
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </motion.div>
    </AnimatedSection>
  );
}
