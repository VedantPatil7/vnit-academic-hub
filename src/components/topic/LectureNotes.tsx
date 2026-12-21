'use client';

import { useState, type ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';
import { BookOpen, Copy, Check, Download, Loader2 } from 'lucide-react';
import { exportToPDF } from '@/lib/pdf-export';
import { cn } from '@/lib/utils';

interface LectureNotesProps {
  content: string;
  subjectCode?: string;
}

function CodeBlock({
  className,
  children,
}: {
  className?: string;
  children?: ReactNode;
}) {
  const [copied, setCopied] = useState(false);
  const codeText = String(children ?? '').replace(/\n$/, '');
  const match = /language-(\w+)/.exec(className || '');
  const language = match ? match[1] : 'code';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard might be unavailable in restricted contexts
    }
  };

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-[var(--border-color)] bg-[#0c0c14]">
      <div className="flex items-center justify-between border-b border-[var(--border-color)] bg-white/[0.03] px-3.5 py-2">
        <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
          {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-white/10 hover:text-[var(--text-primary)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="!my-0 !rounded-none !border-0 !bg-transparent p-4 overflow-x-auto">
        <code className={cn('font-mono text-sm leading-relaxed text-indigo-100', className)}>
          {codeText}
        </code>
      </pre>
    </div>
  );
}

const markdownComponents: Components = {
  h1: ({ children }) => (
    <h1 className="mb-4 mt-6 first:mt-0 text-2xl font-bold tracking-tight gradient-text">
      {children}
    </h1>
  ),
  h2: ({ children }) => (
    <h2 className="mb-3 mt-6 first:mt-0 flex items-center gap-2 border-b border-[var(--border-color)] pb-2 text-lg font-bold text-[var(--text-primary)]">
      <span className="inline-block h-4 w-1 rounded-full bg-gradient-to-b from-indigo-500 to-purple-500" />
      <span>{children}</span>
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mb-2 mt-4 text-base font-semibold text-indigo-700 dark:text-indigo-300">
      {children}
    </h3>
  ),
  h4: ({ children }) => (
    <h4 className="mb-1.5 mt-3 text-sm font-semibold text-purple-700 dark:text-purple-300">
      {children}
    </h4>
  ),
  p: ({ children }) => (
    <p className="mb-3.5 text-sm leading-7 text-[var(--text-primary)]/90">
      {children}
    </p>
  ),
  ul: ({ children }) => (
    <ul className="mb-4 ml-5 list-disc space-y-1.5 text-sm leading-7 text-[var(--text-primary)]/90 marker:text-indigo-400">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mb-4 ml-5 list-decimal space-y-1.5 text-sm leading-7 text-[var(--text-primary)]/90 marker:font-semibold marker:text-purple-400">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  blockquote: ({ children }) => (
    <blockquote className="my-4 rounded-r-xl border-l-4 border-indigo-500 bg-indigo-500/10 px-4 py-3 text-sm italic text-[var(--text-primary)]/90">
      {children}
    </blockquote>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-[var(--text-primary)]">{children}</strong>
  ),
  hr: () => <hr className="my-6 border-[var(--border-color)]" />,
  table: ({ children }) => (
    <div className="my-4 overflow-x-auto rounded-xl border border-[var(--border-color)]">
      <table className="w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  th: ({ children }) => (
    <th className="border-b border-[var(--border-color)] bg-white/[0.04] px-3.5 py-2.5 font-semibold text-[var(--text-primary)]">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-[var(--border-color)] px-3.5 py-2 text-[var(--text-secondary)]">
      {children}
    </td>
  ),
  code: ({ className, children, ...props }) => {
    const isBlock = Boolean(className?.includes('language-')) || String(children).includes('\n');
    if (isBlock) {
      return <CodeBlock className={className}>{children}</CodeBlock>;
    }
    return (
      <code
        {...props}
        className="rounded-md border border-indigo-500/20 bg-indigo-500/10 px-1.5 py-0.5 font-mono text-[13px] text-indigo-700 dark:text-indigo-300"
      >
        {children}
      </code>
    );
  },
  pre: ({ children }) => <>{children}</>,
};

export function LectureNotes({ content, subjectCode }: LectureNotesProps) {
  const [isExporting, setIsExporting] = useState(false);
  const exportElementId = `lecture-notes-pdf-${subjectCode || 'topic'}`;

  const handleDownload = async () => {
    if (isExporting) return;
    setIsExporting(true);
    try {
      const filename = subjectCode
        ? `${subjectCode.toLowerCase()}-lecture-notes.pdf`
        : 'lecture-notes.pdf';
      await exportToPDF(exportElementId, filename);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <section className="glass-card reading-surface flex h-full flex-col rounded-2xl p-5 sm:p-6">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-[var(--border-color)] pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-indigo-400">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              Lecture Notes
            </h2>
            {subjectCode && (
              <p className="text-xs font-medium text-[var(--text-secondary)]">
                {subjectCode} • VNIT Study Material
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Scrollable markdown content */}
      <div
        id={exportElementId}
        className="flex-1 max-h-[680px] overflow-y-auto pr-2 space-y-1"
      >
        <ReactMarkdown
          remarkPlugins={[remarkMath]}
          rehypePlugins={[rehypeKatex]}
          components={markdownComponents}
        >
          {content}
        </ReactMarkdown>
      </div>

      {/* Bottom download button */}
      <div className="mt-4 border-t border-[var(--border-color)] pt-4">
        <button
          type="button"
          onClick={handleDownload}
          disabled={isExporting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-500/30 bg-gradient-to-r from-indigo-500/15 to-purple-500/15 px-4 py-2.5 text-sm font-semibold text-indigo-300 transition-all hover:border-indigo-400/50 hover:from-indigo-500/25 hover:to-purple-500/25 disabled:opacity-60"
        >
          {isExporting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Exporting PDF...</span>
            </>
          ) : (
            <>
              <Download className="h-4 w-4" />
              <span>Download Notes</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
