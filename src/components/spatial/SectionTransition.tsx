'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useSpatial } from './SpatialContext';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';
import { cn } from '@/lib/utils';

interface SectionEntranceProps {
  children: React.ReactNode;
  sectionKey: string;
  className?: string;
}

/**
 * Warp Morph / 3D Unfold entrance for opened subjects and learning workspaces,
 * paired with a brief luminous light-scan sweep and receding hub feedback.
 */
export function SectionEntrance({
  children,
  sectionKey,
  className,
}: SectionEntranceProps) {
  const { triggerWarpBurst, prefersReducedMotion, activePalette } = useSpatial();
  const { isAtmospheric } = useVisualTheme();
  const [scanDone, setScanDone] = useState(false);

  useEffect(() => {
    setScanDone(false);
    if (!isAtmospheric) {
      triggerWarpBurst();
    }
    const timer = window.setTimeout(() => setScanDone(true), 750);
    return () => window.clearTimeout(timer);
  }, [sectionKey, triggerWarpBurst, isAtmospheric]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  if (isAtmospheric) {
    return (
      <motion.div
        key={`atmo-${sectionKey}`}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className={cn('relative', className)}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div style={{ perspective: 1200 }} className={cn('relative', className)}>
      {/* Brief luminous light-scan sweep on section open tinted in subject's gemstone color */}
      {!scanDone && (
        <motion.div
          key={`scan-${sectionKey}`}
          aria-hidden="true"
          initial={{ opacity: 0.95, y: '-20%' }}
          animate={{ opacity: 0, y: '120%' }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-x-0 top-0 z-30 h-40"
          style={{
            background: `linear-gradient(180deg, transparent, ${activePalette.primary}40 48%, ${activePalette.secondary}28 65%, transparent)`,
          }}
        />
      )}

      <motion.div
        key={`unfold-${sectionKey}`}
        initial={{
          opacity: 0,
          scale: 0.94,
          rotateX: 7,
          y: 18,
          filter: 'blur(6px)',
        }}
        animate={{
          opacity: 1,
          scale: 1,
          rotateX: 0,
          y: 0,
          filter: 'blur(0px)',
        }}
        transition={{
          duration: 0.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformOrigin: 'top center' }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function CascadeGroup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { prefersReducedMotion } = useSpatial();
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.06, delayChildren: 0.08 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function CascadeItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { prefersReducedMotion } = useSpatial();
  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 14, filter: 'blur(4px)' },
        visible: {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
