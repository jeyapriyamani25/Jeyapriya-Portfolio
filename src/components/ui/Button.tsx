import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, onClick, ...props }, ref) => {
    const [ripples, setRipples] = useState<Ripple[]>([]);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const sizePx = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - sizePx / 2;
      const y = e.clientY - rect.top - sizePx / 2;
      const id = Date.now();
      setRipples((prev) => [...prev, { id, x, y, size: sizePx }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
      onClick?.(e);
    };

    const variantStyles = {
      primary:
        'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/25 hover:shadow-violet-500/40 border border-violet-400/30',
      secondary:
        'bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-sky-300 border border-sky-400/40 hover:border-sky-300/70 hover:bg-sky-500/20',
      outline:
        'bg-[#0e0e24]/70 text-slate-100 border border-violet-500/30 hover:border-violet-400/60 hover:bg-violet-500/15',
      ghost: 'bg-transparent text-slate-300 hover:text-sky-300 hover:bg-white/5 border border-transparent',
    };

    const sizeStyles = {
      sm: 'px-3.5 py-2 text-xs rounded-lg gap-1.5',
      md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
      lg: 'px-7 py-3.5 text-base rounded-xl gap-2.5',
    };

    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleClick}
        className={cn(
          'relative overflow-hidden inline-flex items-center justify-center font-semibold cursor-pointer transition-all duration-200 disabled:opacity-60 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400',
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...(props as object)}
      >
        {ripples.map((r) => (
          <span
            key={r.id}
            className="ripple-circle"
            style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
          />
        ))}
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
