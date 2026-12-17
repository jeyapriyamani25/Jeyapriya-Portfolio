import React from 'react';
import { cn } from '../../lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export function Card({ className, hoverable = true, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'glass-card',
        !hoverable && 'hover:transform-none hover:shadow-none',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
