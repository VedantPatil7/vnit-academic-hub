'use client';

import { useEffect, useRef } from 'react';
import { useSpatial } from './SpatialContext';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';
import { lerpRgbTuple } from '@/lib/subject-palette';

interface Particle3D {
  x: number;
  y: number;
  z: number;
  baseRadius: number;
  speedZ: number;
  useSecondary: boolean;
}

const OCTA_VERTICES: Array<[number, number, number]> = [
  [0, 1, 0],
  [1, 0, 0],
  [0, 0, 1],
  [-1, 0, 0],
  [0, 0, -1],
  [0, -1, 0],
];

const OCTA_EDGES: Array<[number, number]> = [
  [0, 1], [0, 2], [0, 3], [0, 4],
  [5, 1], [5, 2], [5, 3], [5, 4],
  [1, 2], [2, 3], [3, 4], [4, 1],
];

export function SpatialAuroraCanvas() {
  const { isAtmospheric } = useVisualTheme();
  const {
    activePalette,
    readingFocusMode,
    warpBurstToken,
    prefersReducedMotion,
  } = useSpatial();

  const isAtmosphericRef = useRef(isAtmospheric);
  useEffect(() => {
    isAtmosphericRef.current = isAtmospheric;
  }, [isAtmospheric]);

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
      warpEndTimeRef.current = performance.now() + 650;
    }
  }, [warpBurstToken, prefersReducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isMobileViewport = width < 768;
    const targetCount = isMobileViewport ? 68 : 140;
    const connectionDist = isMobileViewport ? 125 : 165;
    const cursorBeamDist = 210;

    const particles: Particle3D[] = Array.from({ length: targetCount }, (_, idx) => ({
      x: (Math.random() - 0.5) * 1900,
      y: (Math.random() - 0.5) * 1200,
      z: Math.random() * 920 + 60,
      baseRadius: Math.random() * 2.2 + 1.4,
      speedZ: Math.random() * 0.55 + 0.22,
      useSecondary: idx % 3 === 0,
    }));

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

    let mousePxX = width * 0.5;
    let mousePxY = height * 0.5;
    let mouseActive = false;
    let mouseNormX = 0;
    let mouseNormY = 0;
    let smoothRotY = 0;
    let smoothRotX = 0;
    let polyAngle = 0;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const handleMouseMove = (e: MouseEvent) => {
      if (!isFinePointer || reducedRef.current) return;
      mousePxX = e.clientX;
      mousePxY = e.clientY;
      mouseActive = true;
      mouseNormX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      mouseNormY = (e.clientY / Math.max(1, height) - 0.5) * 2;
    };
    const handleMouseLeave = () => {
      mouseActive = false;
      mouseNormX = 0;
      mouseNormY = 0;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let rafId = 0;
    let lastTime = performance.now();

    const drawFrame = (now: number) => {
      const dt = Math.min(48, now - lastTime) / 16.667;
      lastTime = now;

      if (isAtmosphericRef.current) {
        ctx.clearRect(0, 0, width, height);
        if (!reducedRef.current) {
          rafId = window.requestAnimationFrame(drawFrame);
        }
        return;
      }

      const isLightMode =
        document.documentElement.getAttribute('data-theme') === 'light';
      const isFocus = focusRef.current;
      const isReduced = reducedRef.current;

      // Smoothly interpolate (lerp) 3D colors toward active gemstone palette
      currentPrimaryRef.current = lerpRgbTuple(
        currentPrimaryRef.current,
        targetPrimaryRef.current,
        isReduced ? 1 : 0.065 * dt
      );
      currentSecondaryRef.current = lerpRgbTuple(
        currentSecondaryRef.current,
        targetSecondaryRef.current,
        isReduced ? 1 : 0.065 * dt
      );

      const [pr, pg, pb] = currentPrimaryRef.current;
      const [sr, sg, sb] = currentSecondaryRef.current;

      // Smooth mouse-reactive 3D field rotation
      const targetRotY = isFocus ? mouseNormX * 0.06 : mouseNormX * 0.24;
      const targetRotX = isFocus ? mouseNormY * 0.04 : mouseNormY * 0.17;
      smoothRotY += (targetRotY - smoothRotY) * 0.055 * dt;
      smoothRotX += (targetRotX - smoothRotX) * 0.055 * dt;

      if (!isReduced) {
        polyAngle += (isFocus ? 0.0008 : 0.0032) * dt;
      }

      const cosY = Math.cos(smoothRotY);
      const sinY = Math.sin(smoothRotY);
      const cosX = Math.cos(smoothRotX);
      const sinX = Math.sin(smoothRotX);

      // Dramatic 650ms Z-axis warp burst when opening/switching sections
      const warpRemaining = Math.max(0, warpEndTimeRef.current - now);
      const warpFactor = warpRemaining > 0 ? Math.sin((warpRemaining / 650) * Math.PI) : 0;
      const motionMultiplier = isReduced ? 0 : isFocus ? 0.16 : 1 + warpFactor * 16;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = isLightMode ? 'source-over' : 'lighter';

      const focalLength = 520;
      const cx = width * 0.5;
      const cy = height * 0.5;

      // 1. Subtle rotating 3D wireframe geometric accents (octahedron + tilted orbital ring)
      const wireframeAlpha = (isLightMode ? 0.1 : 0.22) * (isFocus ? 0.35 : 1);
      const polyScale = Math.min(width, height) * 0.36;
      const polyRotY = polyAngle + smoothRotY * 0.9;
      const polyRotX = polyAngle * 0.65 + smoothRotX * 0.9;
      const cPY = Math.cos(polyRotY);
      const sPY = Math.sin(polyRotY);
      const cPX = Math.cos(polyRotX);
      const sPX = Math.sin(polyRotX);

      const projectedOcta = OCTA_VERTICES.map(([vx, vy, vz]) => {
        const px = vx * polyScale;
        const py = vy * polyScale;
        const pz = vz * polyScale;
        const rx = px * cPY - pz * sPY;
        const rz1 = px * sPY + pz * cPY;
        const ry = py * cPX - rz1 * sPX;
        const rz = py * sPX + rz1 * cPX + 420;
        const scale = focalLength / (focalLength + rz);
        return [cx + rx * scale, cy + ry * scale] as [number, number];
      });

      ctx.strokeStyle = `rgba(${pr}, ${pg}, ${pb}, ${wireframeAlpha.toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (const [i, j] of OCTA_EDGES) {
        ctx.moveTo(projectedOcta[i][0], projectedOcta[i][1]);
        ctx.lineTo(projectedOcta[j][0], projectedOcta[j][1]);
      }
      ctx.stroke();

      // Tilted holographic orbital ring
      ctx.strokeStyle = `rgba(${sr}, ${sg}, ${sb}, ${(wireframeAlpha * 0.8).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      const ringRadius = polyScale * 1.18;
      for (let step = 0; step <= 48; step++) {
        const theta = (step / 48) * Math.PI * 2;
        const px = Math.cos(theta) * ringRadius;
        const py = Math.sin(theta) * ringRadius * 0.36;
        const pz = Math.sin(theta) * ringRadius * 0.72;
        const rx = px * cPY - pz * sPY;
        const rz1 = px * sPY + pz * cPY;
        const ry = py * cPX - rz1 * sPX;
        const rz = py * sPX + rz1 * cPX + 440;
        const scale = focalLength / (focalLength + rz);
        const sx = cx + rx * scale;
        const sy = cy + ry * scale;
        if (step === 0) ctx.moveTo(sx, sy);
        else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      // 2. Project 3D particle constellation
      const projected: Array<{
        sx: number;
        sy: number;
        prevSx: number;
        prevSy: number;
        depthAlpha: number;
        zNorm: number;
        radius: number;
        useSecondary: boolean;
      }> = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const prevZ = p.z;
        p.z -= p.speedZ * motionMultiplier * dt;
        if (p.z < 50) {
          p.z = 960;
          p.x = (Math.random() - 0.5) * 1900;
          p.y = (Math.random() - 0.5) * 1200;
        }

        const rx = p.x * cosY - p.z * sinY;
        const rz1 = p.x * sinY + p.z * cosY;
        const ry = p.y * cosX - rz1 * sinX;
        const rz = p.y * sinX + rz1 * cosX;

        if (rz <= 20) continue;

        const scale = focalLength / (focalLength + rz);
        const sx = cx + rx * scale;
        const sy = cy + ry * scale;

        const prevScale = focalLength / (focalLength + Math.max(35, prevZ));
        const prevSx = cx + rx * prevScale;
        const prevSy = cy + ry * prevScale;

        if (sx < -100 || sx > width + 100 || sy < -100 || sy > height + 100) continue;

        const zNorm = Math.max(0, Math.min(1, 1 - rz / 980));
        const baseOpacity = isLightMode ? 0.36 : 0.92;
        const focusDim = isFocus ? 0.3 : 1;
        const depthAlpha = Math.max(0.14, Math.min(1, (0.2 + zNorm * 0.8) * baseOpacity * focusDim));

        // Foreground nodes scale from 2.5px up to 6px
        const radius = Math.max(1.2, Math.min(6, (p.baseRadius * 0.75 + zNorm * 3.1) * (0.65 + scale * 0.45)));

        projected.push({
          sx,
          sy,
          prevSx,
          prevSy,
          depthAlpha,
          zNorm,
          radius,
          useSecondary: p.useSecondary,
        });
      }

      // 3. Crisp luminous constellation lines (0.30-0.55 max alpha by Z-depth)
      const lineMaxAlpha = (isLightMode ? 0.16 : 0.48) * (isFocus ? 0.3 : 1);
      ctx.lineWidth = 1;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < connectionDist * connectionDist) {
            const distRatio = 1 - Math.sqrt(distSq) / connectionDist;
            const depthWeight = 0.45 + 0.55 * Math.min(a.zNorm, b.zNorm);
            const alpha = Math.min(0.55, distRatio * lineMaxAlpha * depthWeight);
            if (alpha <= 0.015) continue;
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

      // 4. Interactive Cursor Constellation Beams
      if (mouseActive && isFinePointer && !isFocus && !isReduced) {
        for (let i = 0; i < projected.length; i++) {
          const pt = projected[i];
          const dx = pt.sx - mousePxX;
          const dy = pt.sy - mousePxY;
          const distSq = dx * dx + dy * dy;
          if (distSq < cursorBeamDist * cursorBeamDist) {
            const ratio = 1 - Math.sqrt(distSq) / cursorBeamDist;
            const alpha = Math.min(0.6, ratio * (isLightMode ? 0.22 : 0.55));
            ctx.strokeStyle = pt.useSecondary
              ? `rgba(${sr}, ${sg}, ${sb}, ${alpha.toFixed(3)})`
              : `rgba(${pr}, ${pg}, ${pb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(mousePxX, mousePxY);
            ctx.lineTo(pt.sx, pt.sy);
            ctx.stroke();
          }
        }
      }

      // 5. Glowing Particles with Soft Radial Glow Halos & Warp-Speed Trails
      for (let i = 0; i < projected.length; i++) {
        const pt = projected[i];
        const rgb = pt.useSecondary ? `${sr}, ${sg}, ${sb}` : `${pr}, ${pg}, ${pb}`;

        if (warpFactor > 0.1) {
          ctx.strokeStyle = `rgba(${rgb}, ${Math.min(0.9, pt.depthAlpha * 1.1).toFixed(3)})`;
          ctx.lineWidth = Math.max(1.2, pt.radius * 0.75);
          ctx.beginPath();
          ctx.moveTo(pt.prevSx, pt.prevSy);
          ctx.lineTo(pt.sx, pt.sy);
          ctx.stroke();
        }

        // Outer soft halo
        if (pt.radius >= 2.1) {
          const haloRadius = pt.radius * 2.8;
          ctx.fillStyle = `rgba(${rgb}, ${(pt.depthAlpha * 0.22).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, haloRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Crisp luminous core
        ctx.fillStyle = `rgba(${rgb}, ${pt.depthAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';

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
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (isAtmospheric) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-500"
      style={{ opacity: readingFocusMode ? 0.34 : 1 }}
    >
      {/* 4 Vivid Saturated Aurora Mesh Orbs (28%-40% opacity, mix-blend-screen) */}
      <div
        className="aurora-orb aurora-orb-1"
        style={{
          background: `radial-gradient(circle, rgba(var(--primary-rgb), ${readingFocusMode ? 0.14 : 0.38}) 0%, transparent 70%)`,
          animationPlayState: prefersReducedMotion || readingFocusMode ? 'paused' : 'running',
        }}
      />
      <div
        className="aurora-orb aurora-orb-2"
        style={{
          background: `radial-gradient(circle, rgba(var(--secondary-rgb), ${readingFocusMode ? 0.12 : 0.34}) 0%, transparent 70%)`,
          animationPlayState: prefersReducedMotion || readingFocusMode ? 'paused' : 'running',
        }}
      />
      <div
        className="aurora-orb aurora-orb-3"
        style={{
          background: `radial-gradient(circle, rgba(var(--primary-rgb), ${readingFocusMode ? 0.1 : 0.3}) 0%, rgba(var(--secondary-rgb), 0.16) 45%, transparent 72%)`,
          animationPlayState: prefersReducedMotion || readingFocusMode ? 'paused' : 'running',
        }}
      />
      <div
        className="aurora-orb aurora-orb-4"
        style={{
          background: `radial-gradient(circle, rgba(var(--secondary-rgb), ${readingFocusMode ? 0.1 : 0.28}) 0%, transparent 70%)`,
          animationPlayState: prefersReducedMotion || readingFocusMode ? 'paused' : 'running',
        }}
      />

      {/* High-Contrast 60fps 3D Particle Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
