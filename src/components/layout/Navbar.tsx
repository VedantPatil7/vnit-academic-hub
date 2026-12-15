'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, GraduationCap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { academicYears } from '@/data/years';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile drawer on route change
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

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-bg-primary/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Left: Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-cyan-500/20 border border-indigo-500/30 flex items-center justify-center group-hover:border-indigo-400/60 transition-colors">
              <GraduationCap className="w-5 h-5 text-indigo-400" />
            </div>
            <span className="text-lg font-bold tracking-tight gradient-text">
              VNIT Hub
            </span>
          </Link>

          {/* Center: Year navigation tabs (Desktop) */}
          <nav
            aria-label="Academic Years"
            className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-bg-secondary/60 border border-border"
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
                    'relative px-3.5 py-1.5 rounded-lg text-sm font-medium transition-colors',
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

          {/* Right: Search, ThemeToggle, Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleOpenSearch}
              aria-label="Open search"
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-bg-secondary/70 hover:bg-bg-tertiary border border-border hover:border-border-hover text-text-secondary hover:text-text-primary text-sm transition-all"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline text-xs font-medium">Search</span>
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[11px] font-mono rounded bg-bg-tertiary border border-border text-text-tertiary">
                ⌘K
              </kbd>
            </button>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 rounded-xl bg-bg-secondary/70 hover:bg-bg-tertiary border border-border text-text-secondary hover:text-text-primary transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-in panel */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm md:hidden"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-16 right-0 bottom-0 z-50 w-72 bg-bg-secondary/95 backdrop-blur-xl border-l border-border p-5 flex flex-col gap-6 md:hidden"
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
