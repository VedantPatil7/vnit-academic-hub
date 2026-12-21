'use client';

import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProgressRingProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  primaryColor?: string;
  secondaryColor?: string;
  showText?: boolean;
  textClassName?: string;
  className?: string;
}

export function ProgressRing({
  value,
  size = 56,
  strokeWidth = 5,
  primaryColor = 'var(--primary)',
  secondaryColor = 'var(--secondary)',
  showText = true,
  textClassName,
  className,
}: ProgressRingProps) {
  const gradientId = useId();
  const clamped = Math.min(100, Math.max(0, Number.isFinite(value) ? value : 0));
  const rounded = Math.round(clamped);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className={cn('relative inline-flex items-center justify-center shrink-0', className)}
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={rounded}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <svg width={size} height={size} className="-rotate-90 overflow-visible">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={primaryColor} />
            <stop offset="100%" stopColor={secondaryColor} />
          </linearGradient>
        </defs>

        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-white/10 dark:text-white/10"
        />

        {/* Animated Progress Arc */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          style={{
            filter: clamped > 0 ? `drop-shadow(0 0 6px ${primaryColor})` : undefined,
          }}
        />
      </svg>

      {showText && (
        <span
          className={cn(
            'absolute font-mono text-[11px] font-bold text-[var(--text-primary)]',
            textClassName
          )}
        >
          {rounded}%
        </span>
      )}
    </div>
  );
}
