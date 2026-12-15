'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, Minimize2, Play, Clock, User, Tv, ExternalLink, AlertTriangle } from 'lucide-react';
import type { VideoResource } from '@/data/schema';
import { cn } from '@/lib/utils';

interface VideoPlayerProps {
  videos: VideoResource[];
  onTheaterToggle?: () => void;
  isTheater?: boolean;
}

export function VideoPlayer({
  videos,
  onTheaterToggle,
  isTheater = false,
}: VideoPlayerProps) {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [embedWarning, setEmbedWarning] = useState(false);

  useEffect(() => {
    setEmbedWarning(false);
    if (activeVideoIndex >= videos.length) {
      setActiveVideoIndex(0);
    }
  }, [videos.length, activeVideoIndex]);

  if (!videos || videos.length === 0) {
    return (
      <div className="glass-card flex aspect-video w-full items-center justify-center rounded-2xl p-8 text-center">
        <div>
          <Tv className="mx-auto mb-3 h-10 w-10 text-[var(--text-tertiary)]" />
          <p className="text-sm font-medium text-[var(--text-secondary)]">
            No video lectures available for this topic yet.
          </p>
        </div>
      </div>
    );
  }

  const activeVideo = videos[activeVideoIndex] ?? videos[0];
  const watchFallbackUrl =
    activeVideo.fallbackUrl ||
    activeVideo.embedUrl
      .replace('https://www.youtube-nocookie.com/embed/', 'https://www.youtube.com/watch?v=')
      .replace('https://www.youtube.com/embed/', 'https://www.youtube.com/watch?v=');

  return (
    <div className="w-full space-y-3">
      {/* Option 1 / Option 2 Switcher Bar Above Player */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {videos.map((video, index) => {
          const isActive = index === activeVideoIndex;
          return (
            <button
              key={`${video.title}-${index}`}
              type="button"
              onClick={() => {
                setActiveVideoIndex(index);
                setEmbedWarning(false);
              }}
              className={cn(
                'group relative flex min-h-[84px] flex-col justify-between gap-1.5 rounded-xl border p-3.5 text-left transition-all duration-200',
                isActive
                  ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border-indigo-500/40 shadow-[0_0_20px_-6px_rgba(99,102,241,0.35)]'
                  : 'border-[var(--border-color)] bg-[var(--bg-glass)] hover:border-[var(--border-hover)] hover:bg-white/[0.04]'
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={cn(
                      'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide',
                      isActive
                        ? 'bg-indigo-500/15 dark:bg-indigo-500/25 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30'
                        : 'bg-black/5 dark:bg-white/5 text-[var(--text-secondary)] border border-[var(--border-color)]'
                    )}
                  >
                    <Play className="h-2.5 w-2.5 fill-current" />
                    {video.platform}
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--text-tertiary)]">
                    Option {index + 1}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--text-secondary)]">
                  <Clock className="h-3 w-3 text-purple-400/80" />
                  {video.duration}
                </span>
              </div>

              <p
                className={cn(
                  'line-clamp-1 text-sm font-semibold transition-colors',
                  isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                )}
              >
                {video.title}
              </p>

              <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1 truncate">
                  <User className="h-3.5 w-3.5 shrink-0 text-indigo-400/80" />
                  <span className="truncate">{video.instructor}</span>
                </span>
                {isActive && (
                  <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-300">
                    Playing
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Glowing gradient border container */}
      <div className="relative rounded-2xl p-[1.5px] bg-gradient-to-br from-indigo-500/50 via-purple-500/40 to-cyan-500/40 shadow-[0_0_40px_-12px_rgba(99,102,241,0.45)]">
        <div className="relative w-full overflow-hidden rounded-2xl aspect-video bg-[#08080e]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeVideoIndex}-${activeVideo.embedUrl}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              className="absolute inset-0 h-full w-full"
            >
              <iframe
                src={activeVideo.embedUrl}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                onError={() => setEmbedWarning(true)}
                className="absolute inset-0 h-full w-full rounded-2xl border-0"
              />
            </motion.div>
          </AnimatePresence>

          {/* Theater mode toggle button in top-right corner */}
          {onTheaterToggle && (
            <button
              type="button"
              onClick={onTheaterToggle}
              aria-label={isTheater ? 'Exit theater mode' : 'Enter theater mode'}
              title={isTheater ? 'Exit Theater Mode (Esc)' : 'Theater Mode'}
              className={cn(
                'absolute right-3 top-3 z-20 flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium',
                'border border-white/15 bg-black/65 text-white/90 backdrop-blur-md',
                'transition-all duration-200 hover:border-indigo-400/50 hover:bg-indigo-500/30 hover:text-white'
              )}
            >
              {isTheater ? (
                <>
                  <Minimize2 className="h-4 w-4" />
                  <span className="hidden sm:inline">Exit Theater</span>
                </>
              ) : (
                <>
                  <Maximize2 className="h-4 w-4" />
                  <span className="hidden sm:inline">Theater</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Fallback & Source Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-1.5">
          {embedWarning ? (
            <>
              <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
              <span className="text-amber-300">
                Embed playback seems blocked on this network.
              </span>
            </>
          ) : (
            <span>
              In-page player • Switch between Option 1 &amp; Option 2 above anytime
            </span>
          )}
        </span>

        <a
          href={watchFallbackUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
        >
          <span>Playback issue? Open on {activeVideo.platform}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
