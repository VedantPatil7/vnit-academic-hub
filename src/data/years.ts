import type { AcademicYear } from './schema';

export const academicYears: AcademicYear[] = [
  {
    id: '1st-year',
    slug: '1st-year',
    name: '1st Year',
    number: 1,
    semesters: [1, 2],
  },
  {
    id: '2nd-year',
    slug: '2nd-year',
    name: '2nd Year',
    number: 2,
    semesters: [3, 4],
  },
  {
    id: '3rd-year',
    slug: '3rd-year',
    name: '3rd Year',
    number: 3,
    semesters: [5, 6],
  },
  {
    id: '4th-year',
    slug: '4th-year',
    name: '4th Year',
    number: 4,
    semesters: [7, 8],
  },
  {
    id: '5th-year',
    slug: '5th-year',
    name: '5th Year (B.Arch)',
    number: 5,
    semesters: [9, 10],
  },
];

export function getAcademicYear(slug: string): AcademicYear | undefined {
  return academicYears.find((y) => y.slug === slug);
}
