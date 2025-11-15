import React, { useState, useMemo } from 'react';
import { Header } from './Header';
import { Map } from './Map';
import { CategoryFilter } from './CategoryFilter';
import { EquipmentSheet } from './EquipmentSheet';
import { EQUIPMENT_DATA } from '../constants';
import type { Equipment, View } from '../types';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';

interface FarmerMapScreenProps {
  onNavigate: (view: View) => void;
  onBookEquipment: (equipment: Equipment) => void;
}

export const FarmerMapScreen: React.FC<FarmerMapScreenProps> = ({ onNavigate, onBookEquipment }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedEquipment, setSelectedEquipment] = useState<Equipment | null>(null);

  const filteredEquipment = useMemo(() => {
    if (selectedCategory === 'all') {
      return EQUIPMENT_DATA;
    }
    return EQUIPMENT_DATA.filter(item => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleSelectCategory = (categoryId: string) => {
    if (selectedCategory === categoryId) {
      setSelectedCategory('all');
    } else {
      setSelectedCategory(categoryId);
    }
    setSelectedEquipment(null);
  };

  const handleSelectEquipment = (equipment: Equipment) => {
    setSelectedEquipment(equipment);
  };

  const handleCloseSheet = () => {
    setSelectedEquipment(null);
  };

  const handleOpenBookingModal = () => {
    if (selectedEquipment) {
      onBookEquipment(selectedEquipment);
    }
  };

  return (
    <div className="h-screen w-screen bg-gray-100 flex flex-col relative overflow-hidden">
      <button onClick={() => onNavigate('farmerDashboard')} className="absolute top-5 left-5 z-20 p-3 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors">
        <ArrowLeftIcon className="w-6 h-6 text-gray-700" />
      </button>
      <Header />
      <main className="flex-grow relative">
        <Map 
          equipment={filteredEquipment} 
          onSelectEquipment={handleSelectEquipment}
          selectedEquipmentId={selectedEquipment?.id}
        />
      </main>
      <CategoryFilter 
        selectedCategory={selectedCategory} 
        onSelectCategory={handleSelectCategory}
      />
      <EquipmentSheet 
        equipment={selectedEquipment} 
        onClose={handleCloseSheet}
        onBook={handleOpenBookingModal}
      />
    </div>
  );
}