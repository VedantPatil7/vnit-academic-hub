'use client';

import React, { forwardRef } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface CardProps
  extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradientTop?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      children,
      className,
      hover = true,
      gradientTop = false,
      ...props
    },
    ref
  ) => {
    return (
      <motion.div
        ref={ref}
        whileHover={hover ? { y: -2 } : undefined}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        className={cn(
          'glass-card group transition-all duration-300',
          hover &&
            'hover:border-indigo-500/35 hover:shadow-[0_0_28px_-6px_rgba(99,102,241,0.28)]',
          className
        )}
        {...props}
      >
        {gradientTop && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 opacity-85 group-hover:opacity-100 transition-opacity duration-300"
          />
        )}
        {hover && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-indigo-500/[0.08] via-transparent to-purple-500/[0.08]"
          />
        )}
        <div className="relative z-10">{children}</div>
      </motion.div>
    );
  }
);

Card.displayName = 'Card';

export default Card;
