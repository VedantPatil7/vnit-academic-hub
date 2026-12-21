'use client';

import { useEffect, useRef } from 'react';
import { useSpatial } from './SpatialContext';
import { lerpRgbTuple } from '@/lib/subject-palette';

interface Particle3D {
  x: number;
  y: number;
  z: number;
  size: number;
  speedZ: number;
  useSecondary: boolean;
}

const PARTICLE_COUNT = 76;
const CONNECTION_DIST = 145;

export function SpatialAuroraCanvas() {
  const {
    activePalette,
    readingFocusMode,
    warpBurstToken,
    prefersReducedMotion,
  } = useSpatial();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetPrimaryRef = useRef(activePalette.primaryRgb);
  const targetSecondaryRef = useRef(activePalette.secondaryRgb);
  const currentPrimaryRef = useRef<[number, number, number]>(activePalette.primaryRgb);
  const currentSecondaryRef = useRef<[number, number, number]>(activePalette.secondaryRgb);
  const focusRef = useRef(readingFocusMode);
  const reducedRef = useRef(prefersReducedMotion);
  const warpEndTimeRef = useRef(0);

  useEffect(() => {
    targetPrimaryRef.current = activePalette.primaryRgb;
    targetSecondaryRef.current = activePalette.secondaryRgb;
  }, [activePalette]);

  useEffect(() => {
    focusRef.current = readingFocusMode;
  }, [readingFocusMode]);

  useEffect(() => {
    reducedRef.current = prefersReducedMotion;
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (warpBurstToken > 0 && !prefersReducedMotion) {
      warpEndTimeRef.current = performance.now() + 620;
    }
  }, [warpBurstToken, prefersReducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const particles: Particle3D[] = Array.from({ length: PARTICLE_COUNT }, (_, idx) => ({
      x: (Math.random() - 0.5) * 1800,
      y: (Math.random() - 0.5) * 1100,
      z: Math.random() * 900 + 80,
      size: Math.random() * 1.6 + 0.8,
      speedZ: Math.random() * 0.45 + 0.18,
      useSecondary: idx % 3 === 0,
    }));

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let mouseNormX = 0;
    let mouseNormY = 0;
    let smoothRotY = 0;
    let smoothRotX = 0;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const handleMouseMove = (e: MouseEvent) => {
      if (!isFinePointer || reducedRef.current) return;
      mouseNormX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      mouseNormY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min(48, now - lastTime) / 16.667;
      lastTime = now;

      const isLightMode =
        document.documentElement.getAttribute('data-theme') === 'light';
      const isFocus = focusRef.current;
      const isReduced = reducedRef.current;

      // Smoothly lerp particle RGB colors toward active subject palette
      currentPrimaryRef.current = lerpRgbTuple(
        currentPrimaryRef.current,
        targetPrimaryRef.current,
        isReduced ? 1 : 0.06 * dt
      );
      currentSecondaryRef.current = lerpRgbTuple(
        currentSecondaryRef.current,
        targetSecondaryRef.current,
        isReduced ? 1 : 0.06 * dt
      );

      const [pr, pg, pb] = currentPrimaryRef.current;
      const [sr, sg, sb] = currentSecondaryRef.current;

      // Smooth mouse-reactive rotation
      const targetRotY = isFocus ? mouseNormX * 0.04 : mouseNormX * 0.14;
      const targetRotX = isFocus ? mouseNormY * 0.03 : mouseNormY * 0.1;
      smoothRotY += (targetRotY - smoothRotY) * 0.05 * dt;
      smoothRotX += (targetRotX - smoothRotX) * 0.05 * dt;

      const cosY = Math.cos(smoothRotY);
      const sinY = Math.sin(smoothRotY);
      const cosX = Math.cos(smoothRotX);
      const sinX = Math.sin(smoothRotX);

      // Warp burst factor (0 -> 1 during 600ms transition)
      const warpRemaining = Math.max(0, warpEndTimeRef.current - now);
      const warpFactor = warpRemaining > 0 ? Math.sin((warpRemaining / 620) * Math.PI) : 0;
      const motionMultiplier = isReduced ? 0 : isFocus ? 0.18 : 1 + warpFactor * 14;

      ctx.clearRect(0, 0, width, height);

      const focalLength = 520;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const projected: Array<{
        sx: number;
        sy: number;
        prevSx: number;
        prevSy: number;
        depthAlpha: number;
        radius: number;
        useSecondary: boolean;
      }> = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const prevZ = p.z;
        p.z -= p.speedZ * motionMultiplier * dt;
        if (p.z < 60) {
          p.z = 960;
          p.x = (Math.random() - 0.5) * 1800;
          p.y = (Math.random() - 0.5) * 1100;
        }

        // Rotate in 3D space
        const rx = p.x * cosY - p.z * sinY;
        const rz1 = p.x * sinY + p.z * cosY;
        const ry = p.y * cosX - rz1 * sinX;
        const rz = p.y * sinX + rz1 * cosX;

        if (rz <= 20) continue;

        const scale = focalLength / (focalLength + rz);
        const sx = cx + rx * scale;
        const sy = cy + ry * scale;

        const prevScale = focalLength / (focalLength + Math.max(40, prevZ));
        const prevSx = cx + rx * prevScale;
        const prevSy = cy + ry * prevScale;

        if (sx < -80 || sx > width + 80 || sy < -80 || sy > height + 80) continue;

        const baseOpacity = isLightMode ? 0.28 : 0.72;
        const focusDim = isFocus ? 0.35 : 1;
        const depthAlpha = Math.max(0.08, Math.min(1, (1 - rz / 1000) * baseOpacity * focusDim));

        projected.push({
          sx,
          sy,
          prevSx,
          prevSy,
          depthAlpha,
          radius: Math.max(0.7, p.size * scale * 1.45),
          useSecondary: p.useSecondary,
        });
      }

      // Connecting constellation lines
      const lineBaseAlpha = (isLightMode ? 0.08 : 0.17) * (isFocus ? 0.3 : 1);
      ctx.lineWidth = 0.8;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < CONNECTION_DIST * CONNECTION_DIST) {
            const distRatio = 1 - Math.sqrt(distSq) / CONNECTION_DIST;
            const alpha = distRatio * lineBaseAlpha * Math.min(a.depthAlpha, b.depthAlpha) * 1.5;
            if (alpha <= 0.008) continue;
            ctx.strokeStyle = a.useSecondary
              ? `rgba(${sr}, ${sg}, ${sb}, ${alpha.toFixed(3)})`
              : `rgba(${pr}, ${pg}, ${pb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw particles & warp streaks
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const color = pt.useSecondary
          ? `rgba(${sr}, ${sg}, ${sb}, ${pt.depthAlpha.toFixed(3)})`
          : `rgba(${pr}, ${pg}, ${pb}, ${pt.depthAlpha.toFixed(3)})`;

        if (warpFactor > 0.15) {
          ctx.strokeStyle = color;
          ctx.lineWidth = Math.max(1, pt.radius * 0.9);
          ctx.beginPath();
          ctx.moveTo(pt.prevSx, pt.prevSy);
          ctx.lineTo(pt.sx, pt.sy);
          ctx.stroke();
        }

        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!isReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    if (reducedRef.current) {
      drawFrame(performance.now());
    } else {
      rafId = window.requestAnimationFrame(drawFrame);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-20 overflow-hidden transition-opacity duration-500"
      style={{ opacity: readingFocusMode ? 0.38 : 1 }}
    >
      {/* Cosmic Canvas Base */}
      <div className="absolute inset-0 bg-[var(--bg-primary)] transition-colors duration-500" />

      {/* 3 Softly Drifting Radial Aurora Mesh Orbs */}
      <div
        className="aurora-orb aurora-orb-1"
        style={{
          background: `radial-gradient(circle, rgba(var(--primary-rgb), ${readingFocusMode ? 0.1 : 0.24}) 0%, transparent 70%)`,
          animationPlayState: prefersReducedMotion || readingFocusMode ? 'paused' : 'running',
        }}
      />
      <div
        className="aurora-orb aurora-orb-2"
        style={{
          background: `radial-gradient(circle, rgba(var(--secondary-rgb), ${readingFocusMode ? 0.08 : 0.2}) 0%, transparent 70%)`,
          animationPlayState: prefersReducedMotion || readingFocusMode ? 'paused' : 'running',
        }}
      />
      <div
        className="aurora-orb aurora-orb-3"
        style={{
          background: `radial-gradient(circle, rgba(var(--primary-rgb), ${readingFocusMode ? 0.06 : 0.15}) 0%, rgba(var(--secondary-rgb), 0.08) 45%, transparent 72%)`,
          animationPlayState: prefersReducedMotion || readingFocusMode ? 'paused' : 'running',
        }}
      />

      {/* 60fps 3D Particle Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
