import type { StudentProgress } from '@/data/schema';
import { PROGRESS_STORAGE_KEY } from '@/lib/constants';

export const PROGRESS_EVENT = 'vnit-progress-updated';

const DEFAULT_PROGRESS: StudentProgress = {
  completedTopics: {},
  solvedQuestions: {},
  videoNotes: {},
};

export function getProgress(): StudentProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudentProgress>;
    return {
      completedTopics: parsed.completedTopics ?? {},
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

export function isTopicCompleted(topicId: string): boolean {
  return !!getProgress().completedTopics[topicId];
}

export function setTopicCompleted(topicId: string, completed: boolean): StudentProgress {
  const current = getProgress();
  const updated: StudentProgress = {
    ...current,
    completedTopics: {
      ...current.completedTopics,
      [topicId]: completed,
    },
  };
  saveProgress(updated);
  return updated;
}

export function toggleTopicCompleted(topicId: string): boolean {
  const nextValue = !isTopicCompleted(topicId);
  setTopicCompleted(topicId, nextValue);
  return nextValue;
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
