'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { StickyNote, Plus, Trash2, Clock, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface VideoNote {
  timestamp: string;
  text: string;
  createdAt: string;
}

interface VideoNotesProps {
  topicId: string;
}

function parseTimestampToSeconds(ts: string): number {
  const parts = ts
    .trim()
    .split(':')
    .map((p) => Number.parseInt(p, 10));

  if (parts.some((n) => Number.isNaN(n))) return Number.MAX_SAFE_INTEGER;
  if (parts.length === 1) return parts[0];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return Number.MAX_SAFE_INTEGER;
}

export function VideoNotes({ topicId }: VideoNotesProps) {
  const storageKey = `vnit-hub-notes-${topicId}`;
  const [notes, setNotes] = useState<VideoNote[]>([]);
  const [timestamp, setTimestamp] = useState('');
  const [text, setText] = useState('');
  const [isOpen, setIsOpen] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as VideoNote[];
        if (Array.isArray(parsed)) {
          setNotes(parsed);
        }
      } else {
        setNotes([]);
      }
    } catch {
      setNotes([]);
    } finally {
      setHydrated(true);
    }
  }, [storageKey]);

  const persistNotes = (nextNotes: VideoNote[]) => {
    setNotes(nextNotes);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextNotes));
    } catch (error) {
      console.warn('Failed to persist video notes:', error);
    }
  };

  const handleAddNote = (e: FormEvent) => {
    e.preventDefault();
    const trimmedText = text.trim();
    if (!trimmedText) return;

    const cleanTimestamp = timestamp.trim() || '00:00';
    const newNote: VideoNote = {
      timestamp: cleanTimestamp,
      text: trimmedText,
      createdAt: new Date().toISOString(),
    };

    const updated = [...notes, newNote].sort(
      (a, b) =>
        parseTimestampToSeconds(a.timestamp) - parseTimestampToSeconds(b.timestamp)
    );
    persistNotes(updated);
    setTimestamp('');
    setText('');
  };

  const handleDeleteNote = (createdAt: string, index: number) => {
    const updated = notes.filter(
      (n, idx) => !(n.createdAt === createdAt && idx === index)
    );
    persistNotes(updated);
  };

  const sortedNotes = [...notes].sort(
    (a, b) =>
      parseTimestampToSeconds(a.timestamp) - parseTimestampToSeconds(b.timestamp)
  );

  return (
    <section className="glass-card rounded-2xl">
      {/* Collapsible Header */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors hover:bg-white/[0.02]"
      >
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/15 text-cyan-400">
            <StickyNote className="h-4 w-4" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-[var(--text-primary)]">
              Personal Video Notes
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              {hydrated ? `${notes.length} timestamped ${notes.length === 1 ? 'note' : 'notes'}` : 'Loading notes...'}
            </p>
          </div>
        </div>

        <ChevronDown
          className={cn(
            'h-4 w-4 text-[var(--text-secondary)] transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="space-y-4 border-t border-[var(--border-color)] p-5">
              {/* Add Note Form */}
              <form
                onSubmit={handleAddNote}
                className="flex flex-col gap-3 sm:flex-row sm:items-start"
              >
                <div className="relative sm:w-32">
                  <Clock className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-tertiary)]" />
                  <input
                    type="text"
                    value={timestamp}
                    onChange={(e) => setTimestamp(e.target.value)}
                    placeholder="00:00"
                    aria-label="Timestamp"
                    className="w-full rounded-xl border border-[var(--border-color)] bg-white/[0.03] py-2.5 pl-8 pr-3 font-mono text-xs text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-indigo-500/50 focus:outline-none"
                  />
                </div>

                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Jot down key takeaways, formulas, or doubts..."
                  rows={2}
                  aria-label="Note text"
                  className="flex-1 resize-none rounded-xl border border-[var(--border-color)] bg-white/[0.03] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:border-indigo-500/50 focus:outline-none"
                />

                <button
                  type="submit"
                  disabled={!text.trim()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:self-stretch"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Note</span>
                </button>
              </form>

              {/* Notes List */}
              {sortedNotes.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[var(--border-color)] py-6 text-center">
                  <p className="text-sm text-[var(--text-secondary)]">
                    No notes yet. Add your first note while watching!
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {sortedNotes.map((note, idx) => (
                    <div
                      key={`${note.createdAt}-${idx}`}
                      className="group flex items-start justify-between gap-3 rounded-xl border border-[var(--border-color)] bg-white/[0.02] p-3.5 transition-colors hover:border-[var(--border-hover)]"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex shrink-0 items-center rounded-md border border-indigo-500/30 bg-indigo-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-300">
                          {note.timestamp}
                        </span>
                        <p className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-primary)]/90">
                          {note.text}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteNote(note.createdAt, idx)}
                        aria-label="Delete note"
                        className="shrink-0 rounded-lg p-1.5 text-[var(--text-tertiary)] transition-colors hover:bg-red-500/15 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
