
import React from 'react';
import { MapPinIcon } from './icons/MapPinIcon';

export const Header: React.FC = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-10 p-4 bg-gradient-to-b from-black/50 to-transparent">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between gap-4 p-3 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg">
          <div className="flex items-center gap-2 min-w-0">
            <MapPinIcon className="w-6 h-6 text-emerald-600 flex-shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-xs text-gray-500">Your Location</span>
              <span className="text-sm font-semibold text-gray-800 truncate">
                Near Anaj Mandi, Punjab
              </span>
            </div>
          </div>
          <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5 text-gray-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};
