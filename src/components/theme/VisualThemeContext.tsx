'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  CAMPUS_BACKDROPS,
  DEFAULT_CAMPUS_BACKDROP,
  getCampusBackdrop,
  type CampusBackdrop,
} from '@/lib/campus-backdrops';

export type VisualTheme = 'spatial-3d' | 'atmospheric-glass';

export const VISUAL_THEME_STORAGE_KEY = 'vnit_hub_theme';
export const CAMPUS_BACKDROP_STORAGE_KEY = 'vnit_hub_campus_backdrop';

interface VisualThemeContextValue {
  visualTheme: VisualTheme;
  setVisualTheme: (theme: VisualTheme) => void;
  isAtmospheric: boolean;
  backdrop: CampusBackdrop;
  setBackdropId: (id: string) => void;
  cycleBackdrop: () => void;
  videoPaused: boolean;
  setVideoPaused: (paused: boolean) => void;
  introRunId: number;
  introPhase: number; // 1: frame-trace, 2: ambient bloom, 3: headline reveal, 4: full ui ready
  introPercent: number; // 0..100 synced to SVG border trace
  replayIntro: () => void;
}

const VisualThemeContext = createContext<VisualThemeContextValue>({
  visualTheme: 'spatial-3d',
  setVisualTheme: () => {},
  isAtmospheric: false,
  backdrop: DEFAULT_CAMPUS_BACKDROP,
  setBackdropId: () => {},
  cycleBackdrop: () => {},
  videoPaused: false,
  setVideoPaused: () => {},
  introRunId: 0,
  introPhase: 4,
  introPercent: 100,
  replayIntro: () => {},
});

export function useVisualTheme() {
  return useContext(VisualThemeContext);
}

export function VisualThemeProvider({ children }: { children: ReactNode }) {
  const [visualTheme, setVisualThemeState] = useState<VisualTheme>('spatial-3d');
  const [backdropId, setBackdropIdState] = useState<string>(DEFAULT_CAMPUS_BACKDROP.id);
  const [videoPaused, setVideoPaused] = useState(false);
  const [introRunId, setIntroRunId] = useState(0);
  const [introPhase, setIntroPhase] = useState(4);
  const [introPercent, setIntroPercent] = useState(100);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted theme & campus backdrop from localStorage
  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(VISUAL_THEME_STORAGE_KEY);
      if (savedTheme === 'spatial-3d' || savedTheme === 'atmospheric-glass') {
        setVisualThemeState(savedTheme);
        if (savedTheme === 'atmospheric-glass') {
          setIntroRunId((n) => n + 1);
        }
      }
      const savedBackdrop = window.localStorage.getItem(CAMPUS_BACKDROP_STORAGE_KEY);
      if (savedBackdrop) {
        setBackdropIdState(savedBackdrop);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  // Sync data-visual-theme attribute on <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-visual-theme', visualTheme);
  }, [visualTheme]);

  // Run 4-phase intro choreography whenever introRunId increments in Atmospheric Glass mode
  useEffect(() => {
    if (!hydrated || visualTheme !== 'atmospheric-glass' || introRunId === 0) {
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setIntroPercent(100);
      setIntroPhase(4);
      return;
    }

    setIntroPercent(0);
    setIntroPhase(1);

    let rafId = 0;
    const startTime = performance.now();
    const traceDuration = 1500;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / traceDuration);
      // Smooth slight easeOutQuad for crisp 0-100% counting
      const eased = 1 - (1 - raw) * (1 - raw);
      setIntroPercent(Math.round(eased * 100));

      if (raw < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setIntroPercent(100);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const t2 = window.setTimeout(() => setIntroPhase(2), 1500);
    const t3 = window.setTimeout(() => setIntroPhase(3), 1650);
    const t4 = window.setTimeout(() => setIntroPhase(4), 1850);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [introRunId, visualTheme, hydrated]);

  const setVisualTheme = useCallback((next: VisualTheme) => {
    setVisualThemeState(next);
    try {
      window.localStorage.setItem(VISUAL_THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    if (next === 'atmospheric-glass') {
      setIntroRunId((n) => n + 1);
    } else {
      setIntroPercent(100);
      setIntroPhase(4);
    }
  }, []);

  const replayIntro = useCallback(() => {
    if (visualTheme !== 'atmospheric-glass') return;
    setIntroRunId((n) => n + 1);
  }, [visualTheme]);

  const setBackdropId = useCallback((id: string) => {
    setBackdropIdState(id);
    setVideoPaused(false);
    try {
      window.localStorage.setItem(CAMPUS_BACKDROP_STORAGE_KEY, id);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const cycleBackdrop = useCallback(() => {
    const idx = CAMPUS_BACKDROPS.findIndex((b) => b.id === backdropId);
    const next = CAMPUS_BACKDROPS[(idx + 1) % CAMPUS_BACKDROPS.length];
    setBackdropId(next.id);
  }, [backdropId, setBackdropId]);

  const backdrop = useMemo(() => getCampusBackdrop(backdropId), [backdropId]);

  return (
    <VisualThemeContext.Provider
      value={{
        visualTheme,
        setVisualTheme,
        isAtmospheric: visualTheme === 'atmospheric-glass',
        backdrop,
        setBackdropId,
        cycleBackdrop,
        videoPaused,
        setVideoPaused,
        introRunId,
        introPhase,
        introPercent,
        replayIntro,
      }}
    >
      {children}
    </VisualThemeContext.Provider>
  );
}
