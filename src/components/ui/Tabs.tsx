'use client';

import React, { useId } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  layoutId?: string;
  variant?: 'pill' | 'underline';
  className?: string;
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  layoutId,
  variant = 'pill',
  className,
}: TabsProps) {
  const generatedId = useId();
  const indicatorId = layoutId ?? `tabs-indicator-${generatedId}`;

  return (
    <div
      role="tablist"
      className={cn(
        'relative flex items-center gap-1 overflow-x-auto no-scrollbar',
        variant === 'pill'
          ? 'rounded-2xl border border-[var(--border-color)] bg-[var(--bg-glass)] p-1 backdrop-blur-xl'
          : 'border-b border-[var(--border-color)] gap-2',
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;

        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            disabled={tab.disabled}
            onClick={() => !tab.disabled && onChange(tab.id)}
            className={cn(
              'relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors duration-200 select-none',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60',
              'disabled:opacity-40 disabled:cursor-not-allowed',
              variant === 'pill'
                ? 'rounded-xl px-3.5 py-2 text-sm'
                : 'px-3 pb-3 pt-2 text-sm',
              isActive
                ? 'text-[var(--text-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            )}
          >
            {isActive && (
              <motion.span
                layoutId={indicatorId}
                transition={{
                  type: 'spring',
                  stiffness: 420,
                  damping: 32,
                }}
                className={cn(
                  'absolute inset-0 -z-10',
                  variant === 'pill'
                    ? 'rounded-xl bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-indigo-500/15 border border-indigo-500/30 shadow-[0_0_20px_-6px_rgba(99,102,241,0.45)]'
                    : 'top-auto bottom-0 h-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500'
                )}
              />
            )}

            {tab.icon && (
              <span
                className={cn(
                  'inline-flex shrink-0 transition-colors',
                  isActive ? 'text-indigo-400' : 'text-current'
                )}
              >
                {tab.icon}
              </span>
            )}

            <span>{tab.label}</span>

            {tab.badge !== undefined && (
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none',
                  isActive
                    ? 'bg-indigo-500/25 text-indigo-300'
                    : 'bg-white/[0.06] text-[var(--text-secondary)]'
                )}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export default Tabs;
