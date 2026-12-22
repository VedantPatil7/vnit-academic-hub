'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useSpatial } from './SpatialContext';

const SCROLL_LERP = 0.045;
const WHEEL_MULTIPLIER = 0.7;
const MAX_DELTA = 160;
const VELOCITY_TILT_FACTOR = 0.14;
const MAX_TILT_DEG = 5.5;
const TILT_CARD_SELECTOR = '[data-scroll-tilt], .glass-card:not(.reading-surface)';

function normalizeWheelDelta(e: WheelEvent): number {
  let delta = e.deltaY;
  if (e.deltaMode === 1) {
    delta *= 32;
  } else if (e.deltaMode === 2) {
    delta *= window.innerHeight;
  }
  return Math.max(-MAX_DELTA, Math.min(MAX_DELTA, delta));
}

function canNestedContainerScroll(
  startTarget: EventTarget | null,
  deltaY: number
): boolean {
  let node = startTarget instanceof HTMLElement ? startTarget : null;

  while (node && node !== document.documentElement && node !== document.body) {
    if (
      node.getAttribute('role') === 'dialog' ||
      node.hasAttribute('data-scroll-lock')
    ) {
      return true;
    }

    const style = window.getComputedStyle(node);
    const overflowY = style.overflowY;
    const isScrollable =
      overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay';

    if (isScrollable && node.scrollHeight > node.clientHeight + 1) {
      if (deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1) {
        return true;
      }
      if (deltaY < 0 && node.scrollTop > 1) {
        return true;
      }
    }

    node = node.parentElement;
  }

  return false;
}

/**
 * S2: Zero-G Spatial Drift Smooth Inertial Scroll Engine.
 * Intercepts wheel input for a weightless 0.045 lerp vertical scroll loop and
 * applies subtle velocity-driven 3D X-axis tilt to unhovered content cards.
 */
