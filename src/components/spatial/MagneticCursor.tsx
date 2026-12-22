'use client';

import React, { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input[type="submit"], [data-cursor-hover]';

const TEXT_INPUT_SELECTOR =
  'input:not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select, [contenteditable="true"]';

const DEFAULT_SIZE = 34;
const LERP = 0.22;
const IDLE_ROT_STEP = 0.9;
const SNAP_PADDING = 12;

/**
 * C4: 3D Magnetic Reticle Custom Cursor.
 * Renders a rotating cyan corner-bracket reticle that magnetically snaps to
 * interactive controls in luminous violet, paired with a zero-lag center dot.
 */
export function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const centerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncCapability = () => setEnabled(mediaQuery.matches);
    syncCapability();

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', syncCapability);
      return () => mediaQuery.removeEventListener('change', syncCapability);
    }
    mediaQuery.addListener(syncCapability);
    return () => mediaQuery.removeListener(syncCapability);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('custom-cursor-active');
      return;
    }

    const html = document.documentElement;
    let rafId = 0;
    let isVisible = false;
    let isTextMode = false;
    let isMagnetic = false;
    let activeTarget: HTMLElement | null = null;

    let mouseX = window.innerWidth * 0.5;
    let mouseY = window.innerHeight * 0.5;
    let rx = mouseX;
    let ry = mouseY;
    let rw = DEFAULT_SIZE;
    let rh = DEFAULT_SIZE;
    let rot = 0;
    let currentScale = 1;
    let targetScale = 1;

    html.classList.add('custom-cursor-active');

    const applyVisibility = (visible: boolean) => {
      isVisible = visible;
      const opacity = visible && !isTextMode ? '1' : '0';
      if (reticleRef.current) reticleRef.current.style.opacity = opacity;
      if (centerRef.current) centerRef.current.style.opacity = opacity;
    };

    const setMagneticClass = (magnetic: boolean) => {
      if (isMagnetic === magnetic) return;
      isMagnetic = magnetic;
      reticleRef.current?.classList.toggle('is-magnetic', magnetic);
      centerRef.current?.classList.toggle('is-magnetic', magnetic);
    };

    const updateTargetFromPoint = (x: number, y: number, eventTarget: EventTarget | null) => {
      const rawEl =
        eventTarget instanceof HTMLElement
          ? eventTarget
          : (document.elementFromPoint(x, y) as HTMLElement | null);

      if (!rawEl) {
        isTextMode = false;
        activeTarget = null;
        return;
      }

      const textEl = rawEl.closest<HTMLElement>(TEXT_INPUT_SELECTOR);
      if (textEl) {
        isTextMode = true;
        activeTarget = null;
        return;
      }

      isTextMode = false;
      const interactive = rawEl.closest<HTMLElement>(INTERACTIVE_SELECTOR);
      if (
        interactive &&
        !interactive.hasAttribute('disabled') &&
        interactive.getAttribute('aria-disabled') !== 'true'
      ) {
        activeTarget = interactive;
      } else {
        activeTarget = null;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!html.classList.contains('custom-cursor-active')) {
        html.classList.add('custom-cursor-active');
      }

      updateTargetFromPoint(mouseX, mouseY, e.target);
      applyVisibility(true);
    };

    const handleMouseDown = () => {
      targetScale = 0.92;
    };

    const handleMouseUp = () => {
      targetScale = 1;
    };

    const handleMouseLeave = () => {
      activeTarget = null;
      applyVisibility(false);
    };

    const handleWindowMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        activeTarget = null;
        applyVisibility(false);
      }
    };

    const handleTouchStart = () => {
      activeTarget = null;
      applyVisibility(false);
      html.classList.remove('custom-cursor-active');
    };

    const handleBlur = () => {
      targetScale = 1;
      activeTarget = null;
      applyVisibility(false);
    };

    const tick = () => {
      const reticle = reticleRef.current;
      const center = centerRef.current;

      if (center) {
        center.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      let targetX = mouseX;
      let targetY = mouseY;
      let targetW = DEFAULT_SIZE;
      let targetH = DEFAULT_SIZE;
      let snapped = false;

      if (isVisible && !isTextMode && activeTarget && activeTarget.isConnected) {
        const rect = activeTarget.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          targetX = rect.left + rect.width * 0.5;
          targetY = rect.top + rect.height * 0.5;
          targetW = rect.width + SNAP_PADDING;
          targetH = rect.height + SNAP_PADDING;
          snapped = true;
        } else {
          activeTarget = null;
        }
      }

      setMagneticClass(snapped);

      rx += (targetX - rx) * LERP;
      ry += (targetY - ry) * LERP;
      rw += (targetW - rw) * LERP;
      rh += (targetH - rh) * LERP;
      currentScale += (targetScale - currentScale) * LERP;

      if (snapped) {
        // Wrap angle to [-180, 180) before leveling to 0deg so it never unwinds multiple turns
        const normalized = (((rot % 360) + 540) % 360) - 180;
        rot = normalized + (0 - normalized) * LERP;
      } else {
        rot = (rot + IDLE_ROT_STEP) % 360;
      }

      if (reticle) {
        reticle.style.width = `${rw.toFixed(2)}px`;
        reticle.style.height = `${rh.toFixed(2)}px`;
        reticle.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${rot.toFixed(2)}deg) scale(${currentScale.toFixed(4)})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const handleWindowScroll = () => {
      if (isVisible) {
        updateTargetFromPoint(mouseX, mouseY, null);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown, { passive: true });
    window.addEventListener('mouseup', handleMouseUp, { passive: true });
    window.addEventListener('mouseout', handleWindowMouseOut, { passive: true });
    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave, {
      passive: true,
    });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('blur', handleBlur);

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseout', handleWindowMouseOut);
      window.removeEventListener('scroll', handleWindowScroll);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('blur', handleBlur);
      html.classList.remove('custom-cursor-active');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        id="cursor-c4-reticle"
        ref={reticleRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
      >
        <span className="c4-bracket c4-bracket-tl" />
        <span className="c4-bracket c4-bracket-tr" />
        <span className="c4-bracket c4-bracket-bl" />
        <span className="c4-bracket c4-bracket-br" />
      </div>
      <div
        id="cursor-c4-center"
        ref={centerRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
      />
    </>
  );
}

export default MagneticCursor;
