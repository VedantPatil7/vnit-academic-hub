'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Brain,
  Building2,
  Cog,
  FlaskConical,
  Gem,
  GraduationCap,
  Info,
  Landmark,
  Monitor,
  Mountain,
  Radio,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { getAcademicYear } from '@/data/years';
import { departments } from '@/data/departments';
import { useSpatial } from '@/components/spatial/SpatialContext';
import { SpatialCard } from '@/components/spatial/SpatialCard';
import { getGemstoneByIndex } from '@/lib/subject-palette';

const iconMap: Record<string, LucideIcon> = {
  Monitor,
  Brain,
  Radio,
  Zap,
  Cog,
  Building2,
  FlaskConical,
  Gem,
  Mountain,
  Landmark,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function YearPage() {
  const params = useParams<{ year: string }>();
  const yearSlug = params?.year ?? '';
  const academicYear = getAcademicYear(yearSlug);
  const { setActiveSubjectKey, triggerWarpBurst, prefersReducedMotion } = useSpatial();

  useEffect(() => {
    setActiveSubjectKey(null);
  }, [setActiveSubjectKey]);

  if (!academicYear) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="glass-card max-w-lg mx-auto p-8 text-center space-y-4">
          <h1 className="text-2xl font-bold text-text-primary">
            Year not found
          </h1>
          <p className="text-sm text-text-secondary">
            The requested academic year &ldquo;{yearSlug}&rdquo; does not exist.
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

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8"
    >
      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: academicYear.name },
        ]}
      />

      {/* Year Header */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-xs font-mono text-indigo-400">
          <span>
            Semesters {academicYear.semesters[0]} &amp;{' '}
            {academicYear.semesters[1]}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-text-primary">
          {academicYear.name}{' '}
          <span className="gradient-text">Curriculum</span>
        </h1>
        <p className="text-sm sm:text-base text-text-secondary max-w-2xl">
          Select a department to view semester-wise subjects, credits, lecture
          notes, and practice problems.
        </p>
      </motion.div>

      {/* 1st Year Common Curriculum Banner */}
      {academicYear.number === 1 && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="glass-card border-indigo-500/30 bg-indigo-500/5 p-4 sm:p-5 flex items-start sm:items-center gap-3.5"
        >
          <div className="w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center shrink-0">
            <Info className="w-4 h-4 text-indigo-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">
              Common Curriculum — All branches study the same subjects
            </p>
            <p className="text-xs text-text-secondary mt-0.5">
              First-year students across all departments follow the unified
              Semester 1 &amp; Semester 2 foundational curriculum.
            </p>
          </div>
        </motion.div>
      )}

      {/* 5th Year B.Arch Banner */}
      {academicYear.number === 5 && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="glass-card border-fuchsia-500/30 bg-fuchsia-500/5 p-4 sm:p-5 flex items-start sm:items-center gap-3.5"
        >
          <div className="w-9 h-9 rounded-xl bg-fuchsia-500/15 border border-fuchsia-500/30 flex items-center justify-center shrink-0">
            <Landmark className="w-4 h-4 text-fuchsia-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-text-primary">
              5-Year B.Arch Program — Architecture &amp; Planning
            </p>
            <p className="text-xs text-text-secondary mt-0.5">
              Semesters 9 &amp; 10 apply exclusively to the 5-year Bachelor of Architecture (B.Arch) curriculum at VNIT Nagpur.
            </p>
          </div>
        </motion.div>
      )}

      {/* Department Bento Grid */}
      <motion.div
        variants={containerVariants}
        initial={prefersReducedMotion ? false : 'hidden'}
        animate="visible"
        className="bento-grid"
      >
        {(academicYear.number === 5
          ? departments.filter((d) => d.years >= 5)
          : departments
        ).map((dept, idx) => {
          const IconComponent = iconMap[dept.icon] || GraduationCap;
          const gem = getGemstoneByIndex(idx);

          return (
            <motion.div key={dept.id} variants={cardVariants} className="h-full">
              <Link
                href={`/${academicYear.slug}/${dept.id}`}
                onClick={() => triggerWarpBurst()}
                className="block h-full"
              >
                <SpatialCard
                  accentColor={gem.primary}
                  secondaryColor={gem.secondary}
                  primaryRgb={gem.primaryRgb}
                  secondaryRgb={gem.secondaryRgb}
                  className="group p-6 flex flex-col justify-between"
                >
                  <div
                    className="flex flex-col justify-between h-full crystal-text-shadow"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div className="space-y-4">
                      <div
                        className="flex items-start justify-between gap-3"
                        style={{ transform: 'translateZ(35px)' }}
                      >
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/30 bg-white/15 text-white shrink-0 transition-transform group-hover:scale-105 backdrop-blur-md">
                          <IconComponent className="w-5 h-5" />
                        </div>

                        <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border border-white/25 bg-white/15 text-white backdrop-blur-md">
                          {dept.shortName}
                        </span>
                      </div>

                      <div style={{ transform: 'translateZ(26px)' }}>
                        <h2 className="text-lg font-bold text-white">
                          {dept.name}
                        </h2>
                        <p className="mt-1.5 text-sm text-white/85 leading-relaxed">
                          {dept.description}
                        </p>
                      </div>
                    </div>

                    <div
                      className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between text-xs text-white/85"
                      style={{ transform: 'translateZ(18px)' }}
                    >
                      <span className="font-mono">
                        {dept.totalCredits} Credits &bull; {dept.years} Yrs
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-white">
                        <span>Open</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </SpatialCard>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
