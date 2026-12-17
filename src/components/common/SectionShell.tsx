import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';

export function AnimatedSection({
  children,
  id,
  className,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-70px' });

  return (
    <motion.section
      ref={ref}
      id={id}
      className={cn('section-container py-20 md:py-24', className)}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.section>
  );
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center mb-14">
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/15 border border-violet-500/30 mb-4 text-xs sm:text-sm text-violet-300 font-semibold tracking-wider uppercase"
      >
        <Sparkles size={14} className="text-sky-400" />
        {subtitle}
      </motion.div>
      <h2
        className="text-gradient font-extrabold tracking-tight"
        style={{
          fontSize: 'clamp(2rem, 4.5vw, 2.85rem)',
          fontFamily: 'var(--font-display)',
        }}
      >
        {title}
      </h2>
    </div>
  );
}
