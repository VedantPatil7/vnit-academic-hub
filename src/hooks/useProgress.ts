'use client';

import { useState, useEffect, useCallback } from 'react';
import type { StudentProgress, Subject } from '@/data/schema';
import {
  getProgress,
  getSemesterCompletionStats,
  getSemesterId,
  getSubjectCompletionStats,
  isQuestionSolved as checkQuestionSolved,
  isTopicCompleted,
  subscribeProgress,
  toggleQuestionSolved as toggleQuestionInStore,
  toggleTopicCompleted,
  type CompletionStats,
} from '@/lib/progress';

const EMPTY_PROGRESS: StudentProgress = {
  completedTopics: {},
  semesterProgress: {},
  solvedQuestions: {},
  videoNotes: {},
};

export function useProgress() {
  const [progress, setProgress] = useState<StudentProgress>(EMPTY_PROGRESS);

  useEffect(() => {
    const sync = () => setProgress(getProgress());
    sync();
    return subscribeProgress(sync);
  }, []);

  const toggleTopicComplete = useCallback(
    (topicId: string, semesterId?: string, subjectId?: string) => {
      toggleTopicCompleted(topicId, semesterId, subjectId);
      setProgress(getProgress());
    },
    []
  );

  const toggleQuestionSolved = useCallback(
    (topicId: string, questionId: number) => {
      toggleQuestionInStore(topicId, questionId);
      setProgress(getProgress());
    },
    []
  );

  const isTopicComplete = useCallback(
    (topicId: string, semesterId?: string, subjectId?: string) => {
      if (semesterId && subjectId) {
        return !!progress.semesterProgress?.[semesterId]?.[subjectId]?.[topicId];
      }
      return isTopicCompleted(topicId);
    },
    [progress]
  );

  const isQuestionSolved = useCallback(
    (topicId: string, questionId: number) => {
      const list = progress.solvedQuestions[topicId];
      return list ? list.includes(questionId) : checkQuestionSolved(topicId, questionId);
    },
    [progress.solvedQuestions]
  );

  const getTopicProgress = useCallback(
    (topicId: string, totalQuestions: number) => {
      const solved = (progress.solvedQuestions[topicId] || []).length;
      return totalQuestions > 0 ? Math.round((solved / totalQuestions) * 100) : 0;
    },
    [progress.solvedQuestions]
  );

  const getSubjectStats = useCallback(
    (subject: Subject): CompletionStats =>
      getSubjectCompletionStats(subject, progress),
    [progress]
  );

  const getSemesterStats = useCallback(
    (subjects: Subject[], semesterNumber: number): CompletionStats =>
      getSemesterCompletionStats(subjects, semesterNumber, progress),
    [progress]
  );

  const getSubjectProgress = useCallback(
    (topicIds: string[], semesterNumber?: number, subjectId?: string) => {
      if (topicIds.length === 0) return 0;
      if (semesterNumber !== undefined && subjectId) {
        const semId = getSemesterId(semesterNumber);
        const subjMap = progress.semesterProgress?.[semId]?.[subjectId] ?? {};
        const completed = topicIds.filter((id) => !!subjMap[id]).length;
        return Math.round((completed / topicIds.length) * 100);
      }
      const completed = topicIds.filter((id) => progress.completedTopics[id]).length;
      return Math.round((completed / topicIds.length) * 100);
    },
    [progress]
  );

  return {
    progress,
    toggleTopicComplete,
    toggleQuestionSolved,
    isTopicComplete,
    isQuestionSolved,
    getTopicProgress,
    getSubjectStats,
    getSemesterStats,
    getSubjectProgress,
  };
}
