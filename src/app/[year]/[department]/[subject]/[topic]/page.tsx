'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Minimize2,
  Clock,
  Home,
  AlertCircle,
  BookOpen,
  FileCheck2,
} from 'lucide-react';
import { getSubject, getTopic } from '@/data/curriculum';
import { getDepartment } from '@/data/departments';
import { getAcademicYear } from '@/data/years';
import { VideoPlayer } from '@/components/topic/VideoPlayer';
import { VideoNotes } from '@/components/topic/VideoNotes';
import { LectureNotes } from '@/components/topic/LectureNotes';
import { ProblemSheet } from '@/components/topic/ProblemSheet';
import { QuickFormulas } from '@/components/topic/QuickFormulas';
import { ExamTags } from '@/components/topic/ExamTags';
import { TopicCheckbox } from '@/components/progress/TopicCheckbox';
import {
  getSemesterId,
  isTopicCompleted,
  setLastVisited,
  subscribeProgress,
} from '@/lib/progress';
import { cn, deslugify } from '@/lib/utils';
import { useSpatial } from '@/components/spatial/SpatialContext';
import { SectionEntrance, CascadeGroup, CascadeItem } from '@/components/spatial/SectionTransition';
import { ReadingFocusToggle } from '@/components/spatial/SpatialControls';
import { getSubjectPalette } from '@/lib/subject-palette';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';

