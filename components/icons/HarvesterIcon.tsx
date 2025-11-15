
import React from 'react';

export const HarvesterIcon: React.FC<{ className?: string }> = ({ className }) => (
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
    <path d="M3 4h18" />
    <path d="M5 4v16" />
    <path d="M19 4v16" />
    <path d="M21 12H3" />
    <path d="M9 4v8" />
    <path d="M15 4v8" />
  </svg>
);
