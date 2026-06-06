/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Category } from '../types';
import { categories } from '../data';
import * as LucideIcons from 'lucide-react';

interface CategoriesListProps {
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
}

export default function CategoriesList({
  selectedCategory,
  onSelectCategory,
}: CategoriesListProps) {
  
  // Dynamic component renderer for Lucide icons
  const renderIcon = (iconName: string, active: boolean) => {
    // Falls back to Heart if not found
    const IconComponent = (LucideIcons as any)[iconName] || LucideIcons.Heart;
    return <IconComponent className={`w-6 h-6 transition-transform duration-300 group-hover:scale-110 ${
      active ? 'text-white' : 'text-emerald-600'
    }`} />;
  };

  return (
    <section id="categories-section" className="py-20 bg-gray-50/50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-emerald-700 bg-emerald-100/70 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider">
            Recherche thématique
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mt-4">
            Parcourir par catégories
          </h2>
          <p className="text-gray-500 mt-3 text-sm sm:text-base">
            Sélectionnez une thématique pour découvrir et soutenir des cagnottes spécifiques correspondant à vos valeurs de solidarité.
          </p>
        </div>

        {/* 12 Grid blocks */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {/* "Toutes" reset category button */}
          <button
            id="cat-btn-all"
            onClick={() => onSelectCategory(null)}
            className={`group p-5 rounded-3xl border text-center transition-all duration-300 flex flex-col items-center justify-center cursor-pointer ${
              selectedCategory === null
                ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/25'
                : 'bg-white border-gray-100 hover:border-emerald-200 hover:shadow-md text-gray-700'
            }`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 ${
              selectedCategory === null ? 'bg-white/20' : 'bg-emerald-50'
            }`}>
              <LucideIcons.LayoutGrid className={`w-6 h-6 ${selectedCategory === null ? 'text-white' : 'text-emerald-600'}`} />
            </div>
            <span className="text-xs sm:text-sm font-semibold select-none">Toutes les collectes</span>
          </button>

          {/* Individual Category buttons */}
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-btn-${cat.id}`}
                onClick={() => onSelectCategory(cat.id)}
                className={`group p-5 rounded-3xl border text-center transition-all duration-300 flex flex-col items-center justify-center cursor-pointer ${
                  isActive
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-600/25'
                    : 'bg-white border-gray-100 hover:border-emerald-200 hover:shadow-md text-gray-700'
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 ${
                  isActive ? 'bg-white/20' : 'bg-emerald-50'
                }`}>
                  {renderIcon(cat.iconName, isActive)}
                </div>
                <span className="text-xs sm:text-sm font-semibold select-none block truncate w-full">
                  {cat.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
