'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  cn,
  formatCredits,
  formatLTP,
  getSubjectTypeColor,
  getSubjectTypeLabel,
} from '@/lib/utils';
import { CURRICULUM_SCHEMES } from '@/lib/constants';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { getAcademicYear } from '@/data/years';
import { getDepartment } from '@/data/departments';
import { getSubjectsForSemester } from '@/data/curriculum';
import { useProgress } from '@/hooks/useProgress';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function DepartmentPage() {
  const params = useParams<{ year: string; department: string }>();
  const yearSlug = params?.year ?? '';
  const deptId = params?.department ?? '';

  const academicYear = getAcademicYear(yearSlug);
  const department = getDepartment(deptId);
  const [selectedScheme, setSelectedScheme] = useState(
    CURRICULUM_SCHEMES.find((s) => s.isActive)?.id || '2024'
  );
  const { getSubjectProgress } = useProgress();

  if (!academicYear || !department) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="glass-card max-w-lg mx-auto p-8 text-center space-y-4">
          <h1 className="text-2xl font-bold text-text-primary">
            Department not found
          </h1>
          <p className="text-sm text-text-secondary">
            Could not locate the requested department or academic year.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-300 text-sm font-medium hover:bg-indigo-500/30 transition-colors"
          >
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    );
  }

  const effectiveDeptId =
    academicYear.number === 1 ? 'common' : department.id;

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
          { label: department.name },
        ]}
      />

      {/* Department Header with colored accent bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass-card p-6 sm:p-8 relative overflow-hidden"
      >
        <div
          className={cn(
            'absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b',
            department.gradient
          )}
        />

        <div className="pl-2 sm:pl-4 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border"
                style={{
                  backgroundColor: `${department.color}18`,
                  borderColor: `${department.color}40`,
                  color: department.color,
                }}
              >
                {department.shortName}
              </span>
              <span className="text-xs font-mono text-text-tertiary">
                {academicYear.name} &bull; Semesters{' '}
                {academicYear.semesters[0]} &amp; {academicYear.semesters[1]}
              </span>
              {academicYear.number === 1 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  <Sparkles className="w-3 h-3" />
                  Common 1st Year Curriculum
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-text-primary">
              {department.name}
            </h1>
            <p className="text-sm text-text-secondary max-w-2xl">
              {department.description}
            </p>
          </div>

          {/* Cosmetic Curriculum Scheme Buttons */}
          <div className="flex flex-col gap-2 shrink-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
              Curriculum Scheme
            </span>
            <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-bg-secondary/80 border border-border">
              {CURRICULUM_SCHEMES.map((scheme) => {
                const isSelected = selectedScheme === scheme.id;
                return (
                  <button
                    key={scheme.id}
                    type="button"
                    onClick={() => setSelectedScheme(scheme.id)}
                    className={cn(
                      'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                      isSelected
                        ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shadow-sm'
                        : 'text-text-secondary hover:text-text-primary border border-transparent'
                    )}
                  >
                    {scheme.name}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-text-tertiary">
              {selectedScheme === '2024'
                ? 'Active NEP-aligned CBCS curriculum (2024–25 onwards)'
                : selectedScheme === '2021'
                ? 'Showing core structure mapped to 2021 CBCS scheme'
                : 'Showing core structure mapped to 2018 legacy scheme'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Semesters & Subjects */}
      <div className="space-y-12">
        {academicYear.semesters.map((semesterNum) => {
          const subjects = getSubjectsForSemester(effectiveDeptId, semesterNum);
          const totalSemesterCredits = subjects.reduce(
            (sum, s) => sum + s.credits,
            0
          );

          return (
            <section key={semesterNum} className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-bg-secondary border border-border flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-text-primary">
                      Semester {semesterNum}
                    </h2>
                    <p className="text-xs text-text-tertiary">
                      {subjects.length} subjects
                      {totalSemesterCredits > 0
                        ? ` • ${totalSemesterCredits} total credits`
                        : ''}
                    </p>
                  </div>
                </div>
              </div>

              {subjects.length === 0 ? (
                <div className="glass-card p-8 text-center space-y-2">
                  <BookOpen className="w-8 h-8 text-text-tertiary mx-auto" />
                  <p className="text-sm font-medium text-text-primary">
                    Curriculum subjects coming soon
                  </p>
                  <p className="text-xs text-text-secondary">
                    Subjects for {department.shortName} Semester {semesterNum}{' '}
                    are currently being compiled.
                  </p>
                </div>
              ) : (
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="bento-grid"
                >
                  {subjects.map((subj) => {
                    const subjProgress = getSubjectProgress(
                      subj.topics.map((t) => t.id)
                    );

                    return (
                    <motion.div
                      key={subj.id}
                      variants={itemVariants}
                      whileHover={{ y: -4 }}
                      transition={{
                        type: 'spring',
                        stiffness: 320,
                        damping: 25,
                      }}
                    >
                      <Link
                        href={`/${academicYear.slug}/${department.id}/${subj.id}`}
                        className="glass-card group flex flex-col justify-between h-full p-5 transition-all"
                      >
                        <div className="space-y-3.5">
                          {/* Top Badges: Code + Type */}
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-bg-tertiary border border-border text-text-primary">
                              {subj.code}
                            </span>
                            <span
                              className={cn(
                                'px-2.5 py-0.5 rounded-full text-[11px] font-medium border',
                                getSubjectTypeColor(subj.type)
                              )}
                            >
                              {subj.type} &bull; {getSubjectTypeLabel(subj.type)}
                            </span>
                          </div>

                          {/* Subject Name */}
                          <h3 className="text-base font-bold text-text-primary group-hover:text-indigo-300 transition-colors leading-snug">
                            {subj.name}
                          </h3>
                        </div>

                        <div className="mt-5 space-y-3">
                          {/* Subject-wise progress bar */}
                          {subj.topics.length > 0 && (
                            <div className="space-y-1">
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="text-text-tertiary">Progress</span>
                                <span className="font-mono text-indigo-400">
                                  {subjProgress}%
                                </span>
                              </div>
                              <div className="h-1.5 rounded-full bg-bg-tertiary overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                                  style={{ width: `${subjProgress}%` }}
                                />
                              </div>
                            </div>
                          )}

                          {/* Metadata footer */}
                          <div className="pt-3 border-t border-border/70 flex items-center justify-between text-xs text-text-secondary">
                            <div className="flex items-center gap-3 font-mono text-text-tertiary">
                              <span className="text-text-secondary font-semibold">
                                {formatCredits(subj.credits)}
                              </span>
                              <span>{formatLTP(subj.ltp)}</span>
                            </div>

                            <div className="inline-flex items-center gap-1.5 text-text-secondary group-hover:text-text-primary transition-colors">
                              <Layers className="w-3.5 h-3.5 text-indigo-400" />
                              <span>{subj.topics.length} topics</span>
                              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                    );
                  })}
                </motion.div>
              )}
            </section>
          );
        })}
      </div>
    </motion.div>
  );
}
