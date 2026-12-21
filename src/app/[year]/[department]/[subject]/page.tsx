'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  FileText,
  HelpCircle,
  PlayCircle,
} from 'lucide-react';
import type { ExamTag } from '@/data/schema';
import {
  cn,
  formatCredits,
  formatLTP,
  getSubjectTypeColor,
  getSubjectTypeLabel,
} from '@/lib/utils';
import { EXAM_TAGS } from '@/lib/constants';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { getAcademicYear } from '@/data/years';
import { getDepartment } from '@/data/departments';
import { getSubject, getSubjectsForSemester } from '@/data/curriculum';
import { useProgress } from '@/hooks/useProgress';
import { getSemesterId } from '@/lib/progress';
import { TopicCheckbox } from '@/components/progress/TopicCheckbox';
import { useSpatial } from '@/components/spatial/SpatialContext';
import { SectionEntrance, CascadeGroup, CascadeItem } from '@/components/spatial/SectionTransition';
import { ProgressRing } from '@/components/spatial/ProgressRing';
import { ReadingFocusToggle } from '@/components/spatial/SpatialControls';
import { getSubjectPalette } from '@/lib/subject-palette';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';

export default function SubjectPage() {
  const params = useParams<{
    year: string;
    department: string;
    subject: string;
  }>();

  const yearSlug = params?.year ?? '';
  const deptId = params?.department ?? '';
  const subjectId = params?.subject ?? '';

  const academicYear = getAcademicYear(yearSlug);
  const department = getDepartment(deptId);
  const effectiveDeptId =
    academicYear?.number === 1 ? 'common' : deptId;
  const subject = getSubject(effectiveDeptId, subjectId);

  const { isTopicComplete, getSubjectStats, progress } = useProgress();
  const { isAtmospheric } = useVisualTheme();
  const { setActiveSubjectKey, setIsRecedingHub, triggerWarpBurst } = useSpatial();
  const [examFilter, setExamFilter] = useState<'all' | ExamTag>('all');

  useEffect(() => {
    setIsRecedingHub(false);
    if (subject) {
      setActiveSubjectKey(subject.id);
    }
    return () => {
      setActiveSubjectKey(null);
    };
  }, [subject, setActiveSubjectKey, setIsRecedingHub]);

  const { prevSubject, nextSubject } = useMemo(() => {
    if (!subject) return { prevSubject: undefined, nextSubject: undefined };
    const list = getSubjectsForSemester(effectiveDeptId, subject.semesterNumber);
    const idx = list.findIndex((s) => s.id === subject.id);
    return {
      prevSubject: idx > 0 ? list[idx - 1] : undefined,
      nextSubject: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : undefined,
    };
  }, [effectiveDeptId, subject]);

  if (!academicYear || !department || !subject) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="glass-card max-w-lg mx-auto p-8 text-center space-y-4">
          <h1 className="text-2xl font-bold text-text-primary">
            Subject not found
          </h1>
          <p className="text-sm text-text-secondary">
            We couldn&apos;t find the requested subject &ldquo;{subjectId}&rdquo;
            under {department ? department.shortName : deptId}.
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            {academicYear && department && (
              <Link
                href={`/${academicYear.slug}/${department.id}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-bg-secondary border border-border text-text-primary text-sm font-medium hover:border-border-hover transition-colors"
              >
                Back to {department.shortName}
              </Link>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-sm font-medium hover:bg-indigo-500/30 transition-colors"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const semesterId = getSemesterId(subject.semesterNumber);
  const rawPalette = getSubjectPalette(subject.id);
  const palette = isAtmospheric
    ? {
        ...rawPalette,
        primary: '#F5A623',
        secondary: '#FFFFFF',
      }
    : rawPalette;
  const subjectStats = getSubjectStats(subject);
  const orderedTopics = [...subject.topics].sort((a, b) => a.order - b.order);
  const filteredTopics =
    examFilter === 'all'
      ? orderedTopics
      : orderedTopics.filter((t) => t.examTags?.includes(examFilter));

  return (
    <SectionEntrance sectionKey={subject.id}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: academicYear.name, href: `/${academicYear.slug}` },
              {
                label: department.shortName,
                href: `/${academicYear.slug}/${department.id}`,
              },
              { label: `${subject.code} — ${subject.name}` },
            ]}
          />
          {!isAtmospheric && <ReadingFocusToggle />}
        </div>

        {/* Subject Header with Signature Palette & Live Progress Ring */}
        <div className="glass-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="px-3 py-1 rounded-lg text-xs font-mono font-bold border"
                  style={{
                    backgroundColor: `${palette.primary}1f`,
                    borderColor: `${palette.primary}45`,
                    color: palette.primary,
                  }}
                >
                  {subject.code}
                </span>
                <span
                  className={cn(
                    'px-2.5 py-0.5 rounded-full text-xs font-medium border',
                    getSubjectTypeColor(subject.type)
                  )}
                >
                  {getSubjectTypeLabel(subject.type)} ({subject.type})
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-bg-tertiary border border-border text-text-secondary">
                  Semester {subject.semesterNumber}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
                {subject.name}
              </h1>
            </div>

            {/* Credits, LTP & Live SVG Completion Ring */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {orderedTopics.length > 0 && (
                <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-bg-secondary/80 border border-border">
                  <ProgressRing
                    value={subjectStats.percentage}
                    size={48}
                    strokeWidth={4.5}
                    primaryColor={palette.primary}
                    secondaryColor={palette.secondary}
                  />
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-text-tertiary">
                      Completion
                    </div>
                    <div className="text-xs font-mono font-bold text-text-primary">
                      {subjectStats.percentage}% &bull; {subjectStats.completed}/{subjectStats.total} Topics
                    </div>
                  </div>
                </div>
              )}
              <div className="px-4 py-2.5 rounded-xl bg-bg-secondary/80 border border-border text-center">
                <div className="text-xs text-text-tertiary">Credits</div>
                <div className="text-sm font-mono font-bold text-text-primary">
                  {formatCredits(subject.credits)}
                </div>
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-bg-secondary/80 border border-border text-center">
                <div className="text-xs text-text-tertiary">L-T-P</div>
                <div className="text-sm font-mono font-bold text-text-primary">
                  {formatLTP(subject.ltp)}
                </div>
              </div>
            </div>
          </div>

          {/* Subject Signature Progress Bar */}
          {orderedTopics.length > 0 && (
            <div className="pt-2 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-text-secondary font-medium">
                  Subject Progress ({subject.code})
                </span>
                <span
                  className="font-mono font-semibold"
                  style={{ color: palette.primary }}
                >
                  {subjectStats.percentage}% &bull; {subjectStats.completed}/{subjectStats.total} Topics
                </span>
              </div>
              <div className="h-2.5 rounded-full bg-bg-tertiary overflow-hidden border border-border/60">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${subjectStats.percentage}%` }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full"
                  style={{
                    backgroundImage: `linear-gradient(90deg, ${palette.primary}, ${palette.secondary})`,
                    boxShadow:
                      subjectStats.percentage > 0
                        ? `0 0 12px ${palette.primary}80`
                        : undefined,
                  }}
                />
              </div>
            </div>
          )}
        </div>

        {/* VNIT Exam Weightage & PYQ Prep Card */}
        <section className="glass-card p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-3.5">
            <div className="flex items-center justify-between text-xs font-semibold text-blue-300 mb-1">
              <span>Sessional 1 (MSE-1)</span>
              <span className="font-mono">15–20%</span>
            </div>
            <p className="text-xs text-text-secondary">
              Covers foundational units ({orderedTopics.filter((t) => t.examTags?.includes('sessional-1')).length} tagged topics). Focus on derivations &amp; PYQ numericals.
            </p>
          </div>
          <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-3.5">
            <div className="flex items-center justify-between text-xs font-semibold text-purple-300 mb-1">
              <span>Sessional 2 (MSE-2)</span>
              <span className="font-mono">15–20%</span>
            </div>
            <p className="text-xs text-text-secondary">
              Covers mid-semester units ({orderedTopics.filter((t) => t.examTags?.includes('sessional-2')).length} tagged topics). Practice medium &amp; exam-level problems.
            </p>
          </div>
          <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-3.5">
            <div className="flex items-center justify-between text-xs font-semibold text-red-300 mb-1">
              <span className="inline-flex items-center gap-1"><Award className="w-3.5 h-3.5" /> End-Semester &amp; PYQs</span>
              <span className="font-mono">50–60%</span>
            </div>
            <p className="text-xs text-text-secondary">
              Full-syllabus assessment. Past-year paper (PYQ) patterns are embedded inside each topic&apos;s Exam-Level problem set.
            </p>
          </div>
        </section>

        {/* Topics List with Topic-Level Checkboxes & Sliding Pill Filter Tabs */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-text-primary flex items-center gap-2">
              <BookOpen className="w-5 h-5" style={{ color: palette.primary }} />
              <span>Syllabus Topics</span>
              <span className="text-xs font-mono text-text-tertiary ml-1">
                ({filteredTopics.length}/{orderedTopics.length})
              </span>
            </h2>

            {/* Sliding-Pill Exam Prep Filter Tabs */}
            <div className="relative inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-bg-secondary/70 border border-border">
              {[
                { id: 'all' as const, label: 'All Units' },
                ...EXAM_TAGS.map((t) => ({ id: t.id, label: t.label })),
              ].map((tab) => {
                const isSelected = examFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setExamFilter(tab.id)}
                    className={cn(
                      'relative z-10 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                      isSelected
                        ? 'text-text-primary'
                        : 'text-text-secondary hover:text-text-primary'
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="exam-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-lg border"
                        style={{
                          backgroundColor: `${palette.primary}22`,
                          borderColor: `${palette.primary}50`,
                        }}
                      />
                    )}
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredTopics.length === 0 ? (
            <div className="glass-card p-8 text-center space-y-2">
              <p className="text-sm font-medium text-text-primary">
                {orderedTopics.length === 0
                  ? 'No topics added yet'
                  : 'No topics match the selected exam filter'}
              </p>
              <p className="text-xs text-text-secondary">
                {orderedTopics.length === 0
                  ? `Study materials for ${subject.code} are coming soon.`
                  : 'Try switching back to All Units to see the complete syllabus.'}
              </p>
            </div>
          ) : (
            <CascadeGroup className="space-y-3">
              {filteredTopics.map((topic) => {
                const completed = isTopicComplete(topic.id, semesterId, subject.id);
                const solvedCount = (progress.solvedQuestions[topic.id] || []).length;

                return (
                  <CascadeItem key={topic.id}>
                    <div
                      className={cn(
                        'glass-card group p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all',
                        completed && 'border-emerald-500/35'
                      )}
                    >
                      <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
                        {/* Interactive Completion Checkbox right beside every syllabus topic */}
                        <TopicCheckbox
                          compact
                          topicId={topic.id}
                          semesterId={semesterId}
                          subjectId={subject.id}
                          accentColor={palette.primary}
                        />

                        <Link
                          href={`/${academicYear.slug}/${department.id}/${subject.id}/${topic.id}`}
                          onClick={() => triggerWarpBurst()}
                          className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1"
                        >
                          <div
                            className={cn(
                              'w-9 h-9 rounded-xl flex items-center justify-center font-mono text-xs font-bold border shrink-0 transition-colors',
                              completed
                                ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400'
                                : 'bg-bg-tertiary border-border text-text-secondary'
                            )}
                          >
                            {String(topic.order).padStart(2, '0')}
                          </div>

                          <div className="space-y-1.5 min-w-0">
                            <h3 className="text-base font-semibold text-text-primary group-hover:text-[var(--primary)] transition-colors">
                              {topic.title}
                            </h3>

                            <div className="flex flex-wrap items-center gap-3 text-xs text-text-tertiary">
                              {topic.estimatedTime && (
                                <span className="inline-flex items-center gap-1">
                                  <Clock className="w-3.5 h-3.5" />
                                  {topic.estimatedTime} min
                                </span>
                              )}
                              {topic.videos.length > 0 && (
                                <span className="inline-flex items-center gap-1">
                                  <PlayCircle className="w-3.5 h-3.5" />
                                  {topic.videos.length} video
                                  {topic.videos.length > 1 ? 's' : ''}
                                </span>
                              )}
                              {topic.lectureNotes && (
                                <span className="inline-flex items-center gap-1">
                                  <FileText className="w-3.5 h-3.5" />
                                  Notes
                                </span>
                              )}
                              {topic.questions.length > 0 && (
                                <span className="inline-flex items-center gap-1">
                                  <HelpCircle className="w-3.5 h-3.5" />
                                  {solvedCount}/{topic.questions.length} Qs solved
                                </span>
                              )}
                            </div>
                          </div>
                        </Link>
                      </div>

                      {/* Exam Tags + Open Link */}
                      <Link
                        href={`/${academicYear.slug}/${department.id}/${subject.id}/${topic.id}`}
                        onClick={() => triggerWarpBurst()}
                        className="flex flex-wrap items-center gap-2 sm:justify-end pl-10 sm:pl-0 shrink-0"
                      >
                        {topic.examTags?.map((tag) => {
                          const tagConfig = EXAM_TAGS.find((t) => t.id === tag);
                          return (
                            <span
                              key={tag}
                              className={cn(
                                'px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-current/15',
                                tagConfig?.color ||
                                  'bg-bg-tertiary text-text-secondary'
                              )}
                            >
                              {tagConfig?.label || tag}
                            </span>
                          );
                        })}
                        <ArrowRight className="w-4 h-4 text-text-tertiary group-hover:text-text-primary group-hover:translate-x-1 transition-all ml-1" />
                      </Link>
                    </div>
                  </CascadeItem>
                );
              })}
            </CascadeGroup>
          )}
        </section>

        {/* Prev / Next Subject Navigation */}
        {(prevSubject || nextSubject) && (
          <nav
            aria-label="Subject navigation"
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-border/60"
          >
            {prevSubject ? (
              <Link
                href={`/${academicYear.slug}/${department.id}/${prevSubject.id}`}
                onClick={() => {
                  setActiveSubjectKey(prevSubject.id);
                  triggerWarpBurst();
                }}
                className="glass-card group flex items-center gap-3 px-5 py-3.5 transition-all"
              >
                <ArrowLeft className="w-4 h-4 shrink-0 text-text-secondary group-hover:-translate-x-1 transition-transform" />
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-text-tertiary">
                    Previous Subject
                  </p>
                  <p className="text-sm font-bold text-text-primary">
                    {prevSubject.code} — {prevSubject.name}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextSubject && (
              <Link
                href={`/${academicYear.slug}/${department.id}/${nextSubject.id}`}
                onClick={() => {
                  setActiveSubjectKey(nextSubject.id);
                  triggerWarpBurst();
                }}
                className="glass-card group flex items-center justify-end gap-3 px-5 py-3.5 text-right transition-all"
              >
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-text-tertiary">
                    Next Subject
                  </p>
                  <p className="text-sm font-bold text-text-primary">
                    {nextSubject.code} — {nextSubject.name}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 shrink-0 text-text-secondary group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </nav>
        )}
      </div>
    </SectionEntrance>
  );
}
