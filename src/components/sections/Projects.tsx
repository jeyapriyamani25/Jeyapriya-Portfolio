import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Layers,
  Code2,
  Sparkles,
  Car,
  GraduationCap,
  Layout,
  ExternalLink,
} from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { projects, type Project } from '../../data/portfolio';
import { AnimatedSection, SectionTitle } from '../common/SectionShell';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

function ParkingPulseInteractivePreview() {
  const [slots, setSlots] = useState([
    { id: 'A-01', type: '4-Wheeler', occupied: false },
    { id: 'A-02', type: '4-Wheeler', occupied: true },
    { id: 'B-01', type: '2-Wheeler', occupied: false },
    { id: 'B-02', type: 'EV Slot', occupied: true },
  ]);

  const toggleSlot = (id: string) => {
    setSlots((prev) =>
      prev.map((s) => (s.id === id ? { ...s, occupied: !s.occupied } : s))
    );
  };

  const availableCount = slots.filter((s) => !s.occupied).length;

  return (
    <div className="rounded-xl bg-[#09091a] border border-sky-400/25 p-4 h-full flex flex-col justify-between">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
          <Car size={15} /> PARKING PULSE — SLOT DASHBOARD
        </span>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
          {availableCount}/{slots.length} Available
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {slots.map((slot) => (
          <button
            key={slot.id}
            type="button"
            onClick={() => toggleSlot(slot.id)}
            className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
              slot.occupied
                ? 'bg-rose-500/10 border-rose-400/30 hover:border-rose-400/60'
                : 'bg-emerald-500/10 border-emerald-400/30 hover:border-emerald-400/60'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-bold text-slate-100">
              <span>{slot.id}</span>
              <span
                className={slot.occupied ? 'text-rose-300' : 'text-emerald-300'}
              >
                {slot.occupied ? 'Occupied' : 'Free'}
              </span>
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">{slot.type}</div>
          </button>
        ))}
      </div>

      <p className="text-[11px] text-slate-500 mt-3 mb-0">
        Interactive CRUD UI preview — click any slot to toggle availability status.
      </p>
    </div>
  );
}

function ProjectPreview({ project }: { project: Project }) {
  const [imgError, setImgError] = useState(false);

  if (project.visualType === 'parking') {
    return <ParkingPulseInteractivePreview />;
  }

  if (project.image && !imgError) {
    return (
      <div className="relative rounded-xl overflow-hidden border border-violet-500/25 bg-[#09091a] aspect-[16/10] w-full">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070714]/80 via-transparent to-transparent pointer-events-none" />
      </div>
    );
  }

  const FallbackIcon = project.visualType === 'student' ? GraduationCap : Layout;
  return (
    <div className="rounded-xl border border-violet-500/25 bg-gradient-to-br from-violet-950/60 via-[#0b0b1e] to-cyan-950/50 aspect-[16/10] w-full flex flex-col items-center justify-center p-6 text-center">
      <div className="w-12 h-12 rounded-xl bg-violet-500/20 border border-violet-400/30 flex items-center justify-center mb-3">
        <FallbackIcon size={24} className="text-sky-400" />
      </div>
      <span className="text-sm font-semibold text-slate-200">{project.title}</span>
      <span className="text-xs text-slate-400 mt-1">{project.techStack.join(' • ')}</span>
    </div>
  );
}

export function Projects() {
  const [expandedProject, setExpandedProject] = useState<string | null>('parking-pulse');

  return (
    <AnimatedSection id="projects">
      <SectionTitle title="Featured Projects" subtitle="Practical Implementations" />

      <div className="space-y-8">
        {projects.map((project, i) => {
          const isExpanded = expandedProject === project.id;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
            >
              <Card className="p-6 sm:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
                  {/* Left: Project Visual / Placeholder */}
                  <div className="lg:col-span-5">
                    <ProjectPreview project={project} />
                  </div>

                  {/* Right: Details */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-2 mb-2.5">
                      <Badge variant="cyan">{project.badge}</Badge>
                    </div>

                    <h3
                      className="text-xl sm:text-2xl font-extrabold text-slate-50 mb-1"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-violet-300 text-sm font-medium mb-3">
                      {project.subtitle}
                    </p>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-violet-500/12 border border-violet-500/25 text-xs font-semibold text-violet-300"
                          style={{ fontFamily: 'var(--font-mono)' }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3 items-center">
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 border border-violet-400/30 text-slate-100 text-sm font-semibold no-underline hover:border-sky-400/50 transition-colors"
                      >
                        <SiGithub size={16} /> GitHub
                      </motion.a>

                      {project.liveDemo && (
                        <motion.a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.04 }}
                          whileTap={{ scale: 0.96 }}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-sm font-semibold no-underline"
                        >
                          <ExternalLink size={15} /> Live Demo
                        </motion.a>
                      )}

                      <button
                        type="button"
                        onClick={() => setExpandedProject(isExpanded ? null : project.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-500/10 border border-sky-400/30 text-sky-300 text-sm font-semibold cursor-pointer hover:bg-sky-500/20 transition-colors"
                      >
                        {isExpanded ? 'Hide Deep Dive' : 'Features, Challenges & Outcomes'}
                        <motion.span
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="inline-flex"
                        >
                          <ChevronDown size={16} />
                        </motion.span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expandable Deep Dive */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 pt-6 border-t border-violet-500/20 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Features */}
                        <div>
                          <h4 className="text-sky-400 font-bold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
                            <Layers size={16} /> Key Features
                          </h4>
                          <ul className="space-y-2 m-0 p-0 list-none">
                            {project.features.map((f, fIdx) => (
                              <li
                                key={fIdx}
                                className="text-slate-300 text-sm flex items-start gap-2.5 leading-relaxed"
                              >
                                <span className="text-emerald-400 mt-0.5 shrink-0">✓</span>
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Challenges & Learning Outcomes */}
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-pink-400 font-bold text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                              <Code2 size={16} /> Technical Challenges
                            </h4>
                            <p className="text-slate-300 text-sm leading-relaxed m-0">
                              {project.challenges}
                            </p>
                          </div>

                          <div>
                            <h4 className="text-emerald-400 font-bold text-sm uppercase tracking-wider mb-2 flex items-center gap-2">
                              <Sparkles size={16} /> Learning Outcomes
                            </h4>
                            <p className="text-slate-300 text-sm leading-relaxed m-0">
                              {project.learnings}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
