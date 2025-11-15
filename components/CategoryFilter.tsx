
import React from 'react';
import type { Category } from '../types';
import { CATEGORIES } from '../constants';

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({ selectedCategory, onSelectCategory }) => {
  return (
    <div className="absolute bottom-24 md:bottom-32 left-0 right-0 z-10">
       <div className="flex gap-3 px-4 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none', '-ms-overflow-style': 'none' }}>
        {CATEGORIES.map((category) => {
          if (category.id === 'all') return null; // Don't show 'All' as a button
          const isSelected = selectedCategory === category.id;
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id)}
              className={`flex-shrink-0 flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full shadow-md transition-all duration-200 ${
                isSelected
                  ? 'bg-emerald-600 text-white transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
