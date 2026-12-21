'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Eye } from 'lucide-react';
import { useSpatial } from './SpatialContext';
import { cn } from '@/lib/utils';

export function AutoColorDriftToggle({ className }: { className?: string }) {
  const { autoColorDrift, setAutoColorDrift, activePalette } = useSpatial();

  return (
    <button
      type="button"
      onClick={() => setAutoColorDrift(!autoColorDrift)}
      aria-pressed={autoColorDrift}
      title="Cycle ambient aurora and particle colors across cosmic palettes"
      className={cn(
        'inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold backdrop-blur-xl transition-all duration-200',
        autoColorDrift
          ? 'border-[var(--primary)]/40 bg-white/[0.06] text-[var(--text-primary)] shadow-[0_0_24px_-8px_rgba(var(--primary-rgb),0.55)]'
          : 'border-[var(--border-color)] bg-[var(--bg-glass)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
        className
      )}
    >
      <motion.span
        animate={autoColorDrift ? { rotate: [0, 15, -15, 0] } : { rotate: 0 }}
        transition={{ duration: 2.4, repeat: autoColorDrift ? Infinity : 0, ease: 'easeInOut' }}
        className="inline-flex"
        style={{ color: autoColorDrift ? activePalette.primary : undefined }}
      >
        <Sparkles className="h-3.5 w-3.5" />
      </motion.span>
      <span>Auto Color Drift</span>
      <span
        className={cn(
          'rounded-full px-1.5 py-0.5 text-[10px] font-mono uppercase',
          autoColorDrift
            ? 'bg-[var(--primary)]/20 text-[var(--text-primary)]'
            : 'bg-white/[0.06] text-[var(--text-tertiary)]'
        )}
      >
        {autoColorDrift ? 'On' : 'Off'}
      </span>
    </button>
  );
}

export function ReadingFocusToggle({ className }: { className?: string }) {
  const { readingFocusMode, setReadingFocusMode } = useSpatial();

  return (
    <button
      type="button"
      onClick={() => setReadingFocusMode(!readingFocusMode)}
      aria-pressed={readingFocusMode}
      title="Calm and dim 3D aurora background motion while studying"
      className={cn(
        'inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold backdrop-blur-xl transition-all duration-200',
        readingFocusMode
          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300 shadow-[0_0_20px_-6px_rgba(16,185,129,0.4)]'
          : 'border-[var(--border-color)] bg-white/[0.03] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]',
        className
      )}
    >
      <Eye className="h-3.5 w-3.5" />
      <span>Reading Focus</span>
      <span
        className={cn(
          'rounded-full px-1.5 py-0.5 text-[10px] font-mono uppercase',
          readingFocusMode
            ? 'bg-emerald-500/25 text-emerald-200'
            : 'bg-white/[0.06] text-[var(--text-tertiary)]'
        )}
      >
        {readingFocusMode ? 'Calm' : 'Off'}
      </span>
    </button>
  );
}
