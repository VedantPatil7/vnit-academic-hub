'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Trophy } from 'lucide-react';
import { getAllTopics } from '@/data/curriculum';
import { getCompletedTopicsCount, subscribeProgress } from '@/lib/progress';

interface ProgressTrackerProps {
  topicIds?: string[];
  title?: string;
}

export function ProgressTracker({
  topicIds,
  title = 'Overall Learning Progress',
}: ProgressTrackerProps) {
  const effectiveTopicIds = useMemo(() => {
    if (topicIds) return topicIds;
    return getAllTopics().map((t) => t.id);
  }, [topicIds]);

  const totalTopics = effectiveTopicIds.length;
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    const update = () => {
      setCompletedCount(getCompletedTopicsCount(effectiveTopicIds));
    };
    update();
    return subscribeProgress(update);
  }, [effectiveTopicIds]);

  const percentage =
    totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/15 text-indigo-400">
            {percentage === 100 && totalTopics > 0 ? (
              <Trophy className="h-5 w-5 text-emerald-400" />
            ) : (
              <CheckCircle2 className="h-5 w-5" />
            )}
          </div>
          <div>
            <h3 className="text-sm font-bold text-[var(--text-primary)]">{title}</h3>
            <p className="text-xs text-[var(--text-secondary)]">
              {completedCount} of {totalTopics} topics completed
            </p>
          </div>
        </div>

        <span className="text-lg font-extrabold gradient-text">{percentage}%</span>
      </div>

      {/* Animated Progress Bar */}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06] p-0.5">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400"
        />
      </div>
    </div>
  );
}
