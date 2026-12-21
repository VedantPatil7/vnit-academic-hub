'use client';

import React, { useEffect, useState } from 'react';
import { useVisualTheme } from '@/components/theme/VisualThemeContext';

export function AtmosphericFrame() {
  const { isAtmospheric, introPercent, introPhase } = useVisualTheme();
  const [dims, setDims] = useState({ width: 1440, height: 900, inset: 28 });

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const inset = w < 768 ? 12 : 28;
      setDims({ width: w, height: h, inset });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  if (!isAtmospheric) return null;

  const rectW = Math.max(100, dims.width - dims.inset * 2);
  const rectH = Math.max(100, dims.height - dims.inset * 2);
  const rx = Math.min(28, rectW / 8, rectH / 8);

  // Exact rounded rectangle perimeter so strokeDasharray traces 1:1 with 0-100%
  const straightW = Math.max(0, rectW - 2 * rx);
  const straightH = Math.max(0, rectH - 2 * rx);
  const perimeter = 2 * (straightW + straightH) + 2 * Math.PI * rx;
  const dashOffset = perimeter * (1 - Math.min(100, Math.max(0, introPercent)) / 100);

  // Path starting from top-left after corner arc, tracing clockwise around all 4 corners
  const x0 = dims.inset;
  const y0 = dims.inset;
  const d = [
    `M ${x0 + rx} ${y0}`,
    `H ${x0 + rectW - rx}`,
    `A ${rx} ${rx} 0 0 1 ${x0 + rectW} ${y0 + rx}`,
    `V ${y0 + rectH - rx}`,
    `A ${rx} ${rx} 0 0 1 ${x0 + rectW - rx} ${y0 + rectH}`,
    `H ${x0 + rx}`,
    `A ${rx} ${rx} 0 0 1 ${x0} ${y0 + rectH - rx}`,
    `V ${y0 + rx}`,
    `A ${rx} ${rx} 0 0 1 ${x0 + rx} ${y0}`,
    'Z',
  ].join(' ');

  return (
    <svg
      aria-hidden="true"
      width={dims.width}
      height={dims.height}
      viewBox={`0 0 ${dims.width} ${dims.height}`}
      className="pointer-events-none fixed inset-0 z-30"
    >
      {/* Subtle base guide once frame finishes */}
      {introPhase >= 2 && (
        <path
          d={d}
          fill="none"
          stroke="rgba(255, 255, 255, 0.14)"
          strokeWidth={1}
        />
      )}

      {/* Synchronized 1px luminous frame trace */}
      <path
        d={d}
        fill="none"
        stroke="rgba(255, 255, 255, 0.36)"
        strokeWidth={1}
        strokeLinecap="round"
        strokeDasharray={perimeter}
        strokeDashoffset={dashOffset}
        style={{
          filter: 'drop-shadow(0 0 10px rgba(255, 255, 255, 0.22))',
        }}
      />
    </svg>
  );
}
