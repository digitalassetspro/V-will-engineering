import React from 'react';

interface VWillLogoProps {
  variant?: 'light-bg' | 'dark-bg' | 'mark-only';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Precision vector recreation of the attached V-Will Engineering VW upward-arrow monogram.
 * Preserves the exact steel-blue (#5C85E0) to luminous champagne-gold (#FAF192) transition
 * and bold upward growth arrow geometry on both light and dark surfaces.
 */
export function VWillMarkSvg({
  className = 'w-10 h-8',
  idSuffix = 'main',
}: {
  className?: string;
  idSuffix?: string;
}) {
  const gradId = `vwill-brand-grad-${idSuffix}`;

  return (
    <svg
      viewBox="0 0 220 175"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="V-Will Engineering VW upward arrow monogram"
    >
      <defs>
        <linearGradient id={gradId} x1="22" y1="100" x2="112" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5C85E0" />
          <stop offset="68%" stopColor="#658CE2" />
          <stop offset="86%" stopColor="#A5B8C8" />
          <stop offset="100%" stopColor="#FAF192" />
        </linearGradient>
      </defs>
      {/* Unified VW monogram extending into the signature upward engineering arrow */}
      <path
        d="M16 74 H40 L57 124 L76 74 H103 L119 124 L136 74 H153 L166 118 L187 48 L173 47 L203 12 L214 50 L200 49 L170 156 H148 L137 118 L125 156 H103 L89 109 L70 156 H47 L16 74 Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

export function VWillLogo({
  variant = 'light-bg',
  size = 'md',
  className = '',
}: VWillLogoProps) {
  const markFrameClasses =
    size === 'sm'
      ? 'w-9 h-8 p-1'
      : size === 'lg'
        ? 'w-14 h-12 p-1.5'
        : 'w-11 h-9 p-1.5';

  const textClasses =
    size === 'sm'
      ? 'text-base'
      : size === 'lg'
        ? 'text-2xl'
        : 'text-lg';

  const isDarkSurface = variant === 'dark-bg';

  if (variant === 'mark-only') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-sm bg-[#202724] border border-[#C6A46A]/30 ${markFrameClasses} ${className}`}
      >
        <VWillMarkSvg className="w-full h-full" idSuffix={`mark-${size}`} />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <span
        className={`inline-flex items-center justify-center rounded-sm shrink-0 ${
          isDarkSurface
            ? 'bg-[#141917] border border-[#C6A46A]/35'
            : 'bg-[#202724] border border-[#202724]'
        } ${markFrameClasses}`}
      >
        <VWillMarkSvg className="w-full h-full" idSuffix={`${variant}-${size}`} />
      </span>
      <span
        className={`font-display font-bold tracking-tight whitespace-nowrap shrink-0 ${textClasses} ${
          isDarkSurface ? 'text-[#F7F5EF]' : 'text-[#202724]'
        }`}
      >
        V-Will Engineering
      </span>
    </span>
  );
}
