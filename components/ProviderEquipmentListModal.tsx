import React from 'react';
import type { Provider, Equipment } from '../types';
import { EQUIPMENT_DATA } from '../constants'; // Using all equipment for simulation
import { StarIcon } from './icons/StarIcon';

interface ProviderEquipmentListModalProps {
  provider: Provider;
  onClose: () => void;
  onBookNow: (equipment: Equipment) => void;
}

export const ProviderEquipmentListModal: React.FC<ProviderEquipmentListModalProps> = ({ provider, onClose, onBookNow }) => {
  // In a real app, you'd fetch this. Here, we filter from all equipment.
  const providerEquipment = EQUIPMENT_DATA.filter(e => e.provider.id === provider.id);
  
  const handleBookAndClose = (equipment: Equipment) => {
    onClose();
    onBookNow(equipment);
  };

  return (
    <div className="fixed inset-0 z-40 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden transform transition-all animate-scale-in flex flex-col h-[90vh]">
        <div className="p-6 border-b sticky top-0 bg-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Equipment from {provider.name}</h2>
              <p className="text-gray-500">{provider.location}</p>
            </div>
             <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100">
               <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
        <div className="p-6 flex-grow overflow-y-auto">
          {providerEquipment.length > 0 ? (
            <div className="space-y-4">
              {providerEquipment.map(equipment => (
                <div key={equipment.id} className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-4">
                  <img src={equipment.images[0]} alt={equipment.name} className="w-24 h-24 rounded-md object-cover flex-shrink-0" />
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-gray-800">{equipment.name}</h3>
                    <p className="text-sm text-gray-500 capitalize">{equipment.category}</p>
                     <div className="flex items-center gap-2 mt-2">
                        <p className="text-lg font-bold text-gray-900">₹{equipment.pricePerHour}<span className="text-sm font-normal text-gray-500">/hr</span></p>
                        <span className="text-gray-300">|</span>
                         <p className="text-sm text-gray-500">₹{equipment.pricePerDay}/day</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleBookAndClose(equipment)}
                    className="px-5 py-2.5 bg-emerald-600 text-white font-bold rounded-lg shadow-md hover:bg-emerald-700 transition-all transform hover:scale-105"
                  >
                    Book Now
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-10">No equipment listed by this provider yet.</p>
          )}
        </div>
      </div>
      <style>{`
        @keyframes scale-in {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-scale-in { animation: scale-in 0.2s ease-out forwards; }
      `}</style>
    </div>
  );
};
