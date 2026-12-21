'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Building2,
  BookOpen,
  FileText,
  ArrowRight,
  X,
  Command,
} from 'lucide-react';
import type { SearchItem } from '@/data/schema';
import {
  buildSearchIndex,
  searchItems,
  groupSearchResults,
} from '@/lib/search';
import { useSearch } from './SearchProvider';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';
import { cn } from '@/lib/utils';

interface CommandPaletteProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export function CommandPalette({
  isOpen: propIsOpen,
  onClose: propOnClose,
}: CommandPaletteProps) {
  const router = useRouter();
  const searchContext = useSearch();
  const { isAtmospheric, setVisualTheme, cycleBackdrop } = useVisualTheme();
  const [internalOpen, setInternalOpen] = useState(false);

  const isControlled = propIsOpen !== undefined;
  const isOpen = isControlled ? propIsOpen : internalOpen;

  const openPalette = () => {
    if (isControlled) {
      searchContext.open();
    } else {
      setInternalOpen(true);
    }
  };

  const closePalette = () => {
    if (propOnClose) {
      propOnClose();
    } else if (isControlled) {
      searchContext.close();
    } else {
      setInternalOpen(false);
    }
  };

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const searchIndex = useMemo<SearchItem[]>(() => buildSearchIndex(), []);

  const results = useMemo<SearchItem[]>(
    () => searchItems(query, searchIndex),
    [query, searchIndex]
  );

  const grouped = useMemo(() => groupSearchResults(results), [results]);

  const orderedResults = useMemo(
    () => [...grouped.departments, ...grouped.subjects, ...grouped.topics],
    [grouped]
  );

  // Global keyboard shortcuts: Ctrl+K / Cmd+K and Escape
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          closePalette();
        } else {
          openPalette();
        }
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        closePalette();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  });

  // Focus input and reset query on open/close
  useEffect(() => {
    if (isOpen) {
      setActiveIndex(0);
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => clearTimeout(timer);
    } else {
      setQuery('');
      setActiveIndex(0);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const navigateToItem = (item: SearchItem) => {
    router.push(item.path);
    closePalette();
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (orderedResults.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % orderedResults.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        prev === 0 ? orderedResults.length - 1 : prev - 1
      );
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = orderedResults[activeIndex];
      if (target) {
        navigateToItem(target);
      }
    }
  };

  const renderIcon = (type: SearchItem['type']) => {
    switch (type) {
      case 'department':
        return <Building2 className="h-4 w-4 text-purple-400" />;
      case 'subject':
        return <BookOpen className="h-4 w-4 text-indigo-400" />;
      case 'topic':
        return <FileText className="h-4 w-4 text-cyan-400" />;
    }
  };

  const renderGroup = (
    heading: string,
    items: SearchItem[],
    startOffset: number
  ) => {
    if (items.length === 0) return null;

    return (
      <div className="mb-3 last:mb-0">
        <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
          {heading}
        </div>
        <div className="space-y-1">
          {items.map((item, idx) => {
            const globalIdx = startOffset + idx;
            const isSelected = globalIdx === activeIndex;

            return (
              <button
                key={`${item.type}-${item.path}-${item.title}`}
                type="button"
                onMouseEnter={() => setActiveIndex(globalIdx)}
                onClick={() => navigateToItem(item)}
                className={cn(
                  'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-all',
                  isSelected
                    ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/35'
                    : 'border border-transparent hover:bg-white/[0.04]'
                )}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-color)] bg-white/[0.04]">
                    {renderIcon(item.type)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </p>
                      {item.code && (
                        <span className="shrink-0 rounded bg-indigo-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-300">
                          {item.code}
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs text-[var(--text-secondary)]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className={cn(
                    'h-4 w-4 shrink-0 transition-opacity',
                    isSelected
                      ? 'text-indigo-300 opacity-100'
                      : 'text-[var(--text-tertiary)] opacity-0'
                  )}
                />
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={closePalette}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Global Curriculum Search"
            className={cn(
              'glass-card w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 shadow-[0_24px_80px_-12px_rgba(0,0,0,0.85)]',
              isAtmospheric ? 'bg-[rgba(10,16,20,0.88)]' : 'bg-[#111118]/90'
            )}
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[var(--border-color)] px-4 py-3.5">
              <Search className="h-5 w-5 shrink-0 text-indigo-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Search departments, subject codes (e.g. CSL201), or topics..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="rounded-lg p-1 text-[var(--text-tertiary)] hover:bg-white/10 hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
              <button
                type="button"
                onClick={closePalette}
                className="rounded-md border border-[var(--border-color)] bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                ESC
              </button>
            </div>

            {/* Results Body */}
            <div className="max-h-[58vh] overflow-y-auto p-3">
              {!query.trim() ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-400">
                    <Command className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-medium text-[var(--text-secondary)]">
                    Start typing to search across all subjects and topics...
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-tertiary)]">
                    Try &quot;Data Structures&quot;, &quot;CSE&quot;, or &quot;Signals&quot;
                  </p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setVisualTheme(isAtmospheric ? 'spatial-3d' : 'atmospheric-glass');
                        closePalette();
                      }}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-white/15 transition-colors"
                    >
                      Switch to {isAtmospheric ? 'Spatial 3D' : 'Atmospheric Glass'}
                    </button>
                    {isAtmospheric && (
                      <button
                        type="button"
                        onClick={() => {
                          cycleBackdrop();
                          closePalette();
                        }}
                        className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-amber-300 hover:bg-white/15 transition-colors"
                      >
                        Next VNIT Campus Backdrop
                      </button>
                    )}
                  </div>
                </div>
              ) : orderedResults.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm font-medium text-[var(--text-secondary)]">
                    No matching results for &quot;{query}&quot;
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-tertiary)]">
                    Check your spelling or try a subject code or topic keyword.
                  </p>
                </div>
              ) : (
                <div>
                  {renderGroup('Departments', grouped.departments, 0)}
                  {renderGroup(
                    'Subjects',
                    grouped.subjects,
                    grouped.departments.length
                  )}
                  {renderGroup(
                    'Topics',
                    grouped.topics,
                    grouped.departments.length + grouped.subjects.length
                  )}
                </div>
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[var(--border-color)] bg-white/[0.02] px-4 py-2.5 text-[11px] text-[var(--text-tertiary)]">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>ESC Close</span>
              </div>
              <span>{orderedResults.length} results</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
