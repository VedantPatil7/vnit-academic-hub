'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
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
  getSubjectTypeLabel,
} from '@/lib/utils';
import { CURRICULUM_SCHEMES } from '@/lib/constants';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { getAcademicYear } from '@/data/years';
import { getDepartment } from '@/data/departments';
import { getSubjectsForSemester } from '@/data/curriculum';
import { useProgress } from '@/hooks/useProgress';
import { useSpatial } from '@/components/spatial/SpatialContext';
import { SpatialCard } from '@/components/spatial/SpatialCard';
import { ProgressRing } from '@/components/spatial/ProgressRing';
import { getSubjectPalette } from '@/lib/subject-palette';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.055,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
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
  const [activeSemester, setActiveSemester] = useState<number>(
    academicYear?.semesters[0] ?? 1
  );

  const { getSubjectStats, getSemesterStats } = useProgress();
  const { isAtmospheric } = useVisualTheme();
  const {
    setActiveSubjectKey,
    triggerWarpBurst,
    isRecedingHub,
    setIsRecedingHub,
    prefersReducedMotion,
  } = useSpatial();

  useEffect(() => {
    setActiveSubjectKey(null);
    setIsRecedingHub(false);
  }, [setActiveSubjectKey, setIsRecedingHub]);

  useEffect(() => {
    if (academicYear && !academicYear.semesters.includes(activeSemester)) {
      setActiveSemester(academicYear.semesters[0]);
    }
  }, [academicYear, activeSemester]);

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

  const activeSubjects = getSubjectsForSemester(effectiveDeptId, activeSemester);
  const activeSemesterStats = getSemesterStats(activeSubjects, activeSemester);
  const totalSemesterCredits = activeSubjects.reduce(
    (sum, s) => sum + s.credits,
    0
  );

  return (
    <motion.div
      animate={
        prefersReducedMotion
          ? undefined
          : isRecedingHub
          ? { scale: 0.92, opacity: 0.45, filter: 'blur(4px)' }
          : { scale: 1, opacity: 1, filter: 'blur(0px)' }
      }
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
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

          {/* Curriculum Scheme Selector with sliding pill */}
          <div className="flex flex-col gap-2 shrink-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-text-tertiary">
              Curriculum Scheme
            </span>
            <div className="relative inline-flex flex-wrap gap-1 p-1 rounded-xl bg-bg-secondary/80 border border-border">
              {CURRICULUM_SCHEMES.map((scheme) => {
                const isSelected = selectedScheme === scheme.id;
                return (
                  <button
                    key={scheme.id}
                    type="button"
                    onClick={() => setSelectedScheme(scheme.id)}
                    className={cn(
                      'relative z-10 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                      isSelected
                        ? 'text-text-primary'
                        : 'text-text-secondary hover:text-text-primary'
                    )}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="scheme-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-lg bg-indigo-500/20 border border-indigo-500/35 shadow-sm"
                      />
                    )}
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

      {/* Independent Semester Switcher + Spatial HUD */}
      <section className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Sliding-Pill Semester Switcher with per-semester % badges */}
          <div
            role="tablist"
            aria-label="Semester Switcher"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-bg-secondary/80 border border-border backdrop-blur-xl self-start"
          >
            {academicYear.semesters.map((semNum) => {
              const semSubjects = getSubjectsForSemester(effectiveDeptId, semNum);
              const semStats = getSemesterStats(semSubjects, semNum);
              const isSelected = activeSemester === semNum;

              return (
                <button
                  key={semNum}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => {
                    if (semNum !== activeSemester) {
                      setActiveSemester(semNum);
                      triggerWarpBurst();
                    }
                  }}
                  className={cn(
                    'relative z-10 inline-flex items-center gap-2.5 px-4 py-2 rounded-xl text-sm font-semibold transition-colors',
                    isSelected
                      ? 'text-text-primary'
                      : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="semester-switch-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-indigo-500/40 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/15 shadow-[0_0_24px_-6px_rgba(99,102,241,0.45)]"
                    />
                  )}
                  <Calendar className="w-4 h-4 text-indigo-400" />
                  <span>Semester {semNum}</span>
                  <span
                    className={cn(
                      'px-2 py-0.5 rounded-full font-mono text-[11px] font-bold border',
                      isSelected
                        ? 'bg-indigo-500/25 border-indigo-400/40 text-indigo-300'
                        : 'bg-white/[0.04] border-border text-text-tertiary'
                    )}
                  >
                    {semStats.percentage}%
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono text-text-tertiary">
            Independent tracking per semester &bull; No cross-semester overlap
          </div>
        </div>

        {/* Spatial HUD Progress Bar & Ring for Active Semester */}
        <motion.div
          key={`hud-sem-${activeSemester}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="glass-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
        >
          <div className="flex items-center gap-4">
            <ProgressRing
              value={activeSemesterStats.percentage}
              size={64}
              strokeWidth={5.5}
              primaryColor={isAtmospheric ? '#F5A623' : department.color}
              secondaryColor={isAtmospheric ? '#FFFFFF' : 'var(--secondary)'}
            />
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/[0.06] border border-border text-text-secondary">
                  Semester {activeSemester} HUD
                </span>
                <span className="text-xs font-mono text-text-tertiary">
                  {activeSubjects.length} subjects
                  {totalSemesterCredits > 0 ? ` • ${totalSemesterCredits} credits` : ''}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-text-primary">
                Semester {activeSemester} Syllabus Completion
              </h2>
              <p className="text-xs text-text-secondary">
                {activeSemesterStats.completed} of {activeSemesterStats.total} topics completed across Semester {activeSemester}
              </p>
            </div>
          </div>

          <div className="w-full sm:w-72 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-text-secondary">
                Sem {activeSemester} Progress
              </span>
              <span className="font-mono font-bold text-text-primary tabular-nums">
                {activeSemesterStats.percentage}% • {activeSemesterStats.completed}/{activeSemesterStats.total}
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06] border border-border">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${activeSemesterStats.percentage}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full"
                style={{
                  backgroundImage: isAtmospheric
                    ? 'linear-gradient(90deg, #F5A623, #FFFFFF)'
                    : `linear-gradient(90deg, ${department.color}, var(--secondary))`,
                  boxShadow:
                    activeSemesterStats.percentage > 0
                      ? isAtmospheric
                        ? '0 0 12px rgba(245, 166, 35, 0.45)'
                        : `0 0 14px ${department.color}80`
                      : undefined,
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* Active Semester Subjects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`sem-grid-${activeSemester}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {activeSubjects.length === 0 ? (
              <div className="glass-card p-8 text-center space-y-2">
                <BookOpen className="w-8 h-8 text-text-tertiary mx-auto" />
                <p className="text-sm font-medium text-text-primary">
                  Curriculum subjects coming soon
                </p>
                <p className="text-xs text-text-secondary">
                  Subjects for {department.shortName} Semester {activeSemester} are currently being compiled.
                </p>
              </div>
            ) : (
              <motion.div
                variants={containerVariants}
                initial={prefersReducedMotion ? false : 'hidden'}
                animate="visible"
                className="bento-grid"
              >
                {activeSubjects.map((subj, idx) => {
                  const subjStats = getSubjectStats(subj);
                  const rawPalette = getSubjectPalette(subj.id, idx);
                  const palette = isAtmospheric
                    ? { ...rawPalette, primary: '#F5A623', secondary: '#E2EEF5' }
                    : rawPalette;

                  return (
                    <motion.div
                      key={subj.id}
                      variants={itemVariants}
                      className="h-full"
                    >
                      <Link
                        href={`/${academicYear.slug}/${department.id}/${subj.id}`}
                        onClick={() => {
                          setActiveSubjectKey(subj.id);
                          setIsRecedingHub(true);
                          triggerWarpBurst();
                        }}
                        className="block h-full"
                      >
                        <SpatialCard
                          accentColor={palette.primary}
                          secondaryColor={palette.secondary}
                          primaryRgb={palette.primaryRgb}
                          secondaryRgb={palette.secondaryRgb}
                          className="group p-5 flex flex-col justify-between"
                        >
                          <div
                            className="flex flex-col justify-between h-full crystal-text-shadow"
                            style={{ transformStyle: 'preserve-3d' }}
                          >
                            <div className="space-y-3.5">
                              {/* Top Badges: Code + Type floating at Z=35px */}
                              <div
                                className="flex items-center justify-between gap-2"
                                style={{ transform: 'translateZ(35px)' }}
                              >
                                <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-bold border border-white/30 bg-white/15 text-white backdrop-blur-md">
                                  {subj.code}
                                </span>
                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border border-white/25 bg-black/20 text-white/90 backdrop-blur-md">
                                  {subj.type} &bull; {getSubjectTypeLabel(subj.type)}
                                </span>
                              </div>

                              {/* Subject Name floating at Z=26px + Glowing Ring */}
                              <div
                                className="flex items-start justify-between gap-3"
                                style={{ transform: 'translateZ(26px)' }}
                              >
                                <h3 className="text-base font-bold text-white leading-snug">
                                  {subj.name}
                                </h3>
                                {subj.topics.length > 0 && (
                                  <ProgressRing
                                    value={subjStats.percentage}
                                    size={46}
                                    strokeWidth={4}
                                    primaryColor="#FFFFFF"
                                    secondaryColor={palette.secondary}
                                    textClassName="text-white"
                                  />
                                )}
                              </div>
                            </div>

                            {/* Progress Bar + Metadata Footer floating at Z=18px */}
                            <div
                              className="mt-5 space-y-3"
                              style={{ transform: 'translateZ(18px)' }}
                            >
                              {subj.topics.length > 0 && (
                                <div className="space-y-1.5">
                                  <div className="flex items-center justify-between text-[11px]">
                                    <span className="text-white/85 font-medium">
                                      {subjStats.completed}/{subjStats.total} Topics
                                    </span>
                                    <span className="font-mono font-bold text-white">
                                      {subjStats.percentage}%
                                    </span>
                                  </div>
                                  <div className="h-2 rounded-full bg-black/25 overflow-hidden border border-white/20">
                                    <div
                                      className="h-full rounded-full transition-all duration-500"
                                      style={{
                                        width: `${subjStats.percentage}%`,
                                        backgroundImage: `linear-gradient(90deg, #ffffff, ${palette.secondary})`,
                                        boxShadow:
                                          subjStats.percentage > 0
                                            ? `0 0 10px ${palette.secondary}`
                                            : undefined,
                                      }}
                                    />
                                  </div>
                                </div>
                              )}

                              <div className="pt-3 border-t border-white/20 flex items-center justify-between text-xs text-white/90">
                                <div className="flex items-center gap-3 font-mono text-white/85">
                                  <span className="text-white font-semibold">
                                    {formatCredits(subj.credits)}
                                  </span>
                                  <span>{formatLTP(subj.ltp)}</span>
                                </div>

                                <div className="inline-flex items-center gap-1.5 text-white/90 group-hover:text-white transition-colors">
                                  <Layers className="w-3.5 h-3.5 text-white" />
                                  <span>{subj.topics.length} topics</span>
                                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                                </div>
                              </div>
                            </div>
                          </div>
                        </SpatialCard>
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </motion.div>
  );
}
