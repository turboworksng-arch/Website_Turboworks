import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}) => {
  const isDark = theme === 'dark';
  const isCentered = align === 'center';

  return (
    <div
      className={`${isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'} ${className}`}
    >
      <div
        className={`inline-flex items-center gap-2 font-[var(--font-mono)] text-xs font-medium uppercase tracking-[0.16em] ${
          isDark ? 'text-[#00D4FF]' : 'text-[#0052CC]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            isDark ? 'bg-[#00D4FF]' : 'bg-[#0066FF]'
          }`}
          aria-hidden="true"
        />
        {eyebrow}
      </div>
      <h2
        className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${
          isDark ? 'text-white' : 'text-[#0B192C]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isDark ? 'text-slate-300' : 'text-[#475569]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
};
