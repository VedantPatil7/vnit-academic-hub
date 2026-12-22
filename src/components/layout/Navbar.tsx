'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, GraduationCap, RotateCcw, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { academicYears } from '@/data/years';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { ThemeSwitcherTab } from '@/components/theme/ThemeSwitcherTab';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';

const ATMOSPHERIC_LINKS = [
  { label: 'Semesters', href: '/1st-year' },
  { label: 'Subjects', href: '/2nd-year/cse' },
  { label: 'Notes', href: '/2nd-year/cse/cse-csl213' },
  { label: 'Sheets', href: '/2nd-year/cse/cse-csl213/cse-csl213-t1' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAtmospheric, introPhase, replayIntro } = useVisualTheme();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleOpenSearch = () => {
    const isMac =
      typeof navigator !== 'undefined' &&
      navigator.platform.toUpperCase().includes('MAC');
    const event = new KeyboardEvent('keydown', {
      key: 'k',
      code: 'KeyK',
      metaKey: isMac,
      ctrlKey: !isMac,
      bubbles: true,
    });
    window.dispatchEvent(event);
    document.dispatchEvent(event);
  };

  // ============================================================
  // Atmospheric Glass Editorial Inside-Frame Navbar
  // ============================================================
  if (isAtmospheric) {
    const showNav = pathname !== '/' || introPhase >= 4;

    return (
      <>
        <motion.header
          initial={false}
          animate={{
            opacity: showNav ? 1 : 0,
            y: showNav ? 0 : -10,
          }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-3 md:top-7 left-3 md:left-7 right-3 md:right-7 z-40 h-14 sm:h-16 px-3 sm:px-8 flex items-center justify-between gap-2 pointer-events-auto"
        >
          {/* Left: Warm Amber Minimal Emblem + Crisp VNIT Hub Wordmark */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border border-amber-400/35 bg-amber-400/15 text-[#F5A623] shadow-[0_0_18px_rgba(245,166,35,0.28)]">
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
            <span className="text-sm sm:text-lg font-semibold tracking-tight text-white whitespace-nowrap">
              VNIT Hub
            </span>
          </Link>

          {/* Right: Airy Translucent Links + Theme Switcher + Replay Intro + Solid White CTA */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <nav
              aria-label="Atmospheric Navigation"
              className="hidden lg:flex items-center gap-1 mr-1"
            >
              {ATMOSPHERIC_LINKS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== '/' && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={cn(
                      'px-3 py-1.5 rounded-full text-xs font-medium transition-colors',
                      isActive
                        ? 'text-white bg-white/10'
                        : 'text-white/65 hover:text-white hover:bg-white/[0.06]'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <ThemeSwitcherTab />

            <button
              type="button"
              onClick={replayIntro}
              title="Replay Atmospheric Intro"
              aria-label="Replay Atmospheric Intro"
              className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/35 text-white/75 hover:border-white/30 hover:text-white backdrop-blur-xl transition-all"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={handleOpenSearch}
              aria-label="Quick Jump Search"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-white p-2 sm:px-3.5 sm:py-1.5 text-xs font-semibold text-slate-950 shadow-[0_6px_20px_rgba(255,255,255,0.2)] hover:bg-white/95 transition-all"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">⌘K Search</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-full border border-white/15 bg-black/40 text-white/85 hover:text-white backdrop-blur-xl transition-colors"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </motion.header>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setMobileOpen(false)}
                className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
              />
              <motion.aside
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="fixed top-0 right-0 bottom-0 z-50 w-72 border-l border-white/15 bg-[rgba(10,16,20,0.92)] backdrop-blur-2xl p-6 flex flex-col gap-5 lg:hidden"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">VNIT Hub</span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="p-1.5 rounded-full border border-white/15 text-white/75"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-white/45">
                    Quick Links
                  </p>
                  {ATMOSPHERIC_LINKS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      replayIntro();
                    }}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2.5 text-sm font-medium text-amber-300 hover:bg-white/10 text-left"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Replay Intro</span>
                  </button>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-white/45">
                    Academic Years
                  </p>
                  {academicYears.map((year) => (
                    <Link
                      key={year.id}
                      href={`/${year.slug}`}
                      className="flex items-center justify-between rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white"
                    >
                      <span>{year.name}</span>
                      <span className="font-mono text-white/50">
                        Sem {year.semesters[0]}–{year.semesters[1]}
                      </span>
                    </Link>
                  ))}
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </>
    );
  }

  // ============================================================
  // Spatial 3D Navbar (100% Preserved + ThemeSwitcherTab)
  // ============================================================
  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-bg-primary/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Left: Brand */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-cyan-500/20 border border-indigo-500/30 flex items-center justify-center group-hover:border-indigo-400/60 transition-colors">
              <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-indigo-400" />
            </div>
            <span className="text-sm sm:text-lg font-bold tracking-tight gradient-text whitespace-nowrap">
              VNIT Hub
            </span>
          </Link>

          {/* Center: Year navigation tabs (Desktop) */}
          <nav
            aria-label="Academic Years"
            className="hidden xl:flex items-center gap-1 p-1 rounded-xl bg-bg-secondary/60 border border-border"
          >
            {academicYears.map((year) => {
              const href = `/${year.slug}`;
              const isActive =
                pathname === href || pathname.startsWith(`${href}/`);

              return (
                <Link
                  key={year.id}
                  href={href}
                  className={cn(
                    'relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap',
                    isActive
                      ? 'text-text-primary'
                      : 'text-text-secondary hover:text-text-primary'
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navbar-year-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-cyan-500/20 border border-indigo-500/30"
                    />
                  )}
                  <span className="relative z-10">{year.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right: Theme Switcher Tab, Search, Light/Dark Toggle, Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <ThemeSwitcherTab />

            <button
              type="button"
              onClick={handleOpenSearch}
              aria-label="Open search"
              className="flex items-center gap-2 p-2 sm:px-3 sm:py-1.5 rounded-xl bg-bg-secondary/70 hover:bg-bg-tertiary border border-border hover:border-border-hover text-text-secondary hover:text-text-primary text-sm transition-all"
            >
              <Search className="w-4 h-4" />
              <span className="hidden md:inline text-xs font-medium">Search</span>
              <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 text-[11px] font-mono rounded bg-bg-tertiary border border-border text-text-tertiary">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="xl:hidden p-2 rounded-xl bg-bg-secondary/70 hover:bg-bg-tertiary border border-border text-text-secondary hover:text-text-primary transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet slide-in panel */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm xl:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-16 right-0 bottom-0 z-50 w-72 bg-bg-secondary/95 backdrop-blur-xl border-l border-border p-5 flex flex-col gap-6 xl:hidden"
            >
              <div className="flex flex-col gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-tertiary px-2">
                  Academic Years
                </p>
                {academicYears.map((year) => {
                  const href = `/${year.slug}`;
                  const isActive =
                    pathname === href || pathname.startsWith(`${href}/`);

                  return (
                    <Link
                      key={year.id}
                      href={href}
                      className={cn(
                        'flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-all',
                        isActive
                          ? 'bg-indigo-500/15 border-indigo-500/30 text-text-primary'
                          : 'bg-bg-glass border-border text-text-secondary hover:text-text-primary hover:border-border-hover'
                      )}
                    >
                      <span>{year.name}</span>
                      <span className="text-xs font-mono text-text-tertiary">
                        Sem {year.semesters[0]}–{year.semesters[1]}
                      </span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-auto pt-4 border-t border-border flex items-center justify-between text-xs text-text-tertiary">
                <span>VNIT Nagpur</span>
                <span className="gradient-text font-semibold">VNIT Hub</span>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
