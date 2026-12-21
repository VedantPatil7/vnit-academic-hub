'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Layers,
  Star,
} from 'lucide-react';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';
import { useProgress } from '@/hooks/useProgress';
import { getAllSubjects, getSubjectsForSemester } from '@/data/curriculum';
import { academicYears } from '@/data/years';
import { departments } from '@/data/departments';
import { CampusBackdropDock } from './CampusBackdropDock';
import { cn } from '@/lib/utils';

const AVAILABLE_SEMESTERS = [
  { number: 1, label: 'Semester 1 (1st Year)', yearSlug: '1st-year', deptId: 'common', linkDept: 'cse' },
  { number: 2, label: 'Semester 2 (1st Year)', yearSlug: '1st-year', deptId: 'common', linkDept: 'cse' },
  { number: 3, label: 'Semester 3 (2nd Year CSE)', yearSlug: '2nd-year', deptId: 'cse', linkDept: 'cse' },
  { number: 4, label: 'Semester 4 (2nd Year CSE)', yearSlug: '2nd-year', deptId: 'cse', linkDept: 'cse' },
  { number: 5, label: 'Semester 5 (3rd Year CSE)', yearSlug: '3rd-year', deptId: 'cse', linkDept: 'cse' },
  { number: 6, label: 'Semester 6 (3rd Year CSE)', yearSlug: '3rd-year', deptId: 'cse', linkDept: 'cse' },
];

