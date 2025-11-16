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
      className="relative flex flex-col items-center justify-center h-full text-center overflow-hidden"
    >
      <video
        autoPlay
        loop
        muted
        className="absolute z-0 w-auto min-w-full min-h-full max-w-none"
      >
        <source
          src="https://cdn.pixabay.com/video/2024/02/26/200843-914350116_large.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-black/60 z-10" />
      <div className="relative z-20 text-white p-4">
        <h1 className="text-6xl font-extrabold mb-3 leading-tight">FarmEquip Connect</h1>
        <p className="text-xl text-gray-200 mb-12 max-w-2xl mx-auto">Your one-stop solution for renting and listing high-quality farming equipment.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-3xl">
          <div
            onClick={() => onSelectRole('farmer')}
            className="group p-8 bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl hover:shadow-2xl hover:bg-white/20 transform hover:-translate-y-2 transition-all duration-300 border border-white/20 cursor-pointer"
          >
            <TractorIcon className="w-20 h-20 mx-auto text-white transition-transform duration-300 group-hover:scale-110" />
            <h2 className="text-3xl font-bold mt-5">I'm a Farmer</h2>
            <p className="text-gray-200 mt-2">Find and book the best equipment in your area with just a few clicks.</p>
          </div>

          <div
            onClick={() => onSelectRole('provider')}
            className="group p-8 bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl hover:shadow-2xl hover:bg-white/20 transform hover:-translate-y-2 transition-all duration-300 border border-white/20 cursor-pointer"
          >
            <HarvesterIcon className="w-20 h-20 mx-auto text-white transition-transform duration-300 group-hover:scale-110" />
            <h2 className="text-3xl font-bold mt-5">I'm a Provider</h2>
            <p className="text-gray-200 mt-2">List your equipment, connect with farmers, and maximize your earnings.</p>
          </div>
        </div>
      </div>
    </div>
  );
};