import React from 'react';

interface BrandEmblemProps {
  className?: string;
}

export function BrandEmblem({ className = 'w-8 h-8' }: BrandEmblemProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="9"
        fill="#2D1B69"
        stroke="#C9A84C"
        strokeOpacity="0.65"
        strokeWidth="1.25"
      />
      <path
        d="M20 7.5L29.5 17L20 32.5L10.5 17L20 7.5Z"
        stroke="#C9A84C"
        strokeWidth="1.6"
        fill="#4A2C8A"
        fillOpacity="0.55"
      />
      <path d="M20 13.5L24.2 17.7L20 26.5L15.8 17.7L20 13.5Z" fill="#C9A84C" />
    </svg>
  );
}
