import type { Subject, Topic } from '@/data/schema';
import { semester1Subjects } from './first-year/semester-1';
import { semester2Subjects } from './first-year/semester-2';
import { cseSemester3 } from './cse/semester-3';
import { cseSemester4 } from './cse/semester-4';
import { cseSemester5 } from './cse/semester-5';
import { cseSemester6 } from './cse/semester-6';
import { cseSemester7 } from './cse/semester-7';
import { cseSemester8 } from './cse/semester-8';
import { eceSemester3 } from './ece/semester-3';
import { eceSemester4 } from './ece/semester-4';
import { mechSemester3 } from './mechanical/semester-3';
import { mechSemester4 } from './mechanical/semester-4';
import { civilSemester3 } from './civil/semester-3';
import { civilSemester4 } from './civil/semester-4';
import { aidsSemester3 } from './ai-ds/semester-3';
import { aidsSemester4 } from './ai-ds/semester-4';
import { eeeSemester3, eeeSemester4 } from './eee/semesters';
import { chemicalSemester3, chemicalSemester4 } from './chemical/semesters';
import { mmeSemester3, mmeSemester4 } from './metallurgical/semesters';
import { miningSemester3, miningSemester4 } from './mining/semesters';
import {
  archSemester3,
  archSemester4,
  archSemester9,
  archSemester10,
} from './architecture/semesters';

const curriculumMap: Record<string, Record<number, Subject[]>> = {
  common: { 1: semester1Subjects, 2: semester2Subjects },
  cse: {
    3: cseSemester3,
    4: cseSemester4,
    5: cseSemester5,
    6: cseSemester6,
    7: cseSemester7,
    8: cseSemester8,
  },
  ece: { 3: eceSemester3, 4: eceSemester4 },
  mechanical: { 3: mechSemester3, 4: mechSemester4 },
  civil: { 3: civilSemester3, 4: civilSemester4 },
  'ai-ds': { 3: aidsSemester3, 4: aidsSemester4 },
  eee: { 3: eeeSemester3, 4: eeeSemester4 },
  chemical: { 3: chemicalSemester3, 4: chemicalSemester4 },
  metallurgical: { 3: mmeSemester3, 4: mmeSemester4 },
  mining: { 3: miningSemester3, 4: miningSemester4 },
  architecture: {
    3: archSemester3,
    4: archSemester4,
    9: archSemester9,
    10: archSemester10,
  },
};

export function getSubjectsForSemester(departmentId: string, semesterNumber: number): Subject[] {
  return curriculumMap[departmentId]?.[semesterNumber] || [];
}

export function getAllSubjects(): Subject[] {
  return Object.values(curriculumMap).flatMap((semesters) => Object.values(semesters).flat());
}

export function getSubject(departmentId: string, subjectId: string): Subject | undefined {
  const allSemesters = curriculumMap[departmentId];
  if (!allSemesters) return undefined;
  for (const subjects of Object.values(allSemesters)) {
    const found = subjects.find((s) => s.id === subjectId);
    if (found) return found;
  }
  return undefined;
}

export function getTopic(departmentId: string, subjectId: string, topicId: string): Topic | undefined {
  const subject = getSubject(departmentId, subjectId);
  if (!subject) return undefined;
  return subject.topics.find((t) => t.id === topicId);
}

export function getAllTopics(): Topic[] {
  return getAllSubjects().flatMap((subject) => subject.topics);
}
