import React from 'react';
import type { Provider } from '../types';
import { StarIcon } from './icons/StarIcon';
import { MapPinIcon } from './icons/MapPinIcon';
import { TractorIcon } from './icons/TractorIcon';


interface ProviderCardProps {
  provider: Provider;
  onViewEquipment: (provider: Provider) => void;
}

export const ProviderCard: React.FC<ProviderCardProps> = ({ provider, onViewEquipment }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200/80 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
      <div className="p-5 flex-grow">
        <div className="flex items-start justify-between">
           <div className="flex items-center gap-4">
            <div className="relative">
                <img className="w-16 h-16 rounded-full object-cover ring-4 ring-emerald-500/20" src={provider.avatarUrl} alt={provider.name} />
                <span className="absolute bottom-0 right-0 block h-4 w-4 rounded-full bg-green-500 border-2 border-white"></span>
            </div>
            <div className="flex-grow">
              <p className="text-lg font-bold text-gray-900">{provider.name}</p>
              <div className="flex items-center gap-1.5 text-sm text-gray-500 mt-1">
                <MapPinIcon className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{provider.location}</span>
              </div>
            </div>
           </div>
            <div className="flex items-center gap-1 text-amber-600 bg-amber-100 px-2.5 py-1 rounded-full text-sm font-bold">
              <StarIcon className="w-4 h-4" />
              <span>{provider.rating.toFixed(1)}</span>
            </div>
        </div>
         <div className="flex items-center gap-2 text-sm text-gray-700 mt-4 bg-gray-50 p-2 rounded-lg">
            <TractorIcon className="w-5 h-5 text-emerald-600" />
            <span className="font-semibold">{provider.equipmentCount} Equipment available</span>
        </div>
      </div>
       <div className="p-4 bg-gray-50/70 border-t border-gray-100 flex justify-end items-center">
            <button 
                onClick={() => onViewEquipment(provider)}
                className="px-5 py-2.5 bg-emerald-600 text-white text-sm font-bold rounded-lg shadow-md hover:bg-emerald-700 group-hover:scale-105 transition-all duration-300"
            >
                View Equipment
            </button>
        </div>
    </div>
  );
};