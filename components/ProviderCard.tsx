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
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <div className="p-4 flex-grow">
        <div className="flex items-start justify-between">
           <div className="flex items-center gap-4">
            <img className="w-16 h-16 rounded-full object-cover" src={provider.avatarUrl} alt={provider.name} />
            <div>
              <p className="text-lg font-bold text-gray-900">{provider.name}</p>
              <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                <MapPinIcon className="w-4 h-4" />
                <span>{provider.location}</span>
              </div>
               <div className="flex items-center gap-2 text-sm text-gray-600 mt-2">
                <TractorIcon className="w-5 h-5 text-emerald-600" />
                <span>{provider.equipmentCount} Equipment</span>
            </div>
            </div>
           </div>
            <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-2 py-1 rounded-full text-sm font-semibold">
              <StarIcon className="w-4 h-4" />
              <span>{provider.rating}</span>
            </div>
        </div>
      </div>
       <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end items-center">
            <button 
                onClick={() => onViewEquipment(provider)}
                className="px-4 py-2 bg-emerald-600 text-white text-sm font-bold rounded-lg shadow-md hover:bg-emerald-700 transition-all transform hover:scale-105"
            >
                View Equipment
            </button>
        </div>
    </div>
  );
};