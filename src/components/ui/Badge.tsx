'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn, getDifficultyColor, getSubjectTypeColor } from '@/lib/utils';
import type { Difficulty, ExamTag, SubjectType } from '@/data/schema';

export type BadgeVariant =
  | 'default'
  | 'difficulty'
  | 'subject'
  | 'exam'
  | 'indigo'
  | 'purple'
  | 'cyan'
  | 'success'
  | 'warning'
  | 'danger';

export type BadgeSize = 'sm' | 'md';

export interface BadgeProps {
  children?: React.ReactNode;
  variant?: BadgeVariant;
  difficulty?: Difficulty;
  subjectType?: SubjectType;
  examTag?: ExamTag | string;
  size?: BadgeSize;
  className?: string;
  dot?: boolean;
}

const variantClasses: Record<
  Exclude<BadgeVariant, 'difficulty' | 'subject' | 'exam'>,
  string
> = {
  default:
    'bg-white/[0.06] text-[var(--text-secondary)] border-[var(--border-color)]',
  indigo: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/25',
  purple: 'bg-purple-500/10 text-purple-400 border-purple-500/25',
  cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25',
  success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
  warning: 'bg-amber-500/10 text-amber-400 border-amber-500/25',
  danger: 'bg-rose-500/10 text-rose-400 border-rose-500/25',
};

const examTagStyles: Record<string, string> = {
  'sessional-1': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25',
  'sessional-2': 'bg-purple-500/10 text-purple-400 border-purple-500/25',
  'end-sem': 'bg-pink-500/10 text-pink-400 border-pink-500/25',
};

const examTagLabels: Record<string, string> = {
  'sessional-1': 'Sessional 1',
  'sessional-2': 'Sessional 2',
  'end-sem': 'End Sem',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[11px] leading-4',
  md: 'px-2.5 py-1 text-xs leading-4',
};

export function Badge({
  children,
  variant = 'default',
  difficulty,
  subjectType,
  examTag,
  size = 'sm',
  className,
  dot = false,
}: BadgeProps) {
  let colorClass = '';
  let resolvedContent: React.ReactNode = children;

  if (difficulty || variant === 'difficulty') {
    const diffValue =
      difficulty ??
      (typeof children === 'string' ? children : '');
    colorClass =
      getDifficultyColor(diffValue) || variantClasses.default;
    if (!resolvedContent && difficulty) {
      resolvedContent = difficulty;
    }
  } else if (subjectType || variant === 'subject') {
    const typeValue =
      subjectType ??
      (typeof children === 'string' ? children : '');
    colorClass = getSubjectTypeColor(typeValue);
    if (!resolvedContent && subjectType) {
      resolvedContent = subjectType;
    }
  } else if (examTag || variant === 'exam') {
    const rawTag =
      examTag ??
      (typeof children === 'string' ? children.toLowerCase().replace(/\s+/g, '-') : '');
    colorClass =
      examTagStyles[rawTag] ||
      'bg-indigo-500/10 text-indigo-400 border-indigo-500/25';
    if (!resolvedContent && examTag) {
      resolvedContent = examTagLabels[examTag] || examTag;
    }
  } else {
    colorClass = variantClasses[variant];
  }

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.18 }}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border font-medium tracking-wide whitespace-nowrap select-none backdrop-blur-sm',
        sizeClasses[size],
        colorClass,
        className
      )}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="h-1.5 w-1.5 rounded-full bg-current opacity-85"
        />
      )}
      {resolvedContent}
    </motion.span>
  );
}

export default Badge;
