'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  Building2,
  GraduationCap,
  Layers,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { academicYears } from '@/data/years';
import { departments } from '@/data/departments';
import { useSpatial } from '@/components/spatial/SpatialContext';
import { SpatialCard } from '@/components/spatial/SpatialCard';
import { AutoColorDriftToggle } from '@/components/spatial/SpatialControls';
import { GEMSTONE_SCHEMES, getSubjectPalette } from '@/lib/subject-palette';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';
import { AtmosphericHomeHero } from '@/components/atmospheric/AtmosphericHomeHero';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const stats = [
  {
    value: '10 Departments',
    label: 'Engineering & Architecture branches',
    icon: Building2,
    accent: 'from-indigo-500/20 to-blue-500/20 text-indigo-400 border-indigo-500/30',
  },
  {
    value: '170+ Subjects',
    label: 'Structured semester-wise curriculum',
    icon: BookOpen,
    accent: 'from-purple-500/20 to-pink-500/20 text-purple-400 border-purple-500/30',
  },
  {
    value: '800+ Topics',
    label: 'Curated lectures, notes & practice',
    icon: Layers,
    accent: 'from-cyan-500/20 to-teal-500/20 text-cyan-400 border-cyan-500/30',
  },
];

const yearDescriptions = [
  'Foundation sciences, engineering core & common curriculum across all branches.',
  'Core departmental fundamentals, laboratory work & analytical foundations.',
  'Advanced specialization subjects, design courses & core electives.',
  'Senior electives, open courses, capstone projects & research.',
  'Dedicated 5th-year B.Arch urban design, professional practice & architectural thesis.',
];

export default function HomePage() {
  const { isAtmospheric } = useVisualTheme();
  const { setActiveSubjectKey, triggerWarpBurst, prefersReducedMotion } = useSpatial();

  useEffect(() => {
    setActiveSubjectKey(null);
  }, [setActiveSubjectKey]);

  if (isAtmospheric) {
    return <AtmosphericHomeHero />;
  }

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative animated-gradient-bg border-b border-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl mx-auto text-center space-y-6"
          >
            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-bg-glass border border-border backdrop-blur-xl text-xs font-medium text-text-secondary">
                <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--primary)' }} />
                <span>Visvesvaraya National Institute of Technology, Nagpur</span>
              </div>
              <AutoColorDriftToggle />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              <span className="gradient-text">VNIT Academic Hub</span>
            </h1>

            <p className="text-base sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Your complete academic companion for VNIT Nagpur — structured
              curriculum, curated lectures, concise notes, and exam-focused
              practice for every subject.
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/1st-year"
                onClick={() => triggerWarpBurst()}
                style={{
                  backgroundImage: 'linear-gradient(135deg, var(--primary), #a855f7, var(--secondary))',
                  boxShadow: '0 10px 30px -10px rgba(var(--primary-rgb), 0.5)',
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white hover:opacity-95 transition-all"
              >
                <GraduationCap className="w-4 h-4" />
                <span>Explore Curriculum</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#years"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm text-text-primary bg-bg-glass border border-border hover:border-border-hover backdrop-blur-xl transition-all"
              >
                <span>Browse by Year</span>
              </a>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            variants={containerVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto"
          >
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.value}
                  variants={itemVariants}
                  className="glass-card p-5 flex items-center gap-4"
                >
                  <div
                    className={cn(
                      'w-12 h-12 rounded-xl bg-gradient-to-br border flex items-center justify-center shrink-0',
                      stat.accent
                    )}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-text-primary">
                      {stat.value}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Academic Years Section */}
      <section
        id="years"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: 'var(--primary)' }}
            >
              Choose Your Year
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">
              Academic Years
            </h2>
          </div>
          <p className="text-sm text-text-secondary max-w-md">
            Select your academic year to browse departments, semester subjects,
            and topic-wise study resources.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial={prefersReducedMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5"
        >
          {academicYears.map((year, idx) => {
            const gem = GEMSTONE_SCHEMES[idx % GEMSTONE_SCHEMES.length];
            return (
              <motion.div key={year.id} variants={itemVariants} className="h-full">
                <Link
                  href={`/${year.slug}`}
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
                          className="flex items-center justify-between"
                          style={{ transform: 'translateZ(35px)' }}
                        >
                          <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-white/15 border border-white/25 text-white backdrop-blur-md">
                            Semesters {year.semesters[0]} &amp; {year.semesters[1]}
                          </span>
                          <span className="text-xs font-mono text-white/80">
                            0{year.number}
                          </span>
                        </div>

                        <div style={{ transform: 'translateZ(26px)' }}>
                          <h3 className="text-xl font-bold text-white">
                            {year.name}
                          </h3>
                          <p className="mt-2 text-sm text-white/85 leading-relaxed">
                            {yearDescriptions[idx]}
                          </p>
                        </div>
                      </div>

                      <div
                        className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between text-xs font-medium text-white/90 group-hover:text-white transition-colors"
                        style={{ transform: 'translateZ(18px)' }}
                      >
                        <span>View departments</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </SpatialCard>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Departments Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="glass-card p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-text-primary">
                Supported Departments ({departments.length})
              </h2>
              <p className="text-xs sm:text-sm text-text-secondary mt-1">
                Complete B.Tech &amp; B.Arch curriculum coverage across VNIT
              </p>
            </div>
            <Link
              href="/2nd-year"
              onClick={() => triggerWarpBurst()}
              className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors"
              style={{ color: getSubjectPalette('cse-csl213').primary }}
            >
              <span>Browse branch curricula</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {departments.map((dept) => (
              <Link
                key={dept.id}
                href={`/2nd-year/${dept.id}`}
                onClick={() => triggerWarpBurst()}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-bg-secondary/70 hover:bg-bg-tertiary border border-border hover:border-border-hover text-xs font-medium text-text-secondary hover:text-text-primary transition-all"
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: dept.color }}
                />
                <span>{dept.shortName}</span>
              </Link>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
}
