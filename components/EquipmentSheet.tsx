import React from 'react';
import type { Equipment } from '../types';
import { StarIcon } from './icons/StarIcon';

interface EquipmentSheetProps {
  equipment: Equipment | null;
  onClose: () => void;
  onBook: () => void;
}

export const EquipmentSheet: React.FC<EquipmentSheetProps> = ({ equipment, onClose, onBook }) => {
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);

  React.useEffect(() => {
    setActiveImageIndex(0);
  }, [equipment]);
  
  const handleImageChange = (index: number) => {
    setActiveImageIndex(index);
  };

  return (
    <div 
      className={`fixed inset-0 z-20 bg-black/50 transition-opacity duration-300 ${equipment ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} 
      onClick={onClose}
    >
      <div 
        className={`absolute bottom-0 left-0 right-0 z-30 bg-white rounded-t-2xl shadow-2xl p-4 transform transition-transform duration-300 ${equipment ? 'translate-y-0' : 'translate-y-full'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {equipment && (
        <>
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-1.5 bg-gray-300 rounded-full" />
            <div className="mt-4">
            {/* Image Carousel */}
            <div className="relative h-48 rounded-lg overflow-hidden mb-4">
                <img 
                src={equipment.images[activeImageIndex]} 
                alt={equipment.name} 
                className="w-full h-full object-cover transition-opacity duration-300" 
                />
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2">
                {equipment.images.map((_, index) => (
                    <button 
                    key={index} 
                    onClick={() => handleImageChange(index)} 
                    className={`w-2 h-2 rounded-full ${index === activeImageIndex ? 'bg-white' : 'bg-white/50'}`} 
                    />
                ))}
                </div>
            </div>
            
            <h2 className="text-2xl font-bold text-gray-800">{equipment.name}</h2>
            <span className="text-sm text-gray-500 capitalize">{equipment.category}</span>
            
            {/* Provider Info */}
            <div className="flex items-center justify-between my-4 py-3 border-y">
                <div className="flex items-center gap-3">
                <img src={equipment.provider.avatarUrl} alt={equipment.provider.name} className="w-12 h-12 rounded-full object-cover"/>
                <div>
                    <p className="font-semibold text-gray-800">{equipment.provider.name}</p>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                    <StarIcon className="w-4 h-4 text-amber-400" />
                    <span>{equipment.provider.rating}</span>
                    <span className="text-gray-400">({equipment.provider.reviews} reviews)</span>
                    </div>
                </div>
                </div>
                <button className="px-3 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-100 rounded-full">View Profile</button>
            </div>
            
            {/* Pricing and Booking */}
            <div className="flex items-center justify-between">
                <div>
                <p className="text-2xl font-bold text-gray-900">₹{equipment.pricePerHour}<span className="text-base font-normal text-gray-500">/hr</span></p>
                <p className="text-sm text-gray-500">₹{equipment.pricePerDay}/day</p>
                </div>
                <button
                onClick={onBook}
                className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-lg shadow-lg hover:bg-emerald-700 transition-all transform hover:scale-105"
                >
                Book Now
                </button>
            </div>
            </div>
        </>
        )}
      </div>
    </div>
  );
};