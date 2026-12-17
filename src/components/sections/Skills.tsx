import { useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories, softSkills } from '../../data/portfolio';
import { AnimatedSection, SectionTitle } from '../common/SectionShell';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { cn } from '../../lib/utils';

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const tabs = [
    { id: 'all', label: 'All Skills' },
    ...skillCategories.map((c) => ({ id: c.id, label: c.title })),
  ];

  const displayedCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((c) => c.id === selectedCategory);

  return (
    <AnimatedSection id="skills">
      <SectionTitle title="Technical Skills" subtitle="Categorized Stack" />

      {/* Category Filter Tabs */}
      <div className="flex justify-center gap-2 flex-wrap mb-10" role="tablist" aria-label="Skill categories">
        {tabs.map((tab) => {
          const active = selectedCategory === tab.id;
          return (
            <motion.button
              key={tab.id}
              role="tab"
              aria-selected={active}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setSelectedCategory(tab.id)}
              className={cn(
                'px-4 py-2 rounded-full text-xs sm:text-sm font-semibold cursor-pointer transition-all',
                active
                  ? 'border border-sky-400 bg-gradient-to-r from-sky-500/25 to-violet-500/25 text-sky-300 shadow-md shadow-sky-500/15'
                  : 'border border-violet-500/20 bg-[#0e0e24]/60 text-slate-400 hover:text-slate-200 hover:border-violet-400/40'
              )}
            >
              {tab.label}
            </motion.button>
          );
        })}
      </div>

      {/* Technical Skill Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedCategories.map((category, i) => {
          const CatIcon = category.icon;
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
            >
              <Card className="p-6 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/15 border border-violet-400/25 flex items-center justify-center">
                    <CatIcon size={20} className="text-violet-300" />
                  </div>
                  <h3
                    className="text-lg font-bold text-slate-100 m-0"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {category.title}
                  </h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div key={skill.name} className="group">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2 min-w-0">
                            <SkillIcon size={16} color={skill.color} className="shrink-0" />
                            <span className="text-sm font-medium text-slate-200 truncate group-hover:text-sky-300 transition-colors">
                              {skill.name}
                            </span>
                            {skill.badge && (
                              <Badge variant="cyan" className="text-[10px] px-2 py-0">
                                {skill.badge}
                              </Badge>
                            )}
                          </div>
                          <span
                            className="text-xs text-slate-400 shrink-0"
                            style={{ fontFamily: 'var(--font-mono)' }}
                          >
                            {skill.level}%
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-violet-500/15 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.1, ease: 'easeOut', delay: 0.1 }}
                            style={{
                              background: `linear-gradient(90deg, ${skill.color}, #38bdf8)`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Soft Skills */}
      <div className="mt-16">
        <div className="text-center mb-8">
          <h3
            className="text-2xl font-bold text-slate-100 mb-1"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Soft Skills &amp; Problem-Solving Strengths
          </h3>
          <p className="text-slate-400 text-sm">
            Core engineering habits highlighted on my resume
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {softSkills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <Card className="p-5 h-full">
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-xl" aria-hidden="true">
                    {skill.icon}
                  </span>
                  <span className="text-base font-semibold text-slate-100">
                    {skill.name}
                  </span>
                </div>
                <p className="text-sm text-slate-400 m-0 leading-relaxed">{skill.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
