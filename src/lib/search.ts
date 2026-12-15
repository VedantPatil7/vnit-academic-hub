import Fuse from 'fuse.js';
import type { SearchItem } from '@/data/schema';
import { departments } from '@/data/departments';
import { getAllSubjects } from '@/data/curriculum';

export function getYearSlugFromSemester(semesterNumber: number): string {
  if (semesterNumber <= 2) return '1st-year';
  if (semesterNumber <= 4) return '2nd-year';
  if (semesterNumber <= 6) return '3rd-year';
  if (semesterNumber <= 8) return '4th-year';
  return '5th-year';
}

export function buildSearchIndex(): SearchItem[] {
  const items: SearchItem[] = [];

  for (const dept of departments) {
    items.push({
      type: 'department',
      title: dept.name,
      subtitle: `${dept.shortName} • ${dept.description}`,
      path: `/2nd-year/${dept.id}`,
      code: dept.shortName,
      department: dept.id,
    });
  }

  const subjects = getAllSubjects();
  for (const subject of subjects) {
    const yearSlug = getYearSlugFromSemester(subject.semesterNumber);
    const deptPath =
      subject.semesterNumber <= 2 && subject.departmentId === 'common'
        ? 'cse'
        : subject.departmentId;
    const subjectPath = `/${yearSlug}/${deptPath}/${subject.id}`;

    items.push({
      type: 'subject',
      title: subject.name,
      subtitle: `${subject.code} • Sem ${subject.semesterNumber} • ${subject.credits} Credits`,
      path: subjectPath,
      code: subject.code,
      year: yearSlug,
      department: deptPath,
    });

    for (const topic of subject.topics) {
      items.push({
        type: 'topic',
        title: topic.title,
        subtitle: `${subject.code} — ${subject.name}`,
        path: `${subjectPath}/${topic.id}`,
        code: subject.code,
        year: yearSlug,
        department: deptPath,
      });
    }
  }

  return items;
}

let cachedFuse: Fuse<SearchItem> | null = null;
let cachedIndexRef: SearchItem[] | null = null;

export function searchItems(query: string, index: SearchItem[]): SearchItem[] {
  const trimmed = query.trim();
  if (!trimmed) return [];

  if (!cachedFuse || cachedIndexRef !== index) {
    cachedFuse = new Fuse(index, {
      keys: [
        { name: 'code', weight: 0.45 },
        { name: 'title', weight: 0.4 },
        { name: 'subtitle', weight: 0.15 },
      ],
      threshold: 0.35,
      ignoreLocation: true,
      minMatchCharLength: 1,
    });
    cachedIndexRef = index;
  }

  return cachedFuse.search(trimmed, { limit: 30 }).map((result) => result.item);
}

export interface GroupedSearchResults {
  departments: SearchItem[];
  subjects: SearchItem[];
  topics: SearchItem[];
}

export function groupSearchResults(results: SearchItem[]): GroupedSearchResults {
  return {
    departments: results.filter((r) => r.type === 'department'),
    subjects: results.filter((r) => r.type === 'subject'),
    topics: results.filter((r) => r.type === 'topic'),
  };
}
