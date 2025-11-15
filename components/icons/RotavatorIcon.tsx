
import React from 'react';

export const RotavatorIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2 17h20" />
    <path d="M4 17V7" />
    <path d="M8 17V7" />
    <path d="M12 17V7" />
    <path d="M16 17V7" />
    <path d="M20 17V7" />
    <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2" />
  </svg>
);
