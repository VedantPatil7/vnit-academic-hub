'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import {
  FileCheck2,
  Check,
  Download,
  ChevronDown,
  Loader2,
  Sparkles,
} from 'lucide-react';
import type { Difficulty, Question } from '@/data/schema';
import { cn, getDifficultyColor } from '@/lib/utils';
import {
  getSolvedQuestions,
  toggleQuestionSolved,
  subscribeProgress,
} from '@/lib/progress';
import { exportToPDF } from '@/lib/pdf-export';
import { ExamTags } from './ExamTags';

interface ProblemSheetProps {
  questions: Question[];
  topicId: string;
}

type FilterOption = 'All' | Difficulty;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Easy', 'Medium', 'Exam-Level'];

export function ProblemSheet({ questions, topicId }: ProblemSheetProps) {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [expanded, setExpanded] = useState<
    Record<number, { hint: boolean; solution: boolean }>
  >({});
  const [solvedIds, setSolvedIds] = useState<number[]>([]);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    setSolvedIds(getSolvedQuestions(topicId));
    return subscribeProgress(() => {
      setSolvedIds(getSolvedQuestions(topicId));
    });
  }, [topicId]);

  const toggleExpand = (questionId: number, field: 'hint' | 'solution') => {
    setExpanded((prev) => {
      const current = prev[questionId] ?? { hint: false, solution: false };
      return {
        ...prev,
        [questionId]: {
          ...current,
          [field]: !current[field],
        },
      };
    });
  };

  const handleToggleSolved = (questionId: number) => {
    const updated = toggleQuestionSolved(topicId, questionId);
    setSolvedIds(updated);
  };

  const filteredQuestions =
    filter === 'All'
      ? questions
      : questions.filter((q) => q.difficulty === filter);

  const solvedCount = questions.filter((q) => solvedIds.includes(q.id)).length;
  const exportElementId = `problem-sheet-pdf-${topicId}`;

  const handleDownload = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      await exportToPDF(exportElementId, `${topicId}-problem-sheet.pdf`);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section className="glass-card reading-surface flex h-full flex-col rounded-2xl p-5 sm:p-6">
      {/* Header */}
      <div className="mb-4 space-y-3 border-b border-[var(--border-color)] pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-500/30 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 text-purple-400">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[var(--text-primary)]">
                Practice Problems
              </h2>
              <p className="text-xs font-medium text-[var(--text-secondary)]">
                {questions.length} problems • {solvedCount}/{questions.length} solved
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-400">
            <Sparkles className="h-3 w-3" />
            {questions.length > 0
              ? `${Math.round((solvedCount / questions.length) * 100)}%`
              : '0%'}
          </span>
        </div>

        {/* Difficulty Filter Tabs */}
        <div className="flex flex-wrap gap-1.5">
          {FILTER_OPTIONS.map((option) => {
            const count =
              option === 'All'
                ? questions.length
                : questions.filter((q) => q.difficulty === option).length;
            const isActive = filter === option;

            return (
              <button
                key={option}
                type="button"
                onClick={() => setFilter(option)}
                className={cn(
                  'rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all',
                  isActive
                    ? 'border-indigo-500/40 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-700 dark:text-indigo-300'
                    : 'border-[var(--border-color)] bg-white/[0.02] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
                )}
              >
                {option}{' '}
                <span className="ml-0.5 text-[11px] opacity-75">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Question List */}
      <div
        id={exportElementId}
        className="flex-1 max-h-[680px] space-y-4 overflow-y-auto pr-2"
      >
        {filteredQuestions.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[var(--border-color)] py-12 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              No {filter.toLowerCase()} problems in this sheet.
            </p>
          </div>
        ) : (
          filteredQuestions.map((question, idx) => {
            const state = expanded[question.id] ?? {
              hint: false,
              solution: false,
            };
            const isSolved = solvedIds.includes(question.id);

            return (
              <motion.div
                key={question.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  'rounded-xl border p-4 transition-colors',
                  isSolved
                    ? 'border-emerald-500/30 bg-emerald-500/[0.04]'
                    : 'border-[var(--border-color)] bg-white/[0.02]'
                )}
              >
                {/* Card Top Bar */}
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex h-6 min-w-[24px] items-center justify-center rounded-md bg-indigo-500/15 px-1.5 text-xs font-bold text-indigo-300">
                      Q{idx + 1}
                    </span>
                    <span
                      className={cn(
                        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                        getDifficultyColor(question.difficulty)
                      )}
                    >
                      {question.difficulty}
                    </span>
                    {question.examTag && <ExamTags tags={[question.examTag]} />}
                  </div>

                  {/* Solved Checkbox */}
                  <button
                    type="button"
                    onClick={() => handleToggleSolved(question.id)}
                    aria-pressed={isSolved}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition-all',
                      isSolved
                        ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                        : 'border-[var(--border-color)] bg-white/[0.03] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
                    )}
                  >
                    <span
                      className={cn(
                        'flex h-4 w-4 items-center justify-center rounded border transition-colors',
                        isSolved
                          ? 'border-emerald-400 bg-emerald-500 text-white'
                          : 'border-[var(--text-tertiary)] bg-transparent'
                      )}
                    >
                      {isSolved && <Check className="h-3 w-3 stroke-[3]" />}
                    </span>
                    <span>{isSolved ? 'Solved' : 'Mark Solved'}</span>
                  </button>
                </div>

                {/* Question Text */}
                <div className="prose-sm text-sm leading-relaxed text-[var(--text-primary)]/95">
                  <ReactMarkdown
                    remarkPlugins={[remarkMath]}
                    rehypePlugins={[rehypeKatex]}
                    components={{
                      p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
                      code: ({ children }) => (
                        <code className="rounded bg-indigo-500/10 px-1.5 py-0.5 font-mono text-xs text-indigo-300">
                          {children}
                        </code>
                      ),
                    }}
                  >
                    {question.text}
                  </ReactMarkdown>
                </div>

                {/* Action Toggles */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {question.hint && (
                    <button
                      type="button"
                      onClick={() => toggleExpand(question.id, 'hint')}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all',
                        state.hint
                          ? 'border-amber-500/40 bg-amber-500/15 text-amber-300'
                          : 'border-[var(--border-color)] bg-white/[0.03] text-[var(--text-secondary)] hover:border-amber-500/30 hover:text-amber-300'
                      )}
                    >
                      <span>💡 Hint</span>
                      <ChevronDown
                        className={cn(
                          'h-3.5 w-3.5 transition-transform duration-200',
                          state.hint && 'rotate-180'
                        )}
                      />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleExpand(question.id, 'solution')}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all',
                      state.solution
                        ? 'border-indigo-500/40 bg-indigo-500/15 text-indigo-300'
                        : 'border-[var(--border-color)] bg-white/[0.03] text-[var(--text-secondary)] hover:border-indigo-500/30 hover:text-indigo-300'
                    )}
                  >
                    <span>📝 Solution</span>
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        state.solution && 'rotate-180'
                      )}
                    />
                  </button>
                </div>

                {/* Collapsible Hint */}
                <AnimatePresence initial={false}>
                  {question.hint && state.hint && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.08] p-3 text-xs leading-relaxed text-amber-950 dark:text-amber-100/90">
                        <p className="mb-1 font-semibold text-amber-700 dark:text-amber-300">Hint</p>
                        <ReactMarkdown
                          remarkPlugins={[remarkMath]}
                          rehypePlugins={[rehypeKatex]}
                        >
                          {question.hint}
                        </ReactMarkdown>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Collapsible Solution */}
                <AnimatePresence initial={false}>
                  {state.solution && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 rounded-xl border border-indigo-500/25 bg-indigo-500/[0.07] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]/95">
                        <p className="mb-1.5 font-semibold text-indigo-700 dark:text-indigo-300">
                          Step-by-Step Solution
                        </p>
                        <ReactMarkdown
                          remarkPlugins={[remarkMath]}
                          rehypePlugins={[rehypeKatex]}
                          components={{
                            p: ({ children }) => (
                              <p className="mb-2 last:mb-0">{children}</p>
                            ),
                            ol: ({ children }) => (
                              <ol className="ml-4 list-decimal space-y-1">{children}</ol>
                            ),
                            ul: ({ children }) => (
                              <ul className="ml-4 list-disc space-y-1">{children}</ul>
                            ),
                            code: ({ children }) => (
                              <code className="rounded bg-black/30 px-1 py-0.5 font-mono text-[11px] text-indigo-200">
                                {children}
                              </code>
                            ),
                          }}
                        >
                          {question.solution}
                        </ReactMarkdown>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })
        )}
      </div>

      {/* Download Problem Sheet */}
      <div className="mt-4 border-t border-[var(--border-color)] pt-4">
        <button
          type="button"
          onClick={handleDownload}
          disabled={isExporting || questions.length === 0}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-purple-500/30 bg-gradient-to-r from-purple-500/15 to-indigo-500/15 px-4 py-2.5 text-sm font-semibold text-purple-300 transition-all hover:border-purple-400/50 hover:from-purple-500/25 hover:to-indigo-500/25 disabled:opacity-60"
        >
          {isExporting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Exporting PDF...</span>
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              <span>Download Problem Sheet</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
