import React from 'react';
import type { Equipment } from '../types';
import { StarIcon } from './icons/StarIcon';

interface EquipmentCardProviderProps {
  equipment: Equipment;
  onViewBookings: (equipment: Equipment) => void;
  onEdit: (equipment: Equipment) => void;
  onRemove: (equipmentId: string) => void;
}

export const EquipmentCardProvider: React.FC<EquipmentCardProviderProps> = ({ equipment, onViewBookings, onEdit, onRemove }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-shadow duration-300 hover:shadow-lg">
      <div className="h-40 overflow-hidden">
        <img src={equipment.images[0]} alt={equipment.name} className="w-full h-full object-cover" />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-800 truncate">{equipment.name}</h3>
        <p className="text-sm text-gray-500">{equipment.category}</p>
        {equipment.rating && (
          <div className="flex items-center gap-1 mt-2">
            <StarIcon className="w-5 h-5 text-amber-400" />
            <span className="font-semibold text-gray-700">{equipment.rating}</span>
          </div>
        )}
      </div>
      <div className="px-4 pb-4 flex gap-2 text-sm font-medium">
        <button 
          onClick={() => onEdit(equipment)}
          className="flex-1 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors">
          Edit
        </button>
        <button 
          onClick={() => onRemove(equipment.id)}
          className="flex-1 py-2 bg-red-100 text-red-700 rounded-md hover:bg-red-200 transition-colors">
          Remove
        </button>
        <button 
          onClick={() => onViewBookings(equipment)}
          className="flex-[2] py-2 bg-emerald-700 text-white rounded-md hover:bg-emerald-800 transition-colors">
            View Bookings
        </button>
      </div>
    </div>
  );
};