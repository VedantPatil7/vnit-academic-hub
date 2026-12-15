'use client';

import { useState, useCallback } from 'react';

export function useTheaterMode() {
  const [isTheaterMode, setIsTheaterMode] = useState(false);

  const toggleTheaterMode = useCallback(() => {
    setIsTheaterMode((prev) => !prev);
  }, []);

  const exitTheaterMode = useCallback(() => {
    setIsTheaterMode(false);
  }, []);

  return { isTheaterMode, toggleTheaterMode, exitTheaterMode };
}
