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
  label?: string;
}

export function TopicCheckbox({
  topicId,
  label = 'Mark Complete',
}: TopicCheckboxProps) {
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setChecked(isTopicCompleted(topicId));
    return subscribeProgress(() => {
      setChecked(isTopicCompleted(topicId));
    });
  }, [topicId]);

  const handleToggle = () => {
    const next = toggleTopicCompleted(topicId);
    setChecked(next);
  };

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      whileTap={{ scale: 0.95 }}
      aria-pressed={checked}
      className={cn(
        'inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all duration-200',
        checked
          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300 shadow-[0_0_20px_-6px_rgba(16,185,129,0.45)]'
          : 'border-[var(--border-color)] bg-white/[0.03] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
      )}
    >
      <motion.span
        animate={{ scale: checked ? [1, 1.2, 1] : 1 }}
        transition={{ duration: 0.22 }}
        className={cn(
          'flex h-4 w-4 items-center justify-center rounded border transition-colors',
          checked
            ? 'border-emerald-400 bg-emerald-500 text-white'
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