export default function TopicWorkspacePage() {
  const params = useParams<{
    year: string;
    department: string;
    subject: string;
    topic: string;
  }>();

  const year = Array.isArray(params?.year) ? params.year[0] : params?.year ?? '';
  const department = Array.isArray(params?.department)
    ? params.department[0]
    : params?.department ?? '';
  const subject = Array.isArray(params?.subject)
    ? params.subject[0]
    : params?.subject ?? '';
  const topic = Array.isArray(params?.topic)
    ? params.topic[0]
    : params?.topic ?? '';

  const departmentId = year.startsWith('1st') ? 'common' : department;
  const subjectData = getSubject(departmentId, subject);
  const topicData = getTopic(departmentId, subject, topic);

  const yearMeta = getAcademicYear(year);
  const departmentMeta = getDepartment(department);
  const { isAtmospheric } = useVisualTheme();
  const { setActiveSubjectKey, setIsRecedingHub, triggerWarpBurst } = useSpatial();

  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [mobileTab, setMobileTab] = useState<'notes' | 'problems'>('notes');

  const semesterId = subjectData ? getSemesterId(subjectData.semesterNumber) : undefined;
  const rawPalette = getSubjectPalette(subjectData?.id);
  const palette = isAtmospheric
    ? { ...rawPalette, primary: '#F5A623', secondary: '#E2EEF5' }
    : rawPalette;

  // Lock subject signature palette while in Topic Workspace
  useEffect(() => {
    setIsRecedingHub(false);
    if (subjectData) {
      setActiveSubjectKey(subjectData.id);
    }
    return () => {
      setActiveSubjectKey(null);
    };
  }, [subjectData, setActiveSubjectKey, setIsRecedingHub]);

  // Sync completion state and last visited route
  useEffect(() => {
    if (!topicData || !subjectData) return;
    const semId = getSemesterId(subjectData.semesterNumber);
    setIsComplete(isTopicCompleted(topicData.id, semId, subjectData.id));
    setLastVisited(`/${year}/${department}/${subject}/${topic}`);
    return subscribeProgress(() => {
      setIsComplete(isTopicCompleted(topicData.id, semId, subjectData.id));
    });
  }, [topicData, subjectData, year, department, subject, topic]);

  // Escape exits theater mode
  useEffect(() => {
    if (!isTheaterMode) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsTheaterMode(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTheaterMode]);

  const { prevTopic, nextTopic } = useMemo(() => {
    if (!subjectData || !topicData) {
      return { prevTopic: undefined, nextTopic: undefined };
    }
    const ordered = [...subjectData.topics].sort((a, b) => a.order - b.order);
    const idx = ordered.findIndex((t) => t.id === topicData.id);
    return {
      prevTopic: idx > 0 ? ordered[idx - 1] : undefined,
      nextTopic: idx >= 0 && idx < ordered.length - 1 ? ordered[idx + 1] : undefined,
    };
  }, [subjectData, topicData]);

  if (!topicData || !subjectData) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16">
        <div className="glass-card w-full rounded-2xl p-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/15 text-red-400">
            <AlertCircle className="h-6 w-6" />
          </div>
          <h1 className="mb-2 text-2xl font-bold text-[var(--text-primary)]">
            Topic not found
          </h1>
          <p className="mb-6 text-sm text-[var(--text-secondary)]">
            The requested topic could not be located in the curriculum.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {subjectData ? (
              <Link
                href={`/${year}/${department}/${subject}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back to {subjectData.code}</span>
              </Link>
            ) : (
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                <Home className="h-4 w-4" />
                <span>Back to Home</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <SectionEntrance sectionKey={topicData.id}>
      <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Theater Mode Backdrop Overlay */}
        <AnimatePresence>
          {isTheaterMode && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsTheaterMode(false)}
              aria-label="Exit theater mode"
              className="fixed inset-0 z-40 cursor-pointer bg-black/85 backdrop-blur-sm"
            />
          )}
        </AnimatePresence>

        {/* 1. Top Bar: Breadcrumb + Exam Tags + Complete Checkbox + Reading Focus + Theater Toggle */}
        <header className="glass-card rounded-2xl p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--text-secondary)]"
              >
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text-primary)]"
                >
                  <Home className="h-3.5 w-3.5" />
                  <span>Home</span>
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[var(--text-tertiary)]" />
                <Link
                  href={`/${year}`}
                  className="transition-colors hover:text-[var(--text-primary)]"
                >
                  {yearMeta?.name ?? deslugify(year)}
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[var(--text-tertiary)]" />
                <Link
                  href={`/${year}/${department}`}
                  className="transition-colors hover:text-[var(--text-primary)]"
                >
                  {departmentMeta?.shortName ??
                    (department === 'common' ? 'Common' : deslugify(department))}
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[var(--text-tertiary)]" />
                <Link
                  href={`/${year}/${department}/${subject}`}
                  className="font-semibold transition-colors hover:opacity-80"
                  style={{ color: palette.primary }}
                >
                  {subjectData.code}
                </Link>
                <ChevronRight className="h-3.5 w-3.5 text-[var(--text-tertiary)]" />
                <span className="truncate font-semibold text-[var(--text-primary)]">
                  {topicData.title}
                </span>
              </nav>

              {/* Title + Meta */}
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                  {topicData.title}
                </h1>
                <ExamTags tags={topicData.examTags} />
                {topicData.estimatedTime && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border-color)] bg-white/[0.03] px-2.5 py-0.5 text-xs text-[var(--text-secondary)]">
                    <Clock className="h-3 w-3" style={{ color: palette.primary }} />
                    {topicData.estimatedTime} min
                  </span>
                )}
                {isComplete && (
                  <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    Completed
                  </span>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <TopicCheckbox
                topicId={topicData.id}
                semesterId={semesterId}
                subjectId={subjectData.id}
                label="Mark Complete"
              />

              {!isAtmospheric && <ReadingFocusToggle />}

              <button
                type="button"
                onClick={() => setIsTheaterMode((prev) => !prev)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all',
                  isTheaterMode
                    ? 'border-indigo-400/50 bg-indigo-500/25 text-indigo-200'
                    : 'border-[var(--border-color)] bg-white/[0.03] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]'
                )}
              >
                {isTheaterMode ? (
                  <>
                    <Minimize2 className="h-4 w-4" />
                    <span>Exit Theater</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-4 w-4" />
                    <span>Theater Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* 2. VideoPlayer (Full width; elevated to z-50 in Theater Mode) */}
        <div className={cn('relative transition-all', isTheaterMode && 'z-50')}>
          <VideoPlayer
            videos={topicData.videos}
            isTheater={isTheaterMode}
            onTheaterToggle={() => setIsTheaterMode((prev) => !prev)}
          />
        </div>

        {/* 3. VideoNotes (Collapsible, below video) */}
        <VideoNotes topicId={topicData.id} />

        {/* 4. Mobile Sliding-Pill Tab Switcher + Side-by-Side Split Section on Desktop */}
        <CascadeGroup className="space-y-4">
          <div
            role="tablist"
            aria-label="Workspace panels"
            className="relative grid grid-cols-2 gap-1.5 rounded-2xl border border-[var(--border-color)] bg-[var(--bg-secondary)] p-1.5 lg:hidden"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'notes'}
              onClick={() => setMobileTab('notes')}
              className={cn(
                'relative z-10 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors',
                mobileTab === 'notes'
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {mobileTab === 'notes' && (
                <motion.span
                  layoutId="mobile-workspace-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl border border-indigo-500/40 bg-gradient-to-r from-indigo-500/25 to-purple-500/25"
                />
              )}
              <BookOpen className="h-4 w-4" />
              <span>Lecture Notes</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileTab === 'problems'}
              onClick={() => setMobileTab('problems')}
              className={cn(
                'relative z-10 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors',
                mobileTab === 'problems'
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              )}
            >
              {mobileTab === 'problems' && (
                <motion.span
                  layoutId="mobile-workspace-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-xl border border-purple-500/40 bg-gradient-to-r from-purple-500/25 to-indigo-500/25"
                />
              )}
              <FileCheck2 className="h-4 w-4" />
              <span>Problems ({topicData.questions.length})</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <CascadeItem className={cn(mobileTab === 'notes' ? 'block' : 'hidden lg:block')}>
              <LectureNotes
                content={topicData.lectureNotes}
                subjectCode={subjectData.code}
              />
            </CascadeItem>
            <CascadeItem className={cn(mobileTab === 'problems' ? 'block' : 'hidden lg:block')}>
              <ProblemSheet
                questions={topicData.questions}
                topicId={topicData.id}
              />
            </CascadeItem>
          </div>
        </CascadeGroup>

        {/* 5. QuickFormulas (Collapsible, bottom) */}
        <QuickFormulas content={topicData.quickFormulas} />

        {/* 6. Previous / Next Topic Navigation */}
        <nav
          aria-label="Topic navigation"
          className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between"
        >
          {prevTopic ? (
            <Link
              href={`/${year}/${department}/${subject}/${prevTopic.id}`}
              onClick={() => triggerWarpBurst()}
              className="glass-card group flex items-center gap-3 rounded-2xl px-5 py-4 transition-all hover:border-indigo-500/40"
            >
              <ArrowLeft
                className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-1"
                style={{ color: palette.primary }}
              />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                  ← Previous Topic
                </p>
                <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                  {prevTopic.title}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextTopic ? (
            <Link
              href={`/${year}/${department}/${subject}/${nextTopic.id}`}
              onClick={() => triggerWarpBurst()}
              className="glass-card group flex items-center justify-end gap-3 rounded-2xl px-5 py-4 text-right transition-all hover:border-purple-500/40"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Next Topic →
                </p>
                <p className="truncate text-sm font-bold text-[var(--text-primary)]">
                  {nextTopic.title}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1"
                style={{ color: palette.secondary }}
              />
            </Link>
          ) : (
            <Link
              href={`/${year}/${department}/${subject}`}
              onClick={() => triggerWarpBurst()}
              className="glass-card group flex items-center justify-end gap-3 rounded-2xl px-5 py-4 text-right transition-all hover:border-emerald-500/40"
            >
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
                  Subject Complete
                </p>
                <p className="text-sm font-bold text-[var(--text-primary)]">
                  Back to {subjectData.code} Overview →
                </p>
              </div>
            </Link>
          )}
        </nav>
      </div>
    </SectionEntrance>
  );
}
