'use client';

import React, { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input[type="submit"], [data-cursor-hover]';

const TEXT_INPUT_SELECTOR =
  'input:not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select, [contenteditable="true"]';

const DEFAULT_SIZE = 42;
const LERP = 0.22;
const IDLE_ROT_STEP = 0.9;
const SNAP_PADDING = 14;

const MAX_TRAIL_POINTS = 26;
const TRAIL_DECAY = 0.048;
const MIN_TRAIL_WIDTH = 0.5;
const BASE_TIP_WIDTH = 6.5;

interface TrailPoint {
  x: number;
  y: number;
  life: number;
  tipWidth: number;
}

/**
 * C4: High-Contrast 3D Magnetic Reticle Custom Cursor with Luminous Ribbon Trail.
 * Renders a rotating Electric Amber (#fbbf24) corner-bracket reticle that magnetically
 * snaps to interactive controls in Neon Rose (#f43f5e), paired with a 7px contrast-ringed
 * center dot and a GPU-friendly full-viewport additive canvas ribbon trail.
 */
export function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const centerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncCapability = () =>
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    syncCapability();

    if (
      typeof pointerQuery.addEventListener === 'function' &&
      typeof motionQuery.addEventListener === 'function'
    ) {
      pointerQuery.addEventListener('change', syncCapability);
      motionQuery.addEventListener('change', syncCapability);
      return () => {
        pointerQuery.removeEventListener('change', syncCapability);
        motionQuery.removeEventListener('change', syncCapability);
      };
    }

    pointerQuery.addListener(syncCapability);
    motionQuery.addListener(syncCapability);
    return () => {
      pointerQuery.removeListener(syncCapability);
      motionQuery.removeListener(syncCapability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('custom-cursor-active');
      return;
    }

    const html = document.documentElement;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    let rafId = 0;
    let isVisible = false;
    let isTextMode = false;
    let isMagnetic = false;
    let activeTarget: HTMLElement | null = null;

    let viewportW = window.innerWidth;
    let viewportH = window.innerHeight;
    let mouseX = viewportW * 0.5;
    let mouseY = viewportH * 0.5;
    let lastTrailX = mouseX;
    let lastTrailY = mouseY;
    let hasLastTrail = false;

    let rx = mouseX;
    let ry = mouseY;
    let rw = DEFAULT_SIZE;
    let rh = DEFAULT_SIZE;
    let rot = 0;
    let currentScale = 1;
    let targetScale = 1;

    let trailPoints: TrailPoint[] = [];
    let hadTrailLastFrame = false;

    html.classList.add('custom-cursor-active');

    const resizeCanvas = () => {
      if (!canvas || !ctx) return;
      viewportW = window.innerWidth;
      viewportH = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(viewportW * dpr));
      canvas.height = Math.max(1, Math.floor(viewportH * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const clearTrail = () => {
      trailPoints = [];
      hasLastTrail = false;
      if (ctx && hadTrailLastFrame) {
        ctx.clearRect(0, 0, viewportW, viewportH);
      }
      hadTrailLastFrame = false;
    };

    resizeCanvas();

    const applyVisibility = (visible: boolean) => {
      isVisible = visible;
      const opacity = visible && !isTextMode ? '1' : '0';
      if (reticleRef.current) reticleRef.current.style.opacity = opacity;
      if (centerRef.current) centerRef.current.style.opacity = opacity;
      if (!visible || isTextMode) {
        clearTrail();
      }
    };

    const setMagneticClass = (magnetic: boolean) => {
      if (isMagnetic === magnetic) return;
      isMagnetic = magnetic;
      reticleRef.current?.classList.toggle('is-magnetic', magnetic);
      centerRef.current?.classList.toggle('is-magnetic', magnetic);
    };

    const updateTargetFromPoint = (
      x: number,
      y: number,
      eventTarget: EventTarget | null
    ) => {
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

    const pushTrailPoint = (x: number, y: number) => {
      if (isTextMode) return;

      let speed = 0;
      if (hasLastTrail) {
        speed = Math.hypot(x - lastTrailX, y - lastTrailY);
        if (speed < 0.75) return;
      }

      lastTrailX = x;
      lastTrailY = y;
      hasLastTrail = true;

      // Scale tip subtly around 6.5px with pointer speed, clamped to keep streaks crisp
      const tipWidth = Math.max(5.2, Math.min(8.8, BASE_TIP_WIDTH + (speed - 12) * 0.045));
      trailPoints.push({ x, y, life: 1.0, tipWidth });
      if (trailPoints.length > MAX_TRAIL_POINTS) {
        trailPoints.shift();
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
      pushTrailPoint(mouseX, mouseY);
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

    const handleWindowScroll = () => {
      if (isVisible) {
        updateTargetFromPoint(mouseX, mouseY, null);
      }
    };

    const renderTrail = (snapped: boolean) => {
      if (!ctx) return;

      for (let i = trailPoints.length - 1; i >= 0; i--) {
        trailPoints[i].life -= TRAIL_DECAY;
        if (trailPoints[i].life <= 0) {
          trailPoints.splice(i, 1);
        }
      }

      if (trailPoints.length === 0) {
        if (hadTrailLastFrame) {
          ctx.clearRect(0, 0, viewportW, viewportH);
          hadTrailLastFrame = false;
        }
        return;
      }

      ctx.clearRect(0, 0, viewportW, viewportH);
      hadTrailLastFrame = true;

      if (trailPoints.length < 2 || !isVisible || isTextMode) {
        return;
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.shadowBlur = 12;
      ctx.shadowColor = snapped
        ? 'rgba(244, 63, 94, 0.72)'
        : 'rgba(251, 191, 36, 0.7)';

      const count = trailPoints.length;
      for (let i = 1; i < count; i++) {
        const p0 = trailPoints[i - 1];
        const p1 = trailPoints[i];
        const t = i / (count - 1); // 0 = tail, 1 = cursor tip
        const life = Math.max(0, Math.min(1, (p0.life + p1.life) * 0.5));
        const width =
          MIN_TRAIL_WIDTH + (p1.tipWidth - MIN_TRAIL_WIDTH) * Math.pow(t, 0.92) * life;

        // Electric Amber (#fbbf24) near tip -> Neon Rose (#f43f5e) toward tail (or stronger rose on magnetic lock)
        const roseMix = snapped ? Math.min(1, 0.58 + 0.42 * (1 - t)) : 1 - t;
        const r = Math.round(251 + (244 - 251) * roseMix);
        const g = Math.round(191 + (63 - 191) * roseMix);
        const b = Math.round(36 + (94 - 36) * roseMix);
        const alpha = life * (0.22 + 0.68 * t) * (1 - 0.15 * roseMix);

        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = width;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }

      ctx.restore();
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

      renderTrail(snapped);

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('resize', resizeCanvas, { passive: true });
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
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mouseout', handleWindowMouseOut);
      window.removeEventListener('scroll', handleWindowScroll);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('blur', handleBlur);
      clearTrail();
      html.classList.remove('custom-cursor-active');
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas id="cursor-trail-canvas" ref={canvasRef} aria-hidden="true" />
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
