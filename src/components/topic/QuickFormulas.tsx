'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { ChevronDown } from 'lucide-react';

interface QuickFormulasProps {
  content?: string;
}

export function QuickFormulas({ content }: QuickFormulasProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!content || !content.trim()) {
    return null;
  }

  return (
    <section className="glass-card reading-surface relative overflow-hidden rounded-2xl">
      {/* 3px gradient left accent */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 top-0 w-[3px] bg-gradient-to-b from-indigo-500 to-purple-500"
      />

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 px-6 py-4 text-left transition-colors hover:bg-white/[0.02]"
      >
        <span className="text-base font-bold text-[var(--text-primary)]">
          📋 Quick Formulas / Cheat Sheet
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-color)] bg-white/[0.03] text-[var(--text-secondary)]"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="border-t border-[var(--border-color)] px-6 py-5 text-sm leading-7 text-[var(--text-primary)]/90">
              <ReactMarkdown
                remarkPlugins={[remarkMath]}
                rehypePlugins={[rehypeKatex]}
                components={{
                  h1: ({ children }) => (
                    <h3 className="mb-2 mt-4 first:mt-0 text-base font-bold gradient-text">
                      {children}
                    </h3>
                  ),
                  h2: ({ children }) => (
                    <h4 className="mb-2 mt-4 first:mt-0 text-sm font-bold text-indigo-300">
                      {children}
                    </h4>
                  ),
                  h3: ({ children }) => (
                    <h5 className="mb-1.5 mt-3 first:mt-0 text-sm font-semibold text-purple-300">
                      {children}
                    </h5>
                  ),
                  p: ({ children }) => <p className="mb-2.5 last:mb-0">{children}</p>,
                  ul: ({ children }) => (
                    <ul className="mb-3 ml-5 list-disc space-y-1.5 marker:text-indigo-400">
                      {children}
                    </ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="mb-3 ml-5 list-decimal space-y-1.5 marker:text-purple-400">
                      {children}
                    </ol>
                  ),
                  code: ({ children }) => (
                    <code className="rounded bg-indigo-500/10 px-1.5 py-0.5 font-mono text-xs text-indigo-300">
                      {children}
                    </code>
                  ),
                }}
              >
                {content}
              </ReactMarkdown>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
