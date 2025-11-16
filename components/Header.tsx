
import React from 'react';
import { LogoutIcon } from './icons/LogoutIcon';
import { TractorIcon } from './icons/TractorIcon';

interface HeaderProps {
    title: string;
    onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, onLogout }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-20">
      <div className="max-w-5xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <TractorIcon className="w-8 h-8 text-emerald-600" />
            <h1 className="text-2xl font-bold text-gray-800">{title}</h1>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-red-600 transition-colors duration-300"
          >
            <LogoutIcon className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
};
