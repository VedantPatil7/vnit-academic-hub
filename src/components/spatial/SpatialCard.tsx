'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { cn } from '@/lib/utils';
import { hexToRgbTuple } from '@/lib/subject-palette';
import { useSpatial } from './SpatialContext';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';

export interface SpatialCardProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: string;
  secondaryColor?: string;
  primaryRgb?: [number, number, number];
  secondaryRgb?: [number, number, number];
  enableTilt?: boolean;
  onClick?: () => void;
}

export function SpatialCard({
  children,
  className,
  accentColor = '#3B82F6',
  secondaryColor = '#06B6D4',
  primaryRgb,
  secondaryRgb,
  enableTilt = true,
  onClick,
}: SpatialCardProps) {
  const { prefersReducedMotion } = useSpatial();
  const { isAtmospheric } = useVisualTheme();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  const rotateX = useSpring(useTransform(mouseY, [0, 100], [10, -10]), {
    stiffness: 260,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 100], [-10, 10]), {
    stiffness: 260,
    damping: 24,
  });

  const specularBg = useMotionTemplate`radial-gradient(360px circle at ${mouseX}% ${mouseY}%, rgba(255, 255, 255, 0.28), transparent 65%)`;
  const atmosphericRadial = useMotionTemplate`radial-gradient(280px circle at ${mouseX}% ${mouseY}%, rgba(255, 255, 255, 0.12), transparent 65%)`;

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setCanTilt(finePointer && enableTilt && !prefersReducedMotion && !isAtmospheric);
  }, [enableTilt, prefersReducedMotion, isAtmospheric]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    if (!canTilt && !isAtmospheric) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(50);
    mouseY.set(50);
  };

  // Atmospheric Glass Theme Card (Deep smoked frosted glass, hairline border, subtle radial hover glow)
  if (isAtmospheric) {
    return (
      <div
        data-scroll-tilt
        data-hovered={hovered ? 'true' : 'false'}
        data-cursor-hover={onClick ? 'true' : undefined}
        className="h-full"
      >
        <motion.div
          ref={cardRef}
          onClick={onClick}
          onMouseEnter={() => setHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          whileHover={prefersReducedMotion ? undefined : { y: -3 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: hovered ? 'rgba(15, 23, 30, 0.66)' : 'rgba(12, 18, 24, 0.52)',
            backdropFilter: 'blur(20px) saturate(140%)',
            WebkitBackdropFilter: 'blur(20px) saturate(140%)',
            border: hovered
              ? '1px solid rgba(255, 255, 255, 0.28)'
              : '1px solid rgba(255, 255, 255, 0.14)',
            boxShadow:
              'inset 0 1px 0 rgba(255, 255, 255, 0.18), 0 20px 50px rgba(0, 0, 0, 0.4)',
          }}
          className={cn(
            'relative h-full overflow-hidden rounded-[22px] transition-colors duration-300',
            className
          )}
        >
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{ opacity: hovered ? 1 : 0, background: atmosphericRadial }}
          />
          <div className="relative z-10 h-full">{children}</div>
        </motion.div>
      </div>
    );
  }

  // Spatial 3D Multi-Gemstone Crystal Rich Card
  const [r, g, b] = primaryRgb ?? hexToRgbTuple(accentColor);
  const [r2, g2, b2] = secondaryRgb ?? hexToRgbTuple(secondaryColor);

  const crystalShadow = hovered
    ? `inset 0 1.5px 1px rgba(255, 255, 255, 0.55), inset 1px 0 0 rgba(255, 255, 255, 0.28), 0 8px 0 rgba(${r}, ${g}, ${b}, 0.36), 0 24px 50px -10px rgba(${r}, ${g}, ${b}, 0.62)`
    : `inset 0 1.5px 1px rgba(255, 255, 255, 0.45), inset 1px 0 0 rgba(255, 255, 255, 0.22), 0 6px 0 rgba(${r}, ${g}, ${b}, 0.32), 0 18px 40px -10px rgba(${r}, ${g}, ${b}, 0.45)`;

  return (
    <div
      style={{ perspective: '1000px' }}
      data-scroll-tilt
      data-hovered={hovered ? 'true' : 'false'}
      data-cursor-hover={onClick ? 'true' : undefined}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: canTilt ? rotateX : 0,
          rotateY: canTilt ? rotateY : 0,
          transformStyle: 'preserve-3d',
          background: `linear-gradient(135deg, rgba(${r}, ${g}, ${b}, 0.36) 0%, rgba(${r}, ${g}, ${b}, 0.18) 52%, rgba(${r2}, ${g2}, ${b2}, 0.28) 100%)`,
          backdropFilter: 'blur(22px) saturate(160%)',
          WebkitBackdropFilter: 'blur(22px) saturate(160%)',
          border: `1px solid rgba(${r}, ${g}, ${b}, 0.55)`,
          boxShadow: crystalShadow,
        }}
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className={cn(
          'crystal-slab relative h-full overflow-hidden rounded-2xl transition-[box-shadow] duration-300',
          className
        )}
      >
        {/* Subtle Diagonal Glass Reflection Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.05) 34%, transparent 58%)',
          }}
        />

        {/* Cursor-tracked Radial Specular Glare */}
        {canTilt && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
            style={{
              opacity: hovered ? 1 : 0,
              background: specularBg,
            }}
          />
        )}

        {/* Inner 3D Container preserving Z-depth layers */}
        <div
          className="relative z-10 h-full"
          style={{ transformStyle: canTilt ? 'preserve-3d' : undefined }}
        >
          {children}
        </div>
      </motion.div>
    </div>
  );
}
