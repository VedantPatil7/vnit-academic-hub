'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Film, Pause, Play, ChevronUp, Check } from 'lucide-react';
import { CAMPUS_BACKDROPS } from '@/lib/campus-backdrops';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';
import { cn } from '@/lib/utils';

export function CampusBackdropDock({ className }: { className?: string }) {
  const {
    isAtmospheric,
    backdrop,
    setBackdropId,
    videoPaused,
    setVideoPaused,
  } = useVisualTheme();
  const [open, setOpen] = useState(false);

  if (!isAtmospheric) return null;

  const photos = CAMPUS_BACKDROPS.filter((b) => b.type === 'photo');
  const videos = CAMPUS_BACKDROPS.filter((b) => b.type === 'video');

  return (
    <div className={cn('relative z-40 inline-flex flex-col items-start', className)}>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mb-2.5 w-80 max-w-[calc(100vw-3rem)] rounded-[20px] border border-white/15 bg-[rgba(10,16,20,0.86)] p-3.5 text-white backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_24px_60px_rgba(0,0,0,0.55)]"
          >
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-white/60">
                VNIT Campus Backdrops
              </span>
              {backdrop.type === 'video' && (
                <button
                  type="button"
                  onClick={() => setVideoPaused(!videoPaused)}
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white hover:bg-white/20 transition-colors"
                >
                  {videoPaused ? (
                    <>
                      <Play className="h-3 w-3" />
                      <span>Resume Film</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3 w-3" />
                      <span>Pause Film</span>
                    </>
                  )}
                </button>
              )}
            </div>

            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              <div>
                <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-amber-400/90">
                  <Film className="h-3 w-3" />
                  <span>Live Campus Films (Looping)</span>
                </div>
                <div className="space-y-1">
                  {videos.map((v) => {
                    const active = backdrop.id === v.id;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => {
                          setBackdropId(v.id);
                          setOpen(false);
                        }}
                        className={cn(
                          'flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors',
                          active
                            ? 'bg-white/15 text-white border border-white/25'
                            : 'text-white/75 hover:bg-white/10 hover:text-white border border-transparent'
                        )}
                      >
                        <div className="min-w-0">
                          <div className="font-semibold truncate">{v.name}</div>
                          <div className="text-[10px] text-white/55 truncate">{v.location}</div>
                        </div>
                        {active && <Check className="h-3.5 w-3.5 shrink-0 text-amber-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-white/10 pt-2.5">
                <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-white/60">
                  <Camera className="h-3 w-3" />
                  <span>Curated Campus Photos</span>
                </div>
                <div className="space-y-1">
                  {photos.map((p) => {
                    const active = backdrop.id === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          setBackdropId(p.id);
                          setOpen(false);
                        }}
                        className={cn(
                          'flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs transition-colors',
                          active
                            ? 'bg-white/15 text-white border border-white/25'
                            : 'text-white/75 hover:bg-white/10 hover:text-white border border-transparent'
                        )}
                      >
                        <div className="min-w-0">
                          <div className="font-semibold truncate">{p.name}</div>
                          <div className="text-[10px] text-white/55 truncate">{p.location}</div>
                        </div>
                        {active && <Check className="h-3.5 w-3.5 shrink-0 text-amber-400" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Compact Frosted Glass Backdrop Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[rgba(10,16,20,0.58)] px-3.5 py-1.5 text-xs font-medium text-white/90 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_12px_30px_rgba(0,0,0,0.35)] hover:border-white/30 hover:text-white transition-all"
      >
        <span
          className={cn(
            'h-2 w-2 rounded-full shrink-0',
            backdrop.type === 'video' && !videoPaused
              ? 'bg-emerald-400 animate-pulse'
              : 'bg-amber-400'
          )}
        />
        <span className="truncate max-w-[190px] sm:max-w-[240px]">
          {backdrop.type === 'video' && videoPaused
            ? `Paused · ${backdrop.name}`
            : backdrop.presetLabel}
        </span>
        <ChevronUp
          className={cn(
            'h-3.5 w-3.5 text-white/60 transition-transform',
            open && 'rotate-180'
          )}
        />
      </button>
    </div>
  );
}
