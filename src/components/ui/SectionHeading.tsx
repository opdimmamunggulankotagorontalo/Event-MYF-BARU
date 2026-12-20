import React from 'react';

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: 'dark' | 'light';
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  theme = 'dark',
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}
    >
      <div
        className={`flex items-center gap-2.5 text-xs sm:text-sm font-medium tracking-wide mb-3 sm:mb-4 ${
          align === 'center' ? 'justify-center' : ''
        } ${isDark ? 'text-[#C9A84C]' : 'text-[#6B3FA0]'}`}
      >
        {index && <span className="font-mono tabular-nums">{index}</span>}
        {index && <span aria-hidden="true">·</span>}
        <span>{eyebrow}</span>
      </div>

      <h2
        className={`text-[clamp(1.65rem,5.4vw,2.75rem)] font-extrabold tracking-tight leading-[1.12] ${
          isDark ? 'text-[#F5F0FC]' : 'text-[#1E1148]'
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed max-w-[65ch] ${
            align === 'center' ? 'mx-auto' : ''
          } ${isDark ? 'text-[#CFC0E8]' : 'text-[#4D3B73]'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
