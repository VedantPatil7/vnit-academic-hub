// ============================================================
// VNIT Academic Hub — Data Schema
// ============================================================

export interface Department {
  id: string;
  name: string;
  shortName: string;
  icon: string;
  color: string;
  gradient: string;
  totalCredits: number;
  years: number;
  description: string;
}

export interface AcademicYear {
  id: string;
  slug: string;
  name: string;
  number: number;
  semesters: [number, number];
}

export interface Semester {
  number: number;
  year: number;
  subjects: Subject[];
  totalCredits: number;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  type: SubjectType;
  ltp: [number, number, number];
  credits: number;
  topics: Topic[];
  examWeightage?: ExamWeightage;
  departmentId: string;
  semesterNumber: number;
}

export type SubjectType = 'BS' | 'ES' | 'DC' | 'DE' | 'OC' | 'HM' | 'AU';

export interface Topic {
  id: string;
  title: string;
  order: number;
  videos: VideoResource[];
  lectureNotes: string;
  questions: Question[];
  quickFormulas?: string;
  examTags?: ExamTag[];
  estimatedTime?: number;
}

export type ExamTag = 'sessional-1' | 'sessional-2' | 'end-sem';

export interface VideoResource {
  platform: VideoPlatform;
  title: string;
  embedUrl: string;
  duration: string;
  instructor: string;
  fallbackUrl?: string;
  thumbnail?: string;
}

export type VideoPlatform = 'YouTube' | 'NPTEL' | 'MIT OCW' | 'Vimeo' | 'Other';

export interface Question {
  id: number;
  text: string;
  difficulty: Difficulty;
  hint?: string;
  solution: string;
  examTag?: ExamTag;
}

export type Difficulty = 'Easy' | 'Medium' | 'Exam-Level';

export interface ExamWeightage {
  sessional1Topics: string[];
  sessional2Topics: string[];
  endSemTopics: string[];
}

export interface CurriculumScheme {
  id: string;
  name: string;
  year: number;
  isActive: boolean;
}

export type SemesterProgressMap = Record<
  string,
  Record<string, Record<string, boolean>>
>;

export interface StudentProgress {
  completedTopics: Record<string, boolean>;
  semesterProgress: SemesterProgressMap;
  solvedQuestions: Record<string, number[]>;
  videoNotes: Record<string, VideoNote[]>;
  lastVisited?: string;
}

export interface VideoNote {
  timestamp: number;
  text: string;
  createdAt: string;
}

export interface SearchItem {
  type: 'department' | 'subject' | 'topic';
  title: string;
  subtitle: string;
  path: string;
  code?: string;
  year?: string;
  department?: string;
}
