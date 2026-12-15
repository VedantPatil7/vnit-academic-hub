'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export type ProgressBarSize = 'xs' | 'sm' | 'md' | 'lg';

export interface ProgressBarProps {
  value: number;
  size?: ProgressBarSize;
  showLabel?: boolean;
  label?: string;
  className?: string;
}

const sizeClasses: Record<ProgressBarSize, string> = {
  xs: 'h-1',
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-3.5',
};

export function ProgressBar({
  value,
  size = 'md',
  showLabel = false,
  label,
  className,
}: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));
  const rounded = Math.round(clamped);

  return (
    <div className={cn('w-full', className)}>
      {(showLabel || label) && (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-medium text-[var(--text-secondary)]">
            {label ?? 'Progress'}
          </span>
          <span className="font-mono font-semibold text-indigo-400">
            {rounded}%
          </span>
        </div>
      )}

      <div
        role="progressbar"
        aria-valuenow={rounded}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn(
          'relative w-full overflow-hidden rounded-full bg-white/[0.06] border border-[var(--border-color)]',
          sizeClasses[size]
        )}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${clamped}%` }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={cn(
            'relative h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500',
            'shadow-[0_0_12px_rgba(99,102,241,0.5)]'
          )}
        >
          {clamped > 0 && (
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-60"
            />
          )}
        </motion.div>
      </div>
    </div>
  );
}

export default ProgressBar;
