import Link from 'next/link';
import { GraduationCap, ExternalLink } from 'lucide-react';
import { VNIT_INFO } from '@/lib/constants';
import { academicYears } from '@/data/years';

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-primary/70 backdrop-blur-xl mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand & Institute Info */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-indigo-400" />
              </div>
              <span className="text-base font-bold gradient-text">
                VNIT Academic Hub
              </span>
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed">
              {VNIT_INFO.name} ({VNIT_INFO.shortName})
              <br />
              {VNIT_INFO.location}
            </p>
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
          <p>
            Visvesvaraya National Institute of Technology, Nagpur
          </p>
        </div>
      </div>
    </footer>
  );
}
