'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useSpatial } from './SpatialContext';

export interface SpatialCardProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: string;
  secondaryColor?: string;
  enableTilt?: boolean;
  onClick?: () => void;
}

export function SpatialCard({
  children,
  className,
  accentColor,
  secondaryColor,
  enableTilt = true,
  onClick,
}: SpatialCardProps) {
  const { prefersReducedMotion } = useSpatial();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [canTilt, setCanTilt] = useState(false);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), {
    stiffness: 280,
    damping: 26,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-6, 6]), {
    stiffness: 280,
    damping: 26,
  });
  const sheenX = useTransform(mouseX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(mouseY, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setCanTilt(finePointer && enableTilt && !prefersReducedMotion);
  }, [enableTilt, prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const glowColor = accentColor || 'var(--primary)';
  const glowSecondary = secondaryColor || 'var(--secondary)';

  return (
    <div style={{ perspective: canTilt ? 1000 : undefined }} className="h-full">
      <motion.div
        ref={cardRef}
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: canTilt ? rotateX : 0,
          rotateY: canTilt ? rotateY : 0,
          transformStyle: canTilt ? 'preserve-3d' : undefined,
          boxShadow: hovered
            ? `0 18px 42px -14px ${glowColor}45, 0 0 0 1px ${glowColor}40`
            : undefined,
        }}
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        className={cn(
          'glass-card relative h-full overflow-hidden rounded-2xl border border-white/10 border-t-white/20 backdrop-blur-xl transition-colors duration-300',
          className
        )}
      >
        {/* Top luminous signature hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `linear-gradient(90deg, ${glowColor}, ${glowSecondary})`,
          }}
        />

        {/* Specular cursor sheen */}
        {canTilt && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: `radial-gradient(360px circle at ${sheenX.get()} ${sheenY.get()}, ${glowColor}1f, transparent 70%)`,
            }}
          />
        )}

        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </div>
  );
}
