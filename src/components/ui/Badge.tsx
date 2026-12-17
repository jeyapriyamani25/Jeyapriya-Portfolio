import React from 'react';
import { cn } from '../../lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'cyan' | 'emerald' | 'purple' | 'amber';
}

export function Badge({ className, variant = 'default', children, ...props }: BadgeProps) {
  const variants = {
    default: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    cyan: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
    emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35',
    purple: 'bg-purple-500/15 text-purple-300 border-purple-400/30',
    amber: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border tracking-wide',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
