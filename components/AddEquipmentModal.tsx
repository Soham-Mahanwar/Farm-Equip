import React, { useState, useEffect } from 'react';
import type { Equipment } from '../types';

interface AddEquipmentModalProps {
  onClose: () => void;
  onAddEquipment: (equipment: Omit<Equipment, 'id' | 'provider' | 'location'>) => void;
}

const CATEGORY_IMAGES: { [key: string]: string } = {
  Tractor: 'https://images.unsplash.com/photo-1627931938583-0a9e7f45b6f3?q=80&w=800&h=600&fit=crop',
  Harvester: 'https://images.unsplash.com/photo-1615725227788-53a1645a2794?q=80&w=800&h=600&fit=crop',
  Rotavator: 'https://images.pexels.com/photos/58597/pexels-photo-58597.jpeg?auto=compress&cs=tinysrgb&w=800&h=600',
};

export const AddEquipmentModal: React.FC<AddEquipmentModalProps> = ({ onClose, onAddEquipment }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Tractor');
  const [pricePerHour, setPricePerHour] = useState('');
  const [pricePerDay, setPricePerDay] = useState('');
  const [image, setImage] = useState(CATEGORY_IMAGES.Tractor);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (CATEGORY_IMAGES[category]) {
      setImage(CATEGORY_IMAGES[category]);
      setImageError(false);
    }
  }, [category]);
  
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImage(e.target.value);
    setImageError(false);
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && category && pricePerHour && pricePerDay && image && !imageError) {
      onAddEquipment({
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
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl overflow-hidden transform transition-all animate-scale-in">
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Equipment</h2>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/2 space-y-4">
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
              </div>
              <div className="md:w-1/2">
                 <div>
                  <label className="block text-sm font-medium text-gray-700">Image URL</label>
                  <input type="text" value={image} onChange={handleImageChange} placeholder="https://images.unsplash.com/..." className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" required />
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Image Preview</label>
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden border">
                      {image && !imageError ? (
                          <img 
                              src={image} 
                              alt="Preview" 
                              className="w-full h-full object-cover" 
                              onError={() => setImageError(true)} 
                              onLoad={() => setImageError(false)}
                              key={image} // Force re-render on image URL change
                          />
                      ) : (
                          <span className="text-xs text-gray-500 p-2 text-center">Invalid or no image URL provided</span>
                      )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100">Cancel</button>
            <button type="submit" className="px-6 py-2 text-sm font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow">Add Equipment</button>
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