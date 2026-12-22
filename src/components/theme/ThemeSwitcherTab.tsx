'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Sparkles } from 'lucide-react';
import { useVisualTheme, type VisualTheme } from './VisualThemeContext';
import { cn } from '@/lib/utils';

const THEME_OPTIONS: Array<{
  id: VisualTheme;
  label: string;
  shortLabel: string;
  icon: typeof Sparkles;
}> = [
  {
    id: 'spatial-3d',
    label: 'Spatial 3D',
    shortLabel: '3D',
    icon: Sparkles,
  },
  {
    id: 'atmospheric-glass',
    label: 'Atmospheric Glass',
    shortLabel: 'Glass',
    icon: Layers,
  },
];

export function ThemeSwitcherTab({ className }: { className?: string }) {
  const { visualTheme, setVisualTheme, isAtmospheric } = useVisualTheme();

  return (
    <div
      role="tablist"
      aria-label="Theme Switcher"
      className={cn(
        'relative inline-flex items-center gap-0.5 rounded-full p-1 transition-all',
        isAtmospheric
          ? 'border border-white/15 bg-black/45 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]'
          : 'border border-[var(--border-color)] bg-bg-secondary/80 backdrop-blur-xl',
        className
      )}
    >
      {THEME_OPTIONS.map((opt) => {
        const isActive = visualTheme === opt.id;
        const Icon = opt.icon;

        return (
          <button
            key={opt.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => setVisualTheme(opt.id)}
            className={cn(
              'relative z-10 inline-flex items-center gap-1 sm:gap-1.5 rounded-full px-2 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap',
              isActive
                ? isAtmospheric
                  ? 'text-slate-950'
                  : 'text-white'
                : isAtmospheric
                ? 'text-white/70 hover:text-white'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            {isActive && (
              <motion.span
                layoutId="visual-theme-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className={cn(
                  'absolute inset-0 -z-10 rounded-full',
                  isAtmospheric
                    ? 'bg-white shadow-[0_2px_12px_rgba(255,255,255,0.3)]'
                    : 'bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-[0_2px_14px_rgba(var(--primary-rgb),0.45)]'
                )}
              />
            )}
            <Icon className="h-3 w-3 shrink-0" />
            <span className="hidden sm:inline">{opt.label}</span>
            <span className="sm:hidden">{opt.shortLabel}</span>
          </button>
        );
      })}
    </div>
  );
}
