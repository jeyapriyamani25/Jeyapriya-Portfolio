import { motion } from 'framer-motion';
import { UserCheck } from 'lucide-react';
import { aboutSummary, aboutDetails } from '../../data/portfolio';
import { AnimatedSection, SectionTitle } from '../common/SectionShell';
import { Card } from '../ui/Card';

export function About() {
  return (
    <AnimatedSection id="about">
      <SectionTitle title="About Me" subtitle="Professional Summary" />

      {/* Summary Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-10"
      >
        <Card className="p-6 sm:p-8 border-l-4 border-l-violet-400">
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center shrink-0">
              <UserCheck size={22} className="text-white" />
            </div>
            <div>
              <h3
                className="text-xl font-bold text-slate-50 mb-2"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Professional Overview
              </h3>
              <p className="text-slate-300 leading-relaxed text-base m-0">
                {aboutSummary}
              </p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* 6 Structured Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {aboutDetails.map((detail, i) => (
          <motion.div
            key={detail.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.45 }}
          >
            <Card className="p-6 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl" aria-hidden="true">
                  {detail.icon}
                </span>
                <h3
                  className="text-lg font-bold text-violet-300 m-0"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {detail.title}
                </h3>
              </div>
              <p className="text-slate-400 leading-relaxed text-sm m-0">
                {detail.text}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  );
}
