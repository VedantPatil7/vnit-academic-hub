import type { SemesterProgressMap, StudentProgress, Subject } from '@/data/schema';
import { getAllSubjects } from '@/data/curriculum';
import { PROGRESS_STORAGE_KEY } from '@/lib/constants';

export const PROGRESS_EVENT = 'vnit-progress-updated';

const DEFAULT_PROGRESS: StudentProgress = {
  completedTopics: {},
  semesterProgress: {},
  solvedQuestions: {},
  videoNotes: {},
};

export function getSemesterId(semesterNumber: number): string {
  return `sem-${semesterNumber}`;
}

function findTopicLocation(
  topicId: string
): { semesterId: string; subjectId: string } | null {
  const subjects = getAllSubjects();
  for (const subj of subjects) {
    if (subj.topics.some((t) => t.id === topicId)) {
      return {
        semesterId: getSemesterId(subj.semesterNumber),
        subjectId: subj.id,
      };
    }
  }
  return null;
}

function migrateLegacyProgress(
  completedTopics: Record<string, boolean>,
  existingSemesterProgress?: SemesterProgressMap
): SemesterProgressMap {
  const scoped: SemesterProgressMap = existingSemesterProgress
    ? JSON.parse(JSON.stringify(existingSemesterProgress))
    : {};

  for (const [topicId, isDone] of Object.entries(completedTopics)) {
    if (!isDone) continue;
    const loc = findTopicLocation(topicId);
    if (!loc) continue;
    if (!scoped[loc.semesterId]) scoped[loc.semesterId] = {};
    if (!scoped[loc.semesterId][loc.subjectId]) {
      scoped[loc.semesterId][loc.subjectId] = {};
    }
    if (scoped[loc.semesterId][loc.subjectId][topicId] === undefined) {
      scoped[loc.semesterId][loc.subjectId][topicId] = true;
    }
  }

  return scoped;
}

export function getProgress(): StudentProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    const completedTopics = parsed.completedTopics ?? {};
    const semesterProgress = migrateLegacyProgress(
      completedTopics,
      parsed.semesterProgress
    );

    return {
      completedTopics,
      semesterProgress,
      solvedQuestions: parsed.solvedQuestions ?? {},
      videoNotes:
        parsed.videoNotes && !Array.isArray(parsed.videoNotes)
          ? parsed.videoNotes
          : {},
      lastVisited: parsed.lastVisited,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: StudentProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    window.dispatchEvent(new CustomEvent(PROGRESS_EVENT));
  } catch (error) {
    console.warn('Failed to save progress to localStorage:', error);
  }
}

export function isTopicCompleted(
  topicId: string,
  semesterId?: string,
  subjectId?: string
): boolean {
  const progress = getProgress();
  if (semesterId && subjectId) {
    return !!progress.semesterProgress?.[semesterId]?.[subjectId]?.[topicId];
  }
  const loc = findTopicLocation(topicId);
  if (loc) {
    return !!progress.semesterProgress?.[loc.semesterId]?.[loc.subjectId]?.[topicId];
  }
  return !!progress.completedTopics[topicId];
}

export function setTopicCompleted(
  topicId: string,
  completed: boolean,
  semesterId?: string,
  subjectId?: string
): StudentProgress {
  const current = getProgress();
  const resolved =
    semesterId && subjectId
      ? { semesterId, subjectId }
      : findTopicLocation(topicId);

  const nextSemesterProgress: SemesterProgressMap = {
    ...current.semesterProgress,
  };

  if (resolved) {
    const prevSem = nextSemesterProgress[resolved.semesterId] ?? {};
    const prevSubj = prevSem[resolved.subjectId] ?? {};
    nextSemesterProgress[resolved.semesterId] = {
      ...prevSem,
      [resolved.subjectId]: {
        ...prevSubj,
        [topicId]: completed,
      },
    };
  }

  const updated: StudentProgress = {
    ...current,
    completedTopics: {
      ...current.completedTopics,
      [topicId]: completed,
    },
    semesterProgress: nextSemesterProgress,
  };
  saveProgress(updated);
  return updated;
}

export function toggleTopicCompleted(
  topicId: string,
  semesterId?: string,
  subjectId?: string
): boolean {
  const nextValue = !isTopicCompleted(topicId, semesterId, subjectId);
  setTopicCompleted(topicId, nextValue, semesterId, subjectId);
  return nextValue;
}

export interface CompletionStats {
  completed: number;
  total: number;
  percentage: number;
}

export function getSubjectCompletionStats(
  subject: Subject,
  progressInput?: StudentProgress
): CompletionStats {
  const total = subject.topics.length;
  if (total === 0) return { completed: 0, total: 0, percentage: 0 };

  const progress = progressInput ?? getProgress();
  const semId = getSemesterId(subject.semesterNumber);
  const subjectMap = progress.semesterProgress?.[semId]?.[subject.id] ?? {};

  const completed = subject.topics.filter((t) => !!subjectMap[t.id]).length;
  return {
    completed,
    total,
    percentage: Math.round((completed / total) * 100),
  };
}

export function getSemesterCompletionStats(
  subjects: Subject[],
  semesterNumber: number,
  progressInput?: StudentProgress
): CompletionStats {
  const progress = progressInput ?? getProgress();
  const semId = getSemesterId(semesterNumber);
  const semMap = progress.semesterProgress?.[semId] ?? {};

  let completed = 0;
  let total = 0;

  for (const subject of subjects) {
    if (subject.semesterNumber !== semesterNumber) continue;
    const subjMap = semMap[subject.id] ?? {};
    total += subject.topics.length;
    completed += subject.topics.filter((t) => !!subjMap[t.id]).length;
  }

  return {
    completed,
    total,
    percentage: total > 0 ? Math.round((completed / total) * 100) : 0,
  };
}

export function getSolvedQuestions(topicId: string): number[] {
  return getProgress().solvedQuestions[topicId] ?? [];
}

export function isQuestionSolved(topicId: string, questionId: number): boolean {
  return getSolvedQuestions(topicId).includes(questionId);
}

export function toggleQuestionSolved(topicId: string, questionId: number): number[] {
  const current = getProgress();
  const existing = current.solvedQuestions[topicId] ?? [];
  const nextList = existing.includes(questionId)
    ? existing.filter((id) => id !== questionId)
    : [...existing, questionId];

  const updated: StudentProgress = {
    ...current,
    solvedQuestions: {
      ...current.solvedQuestions,
      [topicId]: nextList,
    },
  };
  saveProgress(updated);
  return nextList;
}

export function getCompletedTopicsCount(topicIds?: string[]): number {
  const { completedTopics } = getProgress();
  if (topicIds) {
    return topicIds.filter((id) => !!completedTopics[id]).length;
  }
  return Object.values(completedTopics).filter(Boolean).length;
}

export function getTotalSolvedQuestionsCount(): number {
  const { solvedQuestions } = getProgress();
  return Object.values(solvedQuestions).reduce(
    (sum, ids) => sum + (Array.isArray(ids) ? ids.length : 0),
    0
  );
}

export function setLastVisited(path: string): void {
  const current = getProgress();
  saveProgress({
    ...current,
    lastVisited: path,
  });
}

export function subscribeProgress(onUpdate: () => void): () => void {
  if (typeof window === 'undefined') return () => {};

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === PROGRESS_STORAGE_KEY) {
      onUpdate();
    }
  };

  window.addEventListener('storage', handleStorage);
  window.addEventListener(PROGRESS_EVENT, onUpdate);

  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(PROGRESS_EVENT, onUpdate);
  };
}
