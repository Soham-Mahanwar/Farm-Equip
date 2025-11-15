import React from 'react';
import type { UserRole } from '../types';
import { TractorIcon } from './icons/TractorIcon';
import { HarvesterIcon } from './icons/HarvesterIcon';

interface WelcomeScreenProps {
  onSelectRole: (role: UserRole) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onSelectRole }) => {
  return (
    <div 
      className="relative flex flex-col items-center justify-center h-full p-4 text-center bg-cover bg-center"
      style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1920&h=1080&fit=crop')" }}
    >
      <div className="absolute inset-0 bg-black/50 z-0" />
      <div className="relative z-10 text-white">
        <h1 className="text-5xl font-bold mb-2">FarmEquip Connect</h1>
        <p className="text-lg text-gray-200 mb-12">The easiest way to rent farming equipment.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
          <button
            onClick={() => onSelectRole('farmer')}
            className="group p-8 bg-white/10 backdrop-blur-md rounded-xl shadow-lg hover:shadow-2xl hover:bg-white/20 hover:-translate-y-2 transition-all duration-300 border border-white/20"
          >
            <TractorIcon className="w-16 h-16 mx-auto text-white transition-colors" />
            <h2 className="text-2xl font-semibold mt-4">I'm a Farmer</h2>
            <p className="text-gray-200 mt-1">Find and book equipment near you.</p>
          </button>

          <button
            onClick={() => onSelectRole('provider')}
            className="group p-8 bg-white/10 backdrop-blur-md rounded-xl shadow-lg hover:shadow-2xl hover:bg-white/20 hover:-translate-y-2 transition-all duration-300 border border-white/20"
          >
            <HarvesterIcon className="w-16 h-16 mx-auto text-white transition-colors" />
            <h2 className="text-2xl font-semibold mt-4">I'm a Provider</h2>
            <p className="text-gray-200 mt-1">List your equipment and earn money.</p>
          </button>
        </div>
      </div>
    </div>
  );
};