export function SmoothScrollEngine() {
  const pathname = usePathname();
  const { prefersReducedMotion } = useSpatial();
  const [eligible, setEligible] = useState(false);

  const targetYRef = useRef(0);
  const currentYRef = useRef(0);
  const tiltedCardsRef = useRef<Set<HTMLElement>>(new Set());

  const clearCardTilts = () => {
    tiltedCardsRef.current.forEach((el) => {
      if (el.isConnected) {
        el.style.transform = '';
      }
    });
    tiltedCardsRef.current.clear();
  };

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncEligibility = () => {
      setEligible(
        finePointerQuery.matches &&
          !reducedMotionQuery.matches &&
          !prefersReducedMotion
      );
    };
    syncEligibility();

    finePointerQuery.addEventListener?.('change', syncEligibility);
    reducedMotionQuery.addEventListener?.('change', syncEligibility);
    return () => {
      finePointerQuery.removeEventListener?.('change', syncEligibility);
      reducedMotionQuery.removeEventListener?.('change', syncEligibility);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    targetYRef.current = window.scrollY;
    currentYRef.current = window.scrollY;
    clearCardTilts();
  }, [pathname]);

  useEffect(() => {
    if (typeof window === 'undefined' || !eligible) {
      document.documentElement.classList.remove('s2-smooth-scroll-active');
      clearCardTilts();
      return;
    }

    const html = document.documentElement;
    html.classList.add('s2-smooth-scroll-active');

    targetYRef.current = window.scrollY;
    currentYRef.current = window.scrollY;

    let rafId = 0;
    let lastProgrammaticTime = 0;
    let lastProgrammaticY = window.scrollY;

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const syncFromWindow = () => {
      const y = window.scrollY;
      targetYRef.current = y;
      currentYRef.current = y;
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      if (Math.abs(e.deltaY) < 0.01) return;

      const delta = normalizeWheelDelta(e);
      if (canNestedContainerScroll(e.target, delta)) {
        return;
      }

      e.preventDefault();

      const maxScroll = getMaxScroll();
      const nextTarget = targetYRef.current + delta * WHEEL_MULTIPLIER;
      targetYRef.current = Math.max(0, Math.min(maxScroll, nextTarget));
    };

    const handleWindowScroll = () => {
      const elapsed = performance.now() - lastProgrammaticTime;
      if (elapsed < 60 && Math.abs(window.scrollY - lastProgrammaticY) < 2) {
        return;
      }
      syncFromWindow();
    };

    const handlePointerDown = (e: PointerEvent) => {
      // Sync immediately if the user grabs the native scrollbar
      if (e.clientX >= window.innerWidth - 20) {
        syncFromWindow();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === 'PageDown' ||
        e.key === 'PageUp' ||
        e.key === 'Home' ||
        e.key === 'End' ||
        e.key === 'ArrowUp' ||
        e.key === 'ArrowDown' ||
        e.key === ' '
      ) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        // Let native keyboard scroll run, then pick up the updated position
        window.requestAnimationFrame(syncFromWindow);
      }
    };

    const handleTouchStart = () => {
      syncFromWindow();
      clearCardTilts();
    };

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href*="#"]'
      );
      if (!target) return;

      const href = target.getAttribute('href');
      if (!href || href === '#') return;

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }

      if (
        url.origin !== window.location.origin ||
        url.pathname !== window.location.pathname ||
        !url.hash
      ) {
        return;
      }

      const id = decodeURIComponent(url.hash.slice(1));
      const anchorEl = document.getElementById(id);
      if (!anchorEl) return;

      e.preventDefault();
      window.history.pushState(null, '', url.hash);

      const rect = anchorEl.getBoundingClientRect();
      const desiredY = currentYRef.current + rect.top - 80;
      targetYRef.current = Math.max(0, Math.min(getMaxScroll(), desiredY));
    };

    const applyVelocityTilt = (velocity: number) => {
      const rawTilt = velocity * VELOCITY_TILT_FACTOR;
      const tiltDeg = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, rawTilt));
      const isSettled = Math.abs(tiltDeg) < 0.015;

      if (isSettled) {
        if (tiltedCardsRef.current.size > 0) {
          clearCardTilts();
        }
        return;
      }

      const candidates = document.querySelectorAll<HTMLElement>(TILT_CARD_SELECTOR);
      const viewportH = window.innerHeight;
      const nextActive = new Set<HTMLElement>();

      candidates.forEach((el) => {
        if (el.closest('[role="dialog"]')) return;
        const parentTilt = el.parentElement?.closest('[data-scroll-tilt]');
        if (parentTilt) return;

        const isHovered = el.dataset.hovered === 'true' || el.matches(':hover');
        if (isHovered) {
          if (tiltedCardsRef.current.has(el)) {
            el.style.transform = '';
            tiltedCardsRef.current.delete(el);
          }
          return;
        }

        const rect = el.getBoundingClientRect();
        if (rect.bottom < -120 || rect.top > viewportH + 120) {
          if (tiltedCardsRef.current.has(el)) {
            el.style.transform = '';
            tiltedCardsRef.current.delete(el);
          }
          return;
        }

        el.style.transform = `perspective(1000px) rotateX(${tiltDeg.toFixed(3)}deg)`;
        nextActive.add(el);
      });

      tiltedCardsRef.current.forEach((prevEl) => {
        if (!nextActive.has(prevEl) && prevEl.isConnected) {
          prevEl.style.transform = '';
        }
      });

      tiltedCardsRef.current = nextActive;
    };

    const tick = () => {
      const maxScroll = getMaxScroll();
      if (targetYRef.current > maxScroll) {
        targetYRef.current = maxScroll;
      }
      if (currentYRef.current > maxScroll) {
        currentYRef.current = maxScroll;
      }

      const prevY = currentYRef.current;
      const diff = targetYRef.current - prevY;

      if (Math.abs(diff) > 0.05) {
        currentYRef.current = prevY + diff * SCROLL_LERP;
      } else if (Math.abs(diff) > 0) {
        currentYRef.current = targetYRef.current;
      }

      const scrollVelocity = currentYRef.current - prevY;

      if (Math.abs(scrollVelocity) > 0.001) {
        lastProgrammaticTime = performance.now();
        lastProgrammaticY = currentYRef.current;
        window.scrollTo({
          top: currentYRef.current,
          behavior: 'instant' as ScrollBehavior,
        });
      }

      applyVelocityTilt(scrollVelocity);
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('keydown', handleKeyDown, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('click', handleAnchorClick);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('scroll', handleWindowScroll);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('click', handleAnchorClick);
      html.classList.remove('s2-smooth-scroll-active');
      clearCardTilts();
    };
  }, [eligible]);

  return null;
}

export default SmoothScrollEngine;
