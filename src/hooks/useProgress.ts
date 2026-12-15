'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { PROGRESS_STORAGE_KEY } from '@/lib/constants';
import type { StudentProgress } from '@/data/schema';

const DEFAULT_PROGRESS: StudentProgress = {
  completedTopics: {},
  solvedQuestions: {},
  videoNotes: {},
};

export function useProgress() {
  const [progress, setProgress] = useLocalStorage<StudentProgress>(
    PROGRESS_STORAGE_KEY,
    DEFAULT_PROGRESS
  );

  const toggleTopicComplete = useCallback(
    (topicId: string) => {
      setProgress((prev) => ({
        ...prev,
        completedTopics: {
          ...prev.completedTopics,
          [topicId]: !prev.completedTopics[topicId],
        },
      }));
    },
    [setProgress]
  );

  const toggleQuestionSolved = useCallback(
    (topicId: string, questionId: number) => {
      setProgress((prev) => {
        const current = prev.solvedQuestions[topicId] || [];
        const updated = current.includes(questionId)
          ? current.filter((id) => id !== questionId)
          : [...current, questionId];
        return {
          ...prev,
          solvedQuestions: {
            ...prev.solvedQuestions,
            [topicId]: updated,
          },
        };
      });
    },
    [setProgress]
  );

  const isTopicComplete = useCallback(
    (topicId: string) => !!progress.completedTopics[topicId],
    [progress.completedTopics]
  );

  const isQuestionSolved = useCallback(
    (topicId: string, questionId: number) =>
      (progress.solvedQuestions[topicId] || []).includes(questionId),
    [progress.solvedQuestions]
  );

  const getTopicProgress = useCallback(
    (topicId: string, totalQuestions: number) => {
      const solved = (progress.solvedQuestions[topicId] || []).length;
      return totalQuestions > 0 ? Math.round((solved / totalQuestions) * 100) : 0;
    },
    [progress.solvedQuestions]
  );

  const getSubjectProgress = useCallback(
    (topicIds: string[]) => {
      if (topicIds.length === 0) return 0;
      const completed = topicIds.filter((id) => progress.completedTopics[id]).length;
      return Math.round((completed / topicIds.length) * 100);
    },
    [progress.completedTopics]
  );

  return {
    progress,
    toggleTopicComplete,
    toggleQuestionSolved,
    isTopicComplete,
    isQuestionSolved,
    getTopicProgress,
    getSubjectProgress,
  };
}
