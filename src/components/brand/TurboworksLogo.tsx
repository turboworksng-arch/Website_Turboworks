import React from 'react';

interface TurboworksLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
  className?: string;
}

/**
 * Bespoke geometric SVG brand mark + wordmark for Turboworks.
 * Isolated here so it can be swapped cleanly if final brand assets change.
 */
export const TurboworksLogo: React.FC<TurboworksLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  className = '',
}) => {
  const isLightOnDark = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="64"
          height="64"
          rx="14"
          fill={isLightOnDark ? '#112C4E' : '#07192E'}
          stroke={isLightOnDark ? 'rgba(255,255,255,0.14)' : 'none'}
          strokeWidth="2"
        />
        <path
          d="M14 20H50L44.5 29H36.5V48H27.5V29H19.5L14 20Z"
          fill="#FFFFFF"
        />
        <path d="M39.5 34H50L44.5 43H39.5V34Z" fill="#00D4FF" />
        <path d="M14 34H24.5V43H19.5L14 34Z" fill="#0066FF" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-[var(--font-display)] text-[1.15rem] font-extrabold tracking-[-0.03em] ${
            isLightOnDark ? 'text-white' : 'text-[#07192E]'
          }`}
        >
          TURBO<span className={isLightOnDark ? 'text-[#00D4FF]' : 'text-[#0066FF]'}>WORKS</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 font-[var(--font-mono)] text-[0.62rem] uppercase tracking-[0.14em] ${
              isLightOnDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Technology & Transformation
          </span>
        )}
      </span>
    </span>
  );
};
