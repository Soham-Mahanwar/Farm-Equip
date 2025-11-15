
import React from 'react';

export const TractorIcon: React.FC<{ className?: string }> = ({ className }) => (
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
    <path d="M3 4h15l2 2v7l-3 3h-4l-3-3" />
    <path d="m15 13-3 3H3V7l3-3" />
    <path d="M9 16H5" />
    <path d="M18 16h-4" />
    <circle cx="7" cy="18" r="2" />
    <circle cx="16" cy="18" r="2" />
  </svg>
);
