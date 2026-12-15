'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface CollapsibleProps {
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  subtitle?: string;
  icon?: React.ReactNode;
  badge?: React.ReactNode;
  className?: string;
  headerClassName?: string;
  contentClassName?: string;
  onOpenChange?: (open: boolean) => void;
}

export function Collapsible({
  title,
  children,
  defaultOpen = false,
  subtitle,
  icon,
  badge,
  className,
  headerClassName,
  contentClassName,
  onOpenChange,
}: CollapsibleProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const toggle = () => {
    const next = !isOpen;
    setIsOpen(next);
    onOpenChange?.(next);
  };

  return (
    <div
      className={cn(
        'glass-card transition-colors duration-200',
        isOpen && 'border-indigo-500/30',
        className
      )}
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        className={cn(
          'flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.02]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-500/60',
          headerClassName
        )}
      >
        <div className="flex min-w-0 items-center gap-3">
          {icon && (
            <span className="shrink-0 text-indigo-400">{icon}</span>
          )}
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
              {title}
            </div>
            {subtitle && (
              <p className="mt-0.5 text-xs text-[var(--text-secondary)] truncate">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          {badge}
          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="inline-flex text-[var(--text-secondary)]"
          >
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </motion.span>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="collapsible-content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div
              className={cn(
                'border-t border-[var(--border-color)] px-4 py-3.5 text-sm text-[var(--text-secondary)]',
                contentClassName
              )}
            >
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Collapsible;
