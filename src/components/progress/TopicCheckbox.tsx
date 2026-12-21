'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import {
  isTopicCompleted,
  toggleTopicCompleted,
  subscribeProgress,
} from '@/lib/progress';
import { cn } from '@/lib/utils';

interface TopicCheckboxProps {
  topicId: string;
  semesterId?: string;
  subjectId?: string;
  label?: string;
  compact?: boolean;
  accentColor?: string;
}

export function TopicCheckbox({
  topicId,
  semesterId,
  subjectId,
  label = 'Mark Complete',
  compact = false,
  accentColor = '#10b981',
}: TopicCheckboxProps) {
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const sync = () => setChecked(isTopicCompleted(topicId, semesterId, subjectId));
    sync();
    return subscribeProgress(sync);
  }, [topicId, semesterId, subjectId]);

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const next = toggleTopicCompleted(topicId, semesterId, subjectId);
    setChecked(next);
  };

  if (compact) {
    return (
      <motion.button
        type="button"
        onClick={handleToggle}
        whileTap={{ scale: 0.88 }}
        aria-pressed={checked}
        aria-label={checked ? 'Mark topic incomplete' : 'Mark topic complete'}
        title={checked ? 'Completed (click to undo)' : 'Mark topic complete'}
        style={
          checked
            ? {
                borderColor: accentColor,
                backgroundColor: accentColor,
                boxShadow: `0 0 16px -2px ${accentColor}`,
              }
            : undefined
        }
        className={cn(
          'flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-all duration-200',
          checked
            ? 'text-white'
            : 'border-[var(--border-hover)] bg-white/[0.04] text-transparent hover:border-[var(--primary)] hover:bg-white/[0.08]'
        )}
      >
        <motion.span
          initial={false}
          animate={{ scale: checked ? [0.6, 1.25, 1] : 0, opacity: checked ? 1 : 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        >
          <Check className="h-4 w-4 stroke-[3]" />
        </motion.span>
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      whileTap={{ scale: 0.94 }}
      aria-pressed={checked}
      className={cn(
        'inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-200',
        checked
          ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-300 shadow-[0_0_24px_-6px_rgba(16,185,129,0.5)]'
          : 'border-[var(--border-color)] bg-white/[0.03] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
      )}
    >
      <motion.span
        animate={{ scale: checked ? [1, 1.28, 1] : 1 }}
        transition={{ duration: 0.25 }}
        className={cn(
          'flex h-4 w-4 items-center justify-center rounded border transition-colors',
          checked
            ? 'border-emerald-400 bg-emerald-500 text-white shadow-[0_0_10px_rgba(16,185,129,0.6)]'
            : 'border-gray-500/60 bg-gray-500/10 text-transparent'
        )}
      >
        <motion.span
          initial={false}
          animate={{ scale: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
          transition={{ duration: 0.16 }}
        >
          <Check className="h-3 w-3 stroke-[3]" />
        </motion.span>
      </motion.span>
      <span>{checked ? 'Completed' : label}</span>
    </motion.button>
  );
}
