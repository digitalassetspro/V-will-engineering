import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

/**
 * Subtle luxury 3D architectural perspective tilt on desktop pointer move.
 * Uses GPU-composited transforms only (rotateX, rotateY, translateZ) and automatically
 * disables tilt when prefers-reduced-motion is enabled.
 */
export function Tilt3DCard({
  children,
  className = '',
  intensity = 5,
}: Tilt3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * intensity * 2;
    const rx = (0.5 - py) * intensity * 2;
    setTilt({
      rx,
      ry,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50, active: false });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative ${className}`}
      style={{ perspective: '1200px' }}
    >
      <div
        className="w-full h-full relative"
        style={{
          transformStyle: 'preserve-3d',
          transform: prefersReduced
            ? 'none'
            : `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateZ(0)`,
          transition: tilt.active
            ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {children}
        {!prefersReduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-sm transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(198,164,106,0.16), transparent 55%)`,
            }}
          />
        )}
      </div>
    </div>
  );
}

interface ArchitecturalRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Smooth GPU-only architectural scroll entrance (opacity + translateY).
 */
export function ArchitecturalReveal({
  children,
  delay = 0,
  className = '',
}: ArchitecturalRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Subtle animated architectural blueprint drafting grid for luxury backgrounds.
 */
export function ArchitecturalGridBackdrop({ dark = false }: { dark?: boolean }) {
  const lineColor = dark ? 'rgba(198,164,106,0.09)' : 'rgba(11,73,59,0.05)';
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
        backgroundSize: '48px 48px',
        maskImage: 'radial-gradient(ellipse at 70% 40%, black 25%, transparent 80%)',
        WebkitMaskImage: 'radial-gradient(ellipse at 70% 40%, black 25%, transparent 80%)',
      }}
    />
  );
}
