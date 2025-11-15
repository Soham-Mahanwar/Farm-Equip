import React, { useState, useEffect } from 'react';
import type { Equipment } from '../types';

interface EditEquipmentModalProps {
  equipment: Equipment;
  onClose: () => void;
  onUpdateEquipment: (equipment: Omit<Equipment, 'id' | 'provider' | 'location'>) => void;
}

const CATEGORY_IMAGES: { [key: string]: string } = {
  Tractor: 'https://images.unsplash.com/photo-1627931938583-0a9e7f45b6f3?q=80&w=800&h=600&fit=crop',
  Harvester: 'https://images.unsplash.com/photo-1615725227788-53a1645a2794?q=80&w=800&h=600&fit=crop',
  Rotavator: 'https://images.pexels.com/photos/58597/pexels-photo-58597.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
};

export const EditEquipmentModal: React.FC<EditEquipmentModalProps> = ({ equipment, onClose, onUpdateEquipment }) => {
  const [name, setName] = useState(equipment.name);
  const [category, setCategory] = useState(equipment.category);
  const [pricePerHour, setPricePerHour] = useState(String(equipment.pricePerHour));
  const [pricePerDay, setPricePerDay] = useState(String(equipment.pricePerDay));
  const [image, setImage] = useState(equipment.images[0]);

  useEffect(() => {
    // This effect ensures that if a user changes the category
    // of an existing piece of equipment, the image URL updates
    // to the new category's default image, providing a sensible default.
    // The user can still override it by pasting a new URL.
    if (category !== equipment.category) {
       setImage(CATEGORY_IMAGES[category] || equipment.images[0]);
    }
  }, [category, equipment.category, equipment.images]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && category && pricePerHour && pricePerDay && image) {
      onUpdateEquipment({
        name,
        category,
        pricePerHour: Number(pricePerHour),
        pricePerDay: Number(pricePerDay),
        images: [image],
      });
    }
  };

  return (
    <div className="fixed inset-0 z-40 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden transform transition-all animate-scale-in">
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Edit Equipment</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Equipment Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Sonalika DI 745 III" className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 bg-white text-gray-900" required>
                  <option>Tractor</option>
                  <option>Harvester</option>
                  <option>Rotavator</option>
                </select>
              </div>
              <div className="flex gap-4">
                <div className="w-1/2">
                  <label className="block text-sm font-medium text-gray-700">Price per Hour (₹)</label>
                  <input type="number" value={pricePerHour} onChange={(e) => setPricePerHour(e.target.value)} placeholder="e.g., 550" className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" required />
                </div>
                <div className="w-1/2">
                  <label className="block text-sm font-medium text-gray-700">Price per Day (₹)</label>
                  <input type="number" value={pricePerDay} onChange={(e) => setPricePerDay(e.target.value)} placeholder="e.g., 5000" className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" required />
                </div>
              </div>
               <div>
                <label className="block text-sm font-medium text-gray-700">Image URL</label>
                <input type="text" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://images.unsplash.com/..." className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" required />
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100">Cancel</button>
            <button type="submit" className="px-6 py-2 text-sm font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow">Save Changes</button>
          </div>
        </form>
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