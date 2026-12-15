'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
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
import { getSubject } from '@/data/curriculum';
import { useProgress } from '@/hooks/useProgress';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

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

  const { isTopicComplete, getSubjectProgress, progress } = useProgress();
  const [examFilter, setExamFilter] = useState<'all' | ExamTag>('all');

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

  const orderedTopics = [...subject.topics].sort((a, b) => a.order - b.order);
  const filteredTopics =
    examFilter === 'all'
      ? orderedTopics
      : orderedTopics.filter((t) => t.examTags?.includes(examFilter));
  const topicIds = orderedTopics.map((t) => t.id);
  const progressPercent = getSubjectProgress(topicIds);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8"
    >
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

      {/* Subject Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass-card p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-indigo-500/15 border border-indigo-500/30 text-indigo-300">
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

          {/* Credits & LTP pills */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="px-4 py-2.5 rounded-xl bg-bg-secondary/80 border border-border text-center">
              <div className="text-xs text-text-tertiary">Credits</div>
              <div className="text-sm font-mono font-bold text-text-primary">
                {formatCredits(subject.credits)}
              </div>
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-bg-secondary/80 border border-border text-center">
              <div className="text-xs text-text-tertiary">L-T-P Structure</div>
              <div className="text-sm font-mono font-bold text-text-primary">
                {formatLTP(subject.ltp)}
              </div>
            </div>
            <div className="px-4 py-2.5 rounded-xl bg-bg-secondary/80 border border-border text-center">
              <div className="text-xs text-text-tertiary">Topics</div>
              <div className="text-sm font-mono font-bold text-text-primary">
                {orderedTopics.length}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        {orderedTopics.length > 0 && (
          <div className="pt-2 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-secondary font-medium">
                Course Completion
              </span>
              <span className="font-mono text-indigo-400 font-semibold">
                {progressPercent}%
              </span>
            </div>
            <div className="h-2 rounded-full bg-bg-tertiary overflow-hidden border border-border/60">
              <div
                className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}
      </motion.div>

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

      {/* Topics List */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-text-primary flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-400" />
            <span>Syllabus Topics</span>
            <span className="text-xs font-mono text-text-tertiary ml-1">
              ({filteredTopics.length}/{orderedTopics.length})
            </span>
          </h2>

          {/* Exam Prep Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all' as const, label: 'All Units' },
              ...EXAM_TAGS.map((t) => ({ id: t.id, label: t.label })),
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setExamFilter(tab.id)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-medium border transition-all',
                  examFilter === tab.id
                    ? 'bg-indigo-500/20 border-indigo-500/40 text-indigo-300'
                    : 'bg-bg-secondary/60 border-border text-text-secondary hover:text-text-primary'
                )}
              >
                {tab.label}
              </button>
            ))}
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
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-3"
          >
            {filteredTopics.map((topic) => {
              const completed = isTopicComplete(topic.id);
              const solvedCount = (progress.solvedQuestions[topic.id] || []).length;

              return (
                <motion.div
                  key={topic.id}
                  variants={itemVariants}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                >
                  <Link
                    href={`/${academicYear.slug}/${department.id}/${subject.id}/${topic.id}`}
                    className="glass-card group p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
                  >
                    <div className="flex items-start sm:items-center gap-4">
                      {/* Order Number Badge */}
                      <div
                        className={cn(
                          'w-10 h-10 rounded-xl flex items-center justify-center font-mono text-sm font-bold border shrink-0 transition-colors',
                          completed
                            ? 'bg-green-500/15 border-green-500/30 text-green-400'
                            : 'bg-bg-tertiary border-border text-text-secondary group-hover:border-indigo-500/40 group-hover:text-indigo-300'
                        )}
                      >
                        {completed ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          String(topic.order).padStart(2, '0')
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-base font-semibold text-text-primary group-hover:text-indigo-300 transition-colors">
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
                    </div>

                    {/* Exam Tags + Arrow */}
                    <div className="flex flex-wrap items-center gap-2 sm:justify-end pl-14 sm:pl-0">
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
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </section>
    </motion.div>
  );
}