export function AtmosphericHomeHero() {
  const router = useRouter();
  const { introPhase, introPercent, introRunId } = useVisualTheme();
  const { getSemesterStats, getSubjectStats } = useProgress();

  const [selectedSem, setSelectedSem] = useState(1);
  const semMeta =
    AVAILABLE_SEMESTERS.find((s) => s.number === selectedSem) ?? AVAILABLE_SEMESTERS[0];

  const semSubjects = useMemo(
    () => getSubjectsForSemester(semMeta.deptId, semMeta.number),
    [semMeta]
  );

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    semSubjects[0]?.id ?? 'mal101'
  );

  const activeSubject =
    semSubjects.find((s) => s.id === selectedSubjectId) ?? semSubjects[0];

  const semStats = getSemesterStats(semSubjects, semMeta.number);
  const subjStats = activeSubject
    ? getSubjectStats(activeSubject)
    : { completed: 0, total: 0, percentage: 0 };

  const totalQuestionsInSem = useMemo(
    () =>
      semSubjects.reduce(
        (sum, s) => sum + s.topics.reduce((tSum, t) => tSum + t.questions.length, 0),
        0
      ),
    [semSubjects]
  );

  // Live overall completion across active semesters
  const overallStats = useMemo(() => {
    const all = getAllSubjects().filter((s) => s.topics.length > 0);
    let completed = 0;
    let total = 0;
    for (const s of all) {
      const st = getSubjectStats(s);
      completed += st.completed;
      total += st.total;
    }
    return {
      completed,
      total,
      percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
    };
  }, [getSubjectStats]);

  // Subtle mouse-follow radial highlight inside the smoked-glass quick-jump card
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const radialHighlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}% ${mouseY}%, rgba(255, 255, 255, 0.11), transparent 65%)`;

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const targetSubjectHref = activeSubject
    ? `/${semMeta.yearSlug}/${semMeta.linkDept}/${activeSubject.id}`
    : `/${semMeta.yearSlug}/${semMeta.linkDept}`;

  return (
    <div className="relative">
      {/* Full-Viewport (100dvh) Framed Editorial Hero */}
      <section className="relative min-h-[calc(100dvh-4rem)] flex flex-col justify-between px-6 sm:px-12 lg:px-14 pt-6 pb-10 sm:pb-14">
        {/* Top spacer + backdrop pill on mobile/tablet */}
        <div className="flex items-center justify-between">
          <motion.div
            initial={false}
            animate={{
              opacity: introPhase >= 3 ? 1 : 0,
              y: introPhase >= 3 ? 0 : 8,
            }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-[11px] font-mono uppercase tracking-[0.22em] text-white/60"
          >
            VNIT Nagpur &bull; Academic Edition
          </motion.div>
        </div>

        {/* Center/Left Editorial Headline (Phase 3 Masked Clip-Up) */}
        <div className="my-auto py-8 max-w-2xl">
          <h1
            key={`headline-${introRunId}`}
            className="text-[clamp(3.1rem,7.2vw,6.2rem)] font-semibold leading-[0.96] tracking-[-0.035em] select-none"
          >
            {[
              { text: "VNIT's", cls: 'text-white' },
              { text: 'Academic', cls: 'text-[rgba(226,238,245,0.52)]' },
              { text: 'Sanctuary', cls: 'text-white' },
            ].map((line, idx) => (
              <span key={line.text} className="block overflow-hidden py-0.5">
                <motion.span
                  initial={{ y: '105%' }}
                  animate={{ y: introPhase >= 3 ? '0%' : '105%' }}
                  transition={{
                    duration: 0.72,
                    delay: introPhase >= 3 ? idx * 0.09 : 0,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={cn('block', line.cls)}
                >
                  {line.text}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>

        {/* Bottom Row: Left (Phase 1 Counter -> Phase 3 Meta) & Right (Phase 4 Smoked-Glass Card) */}
        <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          {/* Bottom-Left Slot */}
          <div className="relative min-h-[104px] flex flex-col justify-end">
            {/* Phase 1: 0% -> 100% Thin Tabular Counter synced to SVG trace */}
            <motion.div
              initial={false}
              animate={{
                opacity: introPhase === 1 ? 1 : 0,
                y: introPhase === 1 ? 0 : 18,
              }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                'pointer-events-none select-none text-white',
                introPhase > 1 && 'absolute bottom-0 left-0'
              )}
              style={{
                fontSize: 'clamp(3rem, 5vw, 4.75rem)',
                fontWeight: 300,
                fontVariantNumeric: 'tabular-nums',
                letterSpacing: '-0.03em',
                lineHeight: 1,
              }}
            >
              {introPercent}%
            </motion.div>

            {/* Phase 3: Editorial 3-Line Subcopy + Amber Star Metric Badge */}
            <motion.div
              initial={false}
              animate={{
                opacity: introPhase >= 3 ? 1 : 0,
                y: introPhase >= 3 ? 0 : 16,
              }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row sm:items-end gap-5 sm:gap-7"
            >
              <p className="text-xs sm:text-sm leading-relaxed text-white/75 max-w-[260px]">
                Curated lectures, KaTeX notes,
                <br />
                and 15–25 problem sheets for every
                <br />
                VNIT Nagpur semester.
              </p>

              <div className="inline-flex items-center gap-3 rounded-2xl border border-white/14 bg-[rgba(10,16,20,0.52)] px-4 py-2.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] w-fit">
                <Star className="h-4 w-4 fill-[#F5A623] text-[#F5A623] shrink-0" />
                <div className="leading-tight">
                  <div className="text-base font-bold text-white tabular-nums">
                    {overallStats.percentage}%
                  </div>
                  <div className="text-[11px] text-white/60">
                    across active semesters
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Campus Backdrop Switcher Pill */}
            <motion.div
              initial={false}
              animate={{
                opacity: introPhase >= 4 ? 1 : 0,
                y: introPhase >= 4 ? 0 : 10,
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4"
            >
              <CampusBackdropDock />
            </motion.div>
          </div>

          {/* Phase 4: Bottom-Right Floating Smoked-Glass Quick-Jump Card */}
          <motion.div
            ref={cardRef}
            onMouseMove={handleCardMouseMove}
            initial={false}
            animate={{
              opacity: introPhase >= 4 ? 1 : 0,
              y: introPhase >= 4 ? 0 : 26,
            }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full lg:w-[400px] overflow-hidden text-white"
            style={{
              background: 'rgba(10, 16, 20, 0.58)',
              backdropFilter: 'blur(22px) saturate(140%)',
              WebkitBackdropFilter: 'blur(22px) saturate(140%)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: '22px',
              boxShadow:
                'inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 24px 60px rgba(0, 0, 0, 0.45)',
            }}
          >
            {/* Subtle mouse-follow radial highlight */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: radialHighlight }}
            />

            <div className="relative z-10 p-5 sm:p-6 space-y-4">
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-white/55">
                    Semester {semMeta.number} &bull; Quick Jump
                  </div>
                  <h2 className="mt-0.5 truncate text-base font-semibold text-white">
                    {activeSubject
                      ? `${activeSubject.code} — ${activeSubject.name}`
                      : `Semester ${semMeta.number}`}
                  </h2>
                </div>
                <Link
                  href={targetSubjectHref}
                  aria-label="Open selected subject"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/85 hover:bg-white/20 hover:text-white transition-colors"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              {/* Two Side-by-Side Frosted Selector Pills */}
              <div className="grid grid-cols-2 gap-2.5">
                <label className="flex items-center gap-2 rounded-xl border border-white/14 bg-white/[0.06] px-3 py-2 text-xs text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                  <Calendar className="h-3.5 w-3.5 shrink-0 text-white/60" />
                  <select
                    aria-label="Select Semester"
                    value={selectedSem}
                    onChange={(e) => {
                      const nextSem = Number(e.target.value);
                      setSelectedSem(nextSem);
                      const nextMeta =
                        AVAILABLE_SEMESTERS.find((s) => s.number === nextSem) ??
                        AVAILABLE_SEMESTERS[0];
                      const nextSubs = getSubjectsForSemester(
                        nextMeta.deptId,
                        nextMeta.number
                      );
                      setSelectedSubjectId(nextSubs[0]?.id ?? '');
                    }}
                    className="w-full bg-transparent text-xs font-medium text-white focus:outline-none cursor-pointer"
                  >
                    {AVAILABLE_SEMESTERS.map((s) => (
                      <option
                        key={s.number}
                        value={s.number}
                        className="bg-[#0b1016] text-white"
                      >
                        Sem {s.number}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex items-center gap-2 rounded-xl border border-white/14 bg-white/[0.06] px-3 py-2 text-xs text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                  <BookOpen className="h-3.5 w-3.5 shrink-0 text-white/60" />
                  <select
                    aria-label="Select Subject"
                    value={activeSubject?.id ?? ''}
                    onChange={(e) => setSelectedSubjectId(e.target.value)}
                    className="w-full bg-transparent text-xs font-medium text-white focus:outline-none cursor-pointer truncate"
                  >
                    {semSubjects.map((s) => (
                      <option
                        key={s.id}
                        value={s.id}
                        className="bg-[#0b1016] text-white"
                      >
                        {s.code} — {s.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {/* Hairline Divider */}
              <div className="h-px bg-white/10" />

              {/* Two-Column Micro-Metadata Row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
                    Completed Units
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white tabular-nums">
                    {subjStats.completed}/{subjStats.total} topics ({subjStats.percentage}%)
                  </div>
                </div>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-white/50">
                    Sheets &amp; Notes
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white tabular-nums">
                    {totalQuestionsInSem} problems
                  </div>
                </div>
              </div>

              {/* Primary Stat Row */}
              <div className="flex items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-bold tracking-tight text-white tabular-nums">
                    {semStats.percentage}%
                  </span>
                  <span className="text-xs text-white/55">/ sem progress</span>
                </div>
                <span className="text-xs font-medium text-white/70 tabular-nums">
                  {semSubjects.length} subjects
                </span>
              </div>

              {/* Full-Width High-Contrast Solid White Pill CTA */}
              <button
                type="button"
                onClick={() => router.push(targetSubjectHref)}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Continue Studying</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Below-the-Fold Smoked Glass Academic Years & Departments */}
      <section
        id="years"
        className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-16 space-y-12"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-amber-400/90 mb-2">
              Curriculum Archive
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Browse by Academic Year
            </h2>
          </div>
          <p className="text-sm text-white/65 max-w-md">
            Every subject, KaTeX note, and problem sheet synced with your local progress.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {academicYears.map((year) => (
            <Link
              key={year.id}
              href={`/${year.slug}`}
              className="group rounded-[20px] border border-white/14 bg-[rgba(12,18,24,0.52)] p-5 text-white backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16)] hover:border-white/30 hover:bg-[rgba(16,24,32,0.68)] transition-all flex flex-col justify-between min-h-[170px]"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-white/60">
                  <span>Sem {year.semesters[0]}–{year.semesters[1]}</span>
                  <span>0{year.number}</span>
                </div>
                <h3 className="text-lg font-semibold text-white">{year.name}</h3>
              </div>
              <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/75 group-hover:text-white">
                <span>Open branches</span>
                <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        <div className="rounded-[22px] border border-white/14 bg-[rgba(12,18,24,0.52)] p-6 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2.5">
              <Layers className="h-4 w-4 text-amber-400" />
              <h3 className="text-base font-semibold text-white">
                All {departments.length} VNIT Departments
              </h3>
            </div>
            <Link
              href="/2nd-year"
              className="inline-flex items-center gap-1 text-xs font-medium text-white/75 hover:text-white"
            >
              <span>Explore all branches</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {departments.map((dept) => (
              <Link
                key={dept.id}
                href={`/2nd-year/${dept.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-white/85 hover:bg-white/15 hover:text-white transition-all"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400/90" />
                <span>{dept.shortName}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
