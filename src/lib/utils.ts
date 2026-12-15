import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[&]/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function deslugify(slug: string): string {
  return slug
    .replace(/-/g, ' ')
    .replace(/\band\b/g, '&')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getYearFromSlug(slug: string): number {
  const match = slug.match(/^(\d)/);
  return match ? parseInt(match[1]) : 1;
}

export function getSemestersForYear(year: number): [number, number] {
  return [(year - 1) * 2 + 1, (year - 1) * 2 + 2];
}

export function formatCredits(credits: number): string {
  return `${credits} Cr`;
}

export function formatLTP(ltp: [number, number, number]): string {
  return `L:${ltp[0]} T:${ltp[1]} P:${ltp[2]}`;
}

export function getSubjectTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    BS: 'Basic Science',
    ES: 'Engineering Science',
    DC: 'Department Core',
    DE: 'Department Elective',
    OC: 'Open Course',
    HM: 'Humanities',
    AU: 'Audit',
  };
  return labels[type] || type;
}

export function getSubjectTypeColor(type: string): string {
  const colors: Record<string, string> = {
    BS: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    ES: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    DC: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    DE: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    OC: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    HM: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    AU: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
  };
  return colors[type] || 'bg-gray-500/10 text-gray-400';
}

export function getDifficultyColor(difficulty: string): string {
  switch (difficulty) {
    case 'Easy':
      return 'difficulty-easy';
    case 'Medium':
      return 'difficulty-medium';
    case 'Exam-Level':
      return 'difficulty-exam';
    default:
      return '';
  }
}

export function calculateProgress(
  completedTopics: Record<string, boolean>,
  topicIds: string[]
): number {
  if (topicIds.length === 0) return 0;
  const completed = topicIds.filter((id) => completedTopics[id]).length;
  return Math.round((completed / topicIds.length) * 100);
}

export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;
}

export function getYouTubeThumbnail(videoId: string): string {
  return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
}
