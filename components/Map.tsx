import React, { useState } from 'react';
import type { Equipment } from '../types';
import { TractorIcon } from './icons/TractorIcon';
import { HarvesterIcon } from './icons/HarvesterIcon';
import { RotavatorIcon } from './icons/RotavatorIcon';


interface MapProps {
  equipment: Equipment[];
  onSelectEquipment: (equipment: Equipment) => void;
  selectedEquipmentId?: string;
}

const categoryIconMap: { [key: string]: React.ComponentType<{ className?: string }> } = {
  tractor: TractorIcon,
  harvester: HarvesterIcon,
  rotavator: RotavatorIcon,
};


export const Map: React.FC<MapProps> = ({ equipment, onSelectEquipment, selectedEquipmentId }) => {
  const [pan, setPan] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY, currentTarget } = e;
    const { width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX / width - 0.5) * 40; // Pan range in pixels
    const y = (clientY / height - 0.5) * 40;
    setPan({ x: -x, y: -y });
  };


  return (
    <div 
      className="relative w-full h-full bg-gray-200 overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPan({x: 0, y: 0})}
    >
        <div 
         className="absolute -inset-8 transition-transform duration-300 ease-out"
         style={{ transform: `translate(${pan.x}px, ${pan.y}px)` }}
        >
          <img
            src="https://images.unsplash.com/photo-1594736937963-12154f6f890c?q=80&w=1920&h=1080&fit=crop"
            alt="Map of a rural area"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10" />

          {equipment.map((item) => {
            const Icon = categoryIconMap[item.category];
            const isSelected = selectedEquipmentId === item.id;
            return (
              <div
                key={item.id}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                style={{ top: item.location.top, left: item.location.left }}
                onClick={() => onSelectEquipment(item)}
              >
                <div className={`p-2 rounded-full shadow-xl transition-all duration-300 ${isSelected ? 'bg-emerald-500 scale-110' : 'bg-white animate-pulse-map-pin'}`}>
                  <Icon className={`w-6 h-6 transition-colors duration-300 ${isSelected ? 'text-white' : 'text-emerald-700'}`} />
                </div>
                <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 text-xs text-white bg-gray-800 rounded whitespace-nowrap transition-opacity duration-300 opacity-0 group-hover:opacity-100 ${isSelected ? '!opacity-100' : ''}`}>
                  {item.name}
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};