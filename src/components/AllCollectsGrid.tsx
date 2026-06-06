/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cause, Category } from '../types';
import { categories } from '../data';
import { Users, Eye, ArrowUpDown, RefreshCw, Layers, Sparkles, SlidersHorizontal } from 'lucide-react';

interface AllCollectsGridProps {
  causes: Cause[];
  selectedCategory: string | null;
  onSelectCategory: (catId: string | null) => void;
  searchQuery: string;
  onSelectCause: (causeId: string) => void;
  onOpenDonateModal: (causeGroup?: { id: string; title: string }) => void;
}

type SortOption = 'recent' | 'urgent' | 'views' | 'goal-low' | 'goal-high';

export default function AllCollectsGrid({
  causes,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSelectCause,
  onOpenDonateModal,
}: AllCollectsGridProps) {
  const [sortBy, setSortBy] = useState<SortOption>('recent');

  // 1. Filter causes by selected category
  let filteredCauses = causes.filter((cause) => {
    const matchesCategory = selectedCategory ? cause.category === selectedCategory : true;
    
    // 2. Filter by search query (checks title, description & beneficiary name)
    const normalizedQuery = searchQuery.toLowerCase().trim();
    const matchesSearch = normalizedQuery
      ? cause.title.toLowerCase().includes(normalizedQuery) ||
        cause.beneficiary.toLowerCase().includes(normalizedQuery) ||
        cause.description.toLowerCase().includes(normalizedQuery)
      : true;

    return matchesCategory && matchesSearch;
  });

  // 3. Sort logic
  filteredCauses = [...filteredCauses].sort((a, b) => {
    switch (sortBy) {
      case 'urgent':
        if (a.urgent && !b.urgent) return -1;
        if (!a.urgent && b.urgent) return 1;
        return b.collected / b.target - a.collected / a.target; // higher completion ratio first
      case 'views':
        return b.views - a.views;
      case 'goal-low':
        return a.target - b.target;
      case 'goal-high':
        return b.target - a.target;
      case 'recent':
      default:
        // simple simulation: higher id numbers are more recent
        return b.id.localeCompare(a.id);
    }
  });

  // Find category name for dynamic title badge
  const activeCategoryObject = categories.find((c) => c.id === selectedCategory);

  return (
    <section id="all-collects-section" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-gray-100 pb-8">
          <div>
            <span className="text-xs font-mono text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md uppercase tracking-wider font-semibold">
              Ressources communautaires
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-950 tracking-tight mt-2">
              Toutes les collectes actives
            </h2>
            <p className="text-gray-500 mt-2 text-sm sm:text-base max-w-xl">
              Chaque cagnotte représente une histoire humaine authentique vérifiée par nos soins. Utilisez les filtres pour affiner votre recherche.
            </p>
          </div>

          {/* Filtering Tools container */}
          <div className="flex flex-wrap items-center gap-3 mt-6 md:mt-0">
            {/* Sort selector dropdown */}
            <div className="flex items-center space-x-2 bg-gray-50 hover:bg-gray-100 rounded-2xl px-4 py-2.5 border border-gray-100 transition-colors">
              <SlidersHorizontal className="w-4 h-4 text-gray-500" />
              <select
                id="sort-collects-dropdown"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs sm:text-sm text-gray-700 font-semibold focus:outline-none cursor-pointer"
              >
                <option value="recent">Plus récentes d'abord</option>
                <option value="urgent">Urgences & Priorités</option>
                <option value="views">Plus vues & Populaires</option>
                <option value="goal-low">Plus petits objectifs (€)</option>
                <option value="goal-high">Plus grands objectifs (€)</option>
              </select>
            </div>

            {/* Reset category trigger when selected */}
            {(selectedCategory || searchQuery) && (
              <button
                id="reset-filters-grid-btn"
                onClick={() => {
                  onSelectCategory(null);
                }}
                className="flex items-center space-x-1 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-xl text-xs font-semibold max-sm:w-full justify-center transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Réinitialiser</span>
              </button>
            )}
          </div>
        </div>

        {/* Selected parameters visual bar */}
        <div className="flex flex-wrap gap-2 mb-6 text-xs text-gray-500">
          <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full font-medium">
            {filteredCauses.length} {filteredCauses.length > 1 ? 'collectes trouvées' : 'collecte trouvée'}
          </span>
          {activeCategoryObject && (
            <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-semibold flex items-center space-x-1">
              <span>Catégorie : {activeCategoryObject.name}</span>
            </span>
          )}
          {searchQuery && (
            <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full font-semibold">
              Recherche : "{searchQuery}"
            </span>
          )}
        </div>

        {/* Primary Content Map Grid */}
        {filteredCauses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredCauses.map((cause) => {
                const pct = Math.min(100, Math.round((cause.collected / cause.target) * 100));
                return (
                  <motion.div
                    key={cause.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="group bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Top image card space */}
                    <div className="relative h-52 overflow-hidden">
                      <img
                        src={cause.imageUrl}
                        alt={cause.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      {cause.urgent && (
                        <div className="absolute top-3 right-3 bg-red-500 text-white font-extrabold text-[10px] px-2.5 py-1 rounded-full flex items-center space-x-1 shadow-md uppercase tracking-wider">
                          <Sparkles className="w-3 h-3 fill-current animate-pulse" />
                          <span>Urgence</span>
                        </div>
                      )}
                      
                      {/* Category Label Overlay */}
                      <span className="absolute bottom-3 left-3 bg-emerald-600/90 backdrop-blur-md text-white font-bold text-[10px] px-2.5 py-1 rounded-lg uppercase tracking-wider">
                        {categories.find((c) => c.id === cause.category)?.name || cause.category}
                      </span>
                    </div>

                    {/* Mid body detail */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-xs text-gray-400 font-medium block mb-1">
                          Publié le {cause.date}
                        </span>
                        <h3 className="font-serif text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-2">
                          <button
                            id={`details-title-action-${cause.id}`}
                            onClick={() => onSelectCause(cause.id)}
                            className="text-left cursor-pointer focus:outline-none"
                          >
                            {cause.title}
                          </button>
                        </h3>
                        <p className="text-gray-500 text-xs sm:text-sm mt-2 font-light line-clamp-2">
                          {cause.description}
                        </p>
                        
                        <div className="mt-4 flex items-center space-x-1.5">
                          <span className="text-xs font-semibold text-gray-700 bg-gray-50 px-2.5 py-1 rounded-lg">
                            Bénéficiaire : <span className="text-emerald-700">{cause.beneficiary}</span>
                          </span>
                        </div>
                      </div>

                      {/* Financial info blocks */}
                      <div className="mt-6 pt-5 border-t border-gray-100">
                        <div className="flex justify-between items-end mb-2">
                          <div className="flex flex-col">
                            <span className="text-xs text-gray-400">Montant collecté</span>
                            <span className="font-mono text-base font-extrabold text-gray-950">
                              {cause.collected.toLocaleString('fr-FR')} €
                            </span>
                          </div>
                          <div className="flex flex-col items-end">
                            <span className="text-xs text-gray-400">Objectif</span>
                            <span className="font-mono text-xs sm:text-sm text-gray-600 font-bold">
                              {cause.target.toLocaleString('fr-FR')} €
                            </span>
                          </div>
                        </div>

                        {/* Progress line */}
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>

                        <div className="flex items-center justify-between mt-2.5 text-[11px] font-semibold text-gray-400">
                          <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded font-mono">
                            {pct}% Financé
                          </span>
                          <span className="font-medium">
                            {cause.contributors} donateurs • {cause.views} vues
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Footer double actions */}
                    <div className="bg-gray-50/70 border-t border-gray-100 p-4 grid grid-cols-2 gap-3">
                      <button
                        id={`allgrid-discover-btn-${cause.id}`}
                        onClick={() => onSelectCause(cause.id)}
                        className="py-2.5 px-3 text-center text-xs font-bold text-gray-700 bg-white hover:bg-gray-100 rounded-xl border border-gray-200 transition-colors cursor-pointer"
                      >
                        Lire l'histoire
                      </button>
                      <button
                        id={`allgrid-participate-btn-${cause.id}`}
                        onClick={() => onOpenDonateModal({ id: cause.id, title: cause.title })}
                        className="py-2.5 px-3 text-center text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 hover:shadow shadow-emerald-600/10 rounded-xl transition-all cursor-pointer"
                      >
                        Participer
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          /* Empty Search results simulation container */
          <div className="text-center py-16 bg-gray-50 rounded-3xl border border-dashed border-gray-200 max-w-lg mx-auto">
            <Layers className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-800">Aucune collecte trouvée</h3>
            <p className="text-gray-500 text-sm mt-2 px-6">
              Nous n'avons pas trouvé de cagnottes correspondant à vos termes de recherche ou de catégorie ("{searchQuery || 'aucune thématique'}"). Essayez de réinitialiser vos critères.
            </p>
            <button
              id="reset-empty-filters-btn"
              onClick={() => {
                onSelectCategory(null);
              }}
              className="mt-6 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white shrink-0 text-xs font-bold rounded-xl shadow transition-all cursor-pointer"
            >
              Voir toutes les collectes
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
