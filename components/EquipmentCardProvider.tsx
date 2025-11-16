import React from 'react';
import type { Equipment } from '../types';
import { StarIcon } from './icons/StarIcon';
import { EditIcon } from './icons/EditIcon';
import { TrashIcon } from './icons/TrashIcon';
import { EyeIcon } from './icons/EyeIcon';

interface EquipmentCardProviderProps {
  equipment: Equipment;
  onViewBookings: (equipment: Equipment) => void;
  onEdit: (equipment: Equipment) => void;
  onRemove: (equipmentId: string) => void;
}

export const EquipmentCardProvider: React.FC<EquipmentCardProviderProps> = ({ equipment, onViewBookings, onEdit, onRemove }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200/80 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group">
      <div className="h-48 overflow-hidden relative">
        <img src={equipment.images[0]} alt={equipment.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
        <div className="absolute top-2 right-2 flex items-center gap-1.5 text-amber-600 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-bold shadow-md">
            <StarIcon className="w-5 h-5" />
            <span>{equipment.rating?.toFixed(1)}</span>
        </div>
      </div>
      <div className="p-5 flex-grow">
        <p className="text-sm font-semibold text-emerald-600">{equipment.category}</p>
        <h3 className="text-xl font-bold text-gray-800 truncate mt-1">{equipment.name}</h3>
        <p className="text-2xl font-black text-gray-900 mt-2">
            ₹{equipment.hourlyRate.toLocaleString()} <span className="text-base font-medium text-gray-500">/hr</span>
        </p>
      </div>
      <div className="px-5 pb-5 flex flex-col gap-2 text-sm font-bold">
         <button
          onClick={() => onViewBookings(equipment)}
          className="w-full flex justify-center items-center gap-2 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors duration-300">
            <EyeIcon className="w-5 h-5"/>
            <span>View Bookings</span>
        </button>
        <div className="flex gap-2">
            <button
            onClick={() => onEdit(equipment)}
            className="w-full flex justify-center items-center gap-2 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors duration-300">
                <EditIcon className="w-4 h-4" />
                <span>Edit</span>
            </button>
            <button
            onClick={() => onRemove(equipment.id)}
            className="w-full flex justify-center items-center gap-2 py-3 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors duration-300">
                <TrashIcon className="w-4 h-4" />
                <span>Remove</span>
            </button>
        </div>
      </div>
    </div>
  );
};