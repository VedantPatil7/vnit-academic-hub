'use client';

import Link from 'next/link';
import { GraduationCap, ExternalLink, Sparkles } from 'lucide-react';
import { VNIT_INFO } from '@/lib/constants';
import { academicYears } from '@/data/years';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';
import { CampusBackdropDock } from '@/components/atmospheric/CampusBackdropDock';
import { cn } from '@/lib/utils';

export function Footer() {
  const { isAtmospheric } = useVisualTheme();

  return (
    <footer
      className={cn(
        'mt-20 border-t backdrop-blur-xl transition-colors',
        isAtmospheric
          ? 'border-white/14 bg-[rgba(10,16,20,0.62)] text-white'
          : 'border-border bg-bg-primary/70'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand & Institute Info */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              {isAtmospheric ? (
                <div className="w-8 h-8 rounded-full border border-amber-400/35 bg-amber-400/15 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-[#F5A623]" />
                </div>
              ) : (
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-indigo-400" />
                </div>
              )}
              <span
                className={cn(
                  'text-base font-bold',
                  isAtmospheric ? 'text-white' : 'gradient-text'
                )}
              >
                VNIT Academic Hub
              </span>
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed">
              {VNIT_INFO.name} ({VNIT_INFO.shortName})
              <br />
              {VNIT_INFO.location}
            </p>
            {isAtmospheric && (
              <div className="pt-1">
                <CampusBackdropDock />
              </div>
            )}
          </div>

          {/* Quick Year Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
              Academic Years
            </h3>
            <ul className="grid grid-cols-2 gap-2">
              {academicYears.map((year) => (
                <li key={year.id}>
                  <Link
                    href={`/${year.slug}`}
                    className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                  >
                    {year.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-tertiary">
              Institute Resources
            </h3>
            <div className="flex flex-col gap-2">
              <a
                href={VNIT_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors w-fit"
              >
                <span>VNIT Official Website</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={VNIT_INFO.curriculumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text-primary transition-colors w-fit"
              >
                <span>Academic Curriculum</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-tertiary">
          <p className="font-medium text-text-secondary">
            Built for VNIT students
          </p>
          <p>Visvesvaraya National Institute of Technology, Nagpur</p>
        </div>
      </div>
    </footer>
  );
}
