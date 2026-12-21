'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  AUTO_DRIFT_PALETTES,
  DEFAULT_COSMIC_PALETTE,
  getSubjectPalette,
  lerpRgbTuple,
  rgbTupleToHex,
  type SubjectPalette,
} from '@/lib/subject-palette';

interface SpatialContextValue {
  activePalette: SubjectPalette;
  activeSubjectKey: string | null;
  setActiveSubjectKey: (key: string | null) => void;
  autoColorDrift: boolean;
  setAutoColorDrift: (enabled: boolean) => void;
  readingFocusMode: boolean;
  setReadingFocusMode: (enabled: boolean) => void;
  warpBurstToken: number;
  triggerWarpBurst: () => void;
  isRecedingHub: boolean;
  setIsRecedingHub: (receding: boolean) => void;
  prefersReducedMotion: boolean;
}

const SpatialContext = createContext<SpatialContextValue>({
  activePalette: DEFAULT_COSMIC_PALETTE,
  activeSubjectKey: null,
  setActiveSubjectKey: () => {},
  autoColorDrift: true,
  setAutoColorDrift: () => {},
  readingFocusMode: false,
  setReadingFocusMode: () => {},
  warpBurstToken: 0,
  triggerWarpBurst: () => {},
  isRecedingHub: false,
  setIsRecedingHub: () => {},
  prefersReducedMotion: false,
});

export function useSpatial() {
  return useContext(SpatialContext);
}

const DRIFT_STORAGE_KEY = 'vnit-hub-auto-color-drift';
const FOCUS_STORAGE_KEY = 'vnit-hub-reading-focus';

export function SpatialProvider({ children }: { children: ReactNode }) {
  const [activeSubjectKey, setActiveSubjectKey] = useState<string | null>(null);
  const [autoColorDrift, setAutoColorDriftState] = useState(true);
  const [readingFocusMode, setReadingFocusModeState] = useState(false);
  const [driftIndex, setDriftIndex] = useState(0);
  const [warpBurstToken, setWarpBurstToken] = useState(0);
  const [isRecedingHub, setIsRecedingHub] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  // Hydrate preferences & reduced motion listener
  useEffect(() => {
    try {
      const savedDrift = window.localStorage.getItem(DRIFT_STORAGE_KEY);
      if (savedDrift !== null) setAutoColorDriftState(JSON.parse(savedDrift));
      const savedFocus = window.localStorage.getItem(FOCUS_STORAGE_KEY);
      if (savedFocus !== null) setReadingFocusModeState(JSON.parse(savedFocus));
    } catch {
      // Ignore storage errors
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  const setAutoColorDrift = useCallback((enabled: boolean) => {
    setAutoColorDriftState(enabled);
    try {
      window.localStorage.setItem(DRIFT_STORAGE_KEY, JSON.stringify(enabled));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setReadingFocusMode = useCallback((enabled: boolean) => {
    setReadingFocusModeState(enabled);
    try {
      window.localStorage.setItem(FOCUS_STORAGE_KEY, JSON.stringify(enabled));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const triggerWarpBurst = useCallback(() => {
    if (prefersReducedMotion) return;
    setWarpBurstToken((t) => t + 1);
  }, [prefersReducedMotion]);

  // Cycle cosmic drift palettes when on hub (no subject locked) and Auto Color Drift enabled
  useEffect(() => {
    if (!autoColorDrift || activeSubjectKey || prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setDriftIndex((prev) => (prev + 1) % AUTO_DRIFT_PALETTES.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [autoColorDrift, activeSubjectKey, prefersReducedMotion]);

  const activePalette = useMemo<SubjectPalette>(() => {
    if (activeSubjectKey) {
      return getSubjectPalette(activeSubjectKey);
    }
    if (autoColorDrift) {
      return AUTO_DRIFT_PALETTES[driftIndex] ?? DEFAULT_COSMIC_PALETTE;
    }
    return DEFAULT_COSMIC_PALETTE;
  }, [activeSubjectKey, autoColorDrift, driftIndex]);

  // Smoothly interpolate CSS accent variables (--primary, --secondary, RGB tuples)
  const currentPrimaryRgb = useRef<[number, number, number]>(DEFAULT_COSMIC_PALETTE.primaryRgb);
  const currentSecondaryRgb = useRef<[number, number, number]>(DEFAULT_COSMIC_PALETTE.secondaryRgb);

  useEffect(() => {
    const root = document.documentElement;
    if (prefersReducedMotion) {
      currentPrimaryRgb.current = activePalette.primaryRgb;
      currentSecondaryRgb.current = activePalette.secondaryRgb;
      root.style.setProperty('--primary', activePalette.primary);
      root.style.setProperty('--secondary', activePalette.secondary);
      root.style.setProperty('--primary-rgb', activePalette.primaryRgb.join(', '));
      root.style.setProperty('--secondary-rgb', activePalette.secondaryRgb.join(', '));
      return;
    }

    let rafId = 0;
    const startPrimary = [...currentPrimaryRgb.current] as [number, number, number];
    const startSecondary = [...currentSecondaryRgb.current] as [number, number, number];
    const targetPrimary = activePalette.primaryRgb;
    const targetSecondary = activePalette.secondaryRgb;
    const startTime = performance.now();
    const duration = 650;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(1, elapsed / duration);
      // Smooth easeOutCubic
      const t = 1 - Math.pow(1 - rawT, 3);

      const nextPrimary = lerpRgbTuple(startPrimary, targetPrimary, t);
      const nextSecondary = lerpRgbTuple(startSecondary, targetSecondary, t);

      currentPrimaryRgb.current = nextPrimary;
      currentSecondaryRgb.current = nextSecondary;

      root.style.setProperty('--primary', rgbTupleToHex(nextPrimary));
      root.style.setProperty('--secondary', rgbTupleToHex(nextSecondary));
      root.style.setProperty('--primary-rgb', nextPrimary.join(', '));
      root.style.setProperty('--secondary-rgb', nextSecondary.join(', '));

      if (rawT < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [activePalette, prefersReducedMotion]);

  return (
    <SpatialContext.Provider
      value={{
        activePalette,
        activeSubjectKey,
        setActiveSubjectKey,
        autoColorDrift,
        setAutoColorDrift,
        readingFocusMode,
        setReadingFocusMode,
        warpBurstToken,
        triggerWarpBurst,
        isRecedingHub,
        setIsRecedingHub,
        prefersReducedMotion,
      }}
    >
      {children}
    </SpatialContext.Provider>
  );
}
