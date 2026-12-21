'use client';

import React from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';

export function AtmosphericBackdrop() {
  const { isAtmospheric, backdrop, videoPaused, introPhase } = useVisualTheme();

  if (!isAtmospheric) return null;

  const isPhase1Dim = introPhase === 1;
  const showWarmBloom = introPhase >= 2;
  const showVideo = backdrop.type === 'video' && !!backdrop.youtubeId && !videoPaused;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#060a0e]"
    >
      {/* Campus Media Layer (Photo or Muted Looping YouTube Film) */}
      <AnimatePresence mode="sync">
        <motion.div
          key={`${backdrop.id}-${showVideo ? 'video' : 'photo'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
          style={{
            filter: isPhase1Dim
              ? 'brightness(0.72) contrast(1.05) saturate(0.82)'
              : backdrop.cssFilter,
            transition: 'filter 900ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Base Photo (always present as poster / static scene with Ken Burns slow zoom) */}
          {backdrop.imageUrl && (
            <Image
              src={backdrop.imageUrl}
              alt={`${backdrop.name} — VNIT Nagpur`}
              fill
              priority
              sizes="100vw"
              className="ken-burns-backdrop object-cover select-none"
            />
          )}

          {/* Muted Looping Borderless YouTube Background Video */}
          {showVideo && backdrop.youtubeId && (
            <div className="absolute inset-0 overflow-hidden">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${backdrop.youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${backdrop.youtubeId}&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1`}
                title={`VNIT Campus Ambient Film — ${backdrop.name}`}
                allow="autoplay; encrypted-media; picture-in-picture"
                tabIndex={-1}
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-0"
                style={{
                  width: 'max(100vw, 177.78vh)',
                  height: 'max(100vh, 56.25vw)',
                }}
              />
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Slate-Teal / Charcoal Editorial Vignette Scrim */}
      <div
        className="absolute inset-0"
        style={{ background: backdrop.tintOverlay }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 42%, rgba(4, 8, 12, 0.72) 100%)',
        }}
      />

      {/* Warm Ambient Illumination Bloom (Phase 2: "Lights turning on inside the scene") */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{
          opacity: showWarmBloom ? 1 : 0,
          background: `radial-gradient(circle at ${backdrop.warmGlowPosition}, rgba(255, 178, 92, 0.22) 0%, rgba(245, 166, 35, 0.08) 32%, transparent 65%)`,
          mixBlendMode: 'screen',
        }}
      />

      {/* Ultra-Subtle Slow-Drifting Mist / Fog Layer */}
      <div className="atmospheric-mist-layer absolute inset-0" />

      {/* 3% Opacity Animated Film-Grain Texture */}
      <div className="atmospheric-film-grain absolute inset-0" />
    </div>
  );
}
