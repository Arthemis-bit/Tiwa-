/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef } from 'react';
import { motion } from 'motion/react';
import { Cause } from '../types';
import { Users, Eye, Sparkles, ChevronLeft, ChevronRight, Heart } from 'lucide-react';

interface CausesSliderProps {
  causes: Cause[];
  onSelectCause: (causeId: string) => void;
  onOpenDonateModal: (causeGroup?: { id: string; title: string }) => void;
}

export default function CausesSlider({
  causes,
  onSelectCause,
  onOpenDonateModal,
}: CausesSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);

  // Scroll left or right by the width of one card
  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = 400; // rough width of a card + gap
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  // Filter down to the most active/popular ones or those flagged as urgent/high impact
  // e.g. sort by contributors desc or views desc
  const popularCauses = [...causes]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5); // top 5 most viewed

  return (
    <section id="popular-causes-slider" className="py-20 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title / Section Header with Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div>
            <div className="flex items-center space-x-2 text-emerald-600 font-semibold text-xs tracking-wider uppercase mb-2">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
              <span>Soutiens prioritaires</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
              Causes les plus soutenues
            </h2>
            <p className="text-gray-500 mt-2 text-sm sm:text-base max-w-xl">
              Ces cagnottes d'entraide génèrent une immense solidarité. Parcourez les histoires et agissez aujourd'hui.
            </p>
          </div>

          {/* Slider buttons */}
          <div className="flex items-center space-x-2 mt-4 sm:mt-0">
            <button
              id="slide-left-btn"
              onClick={() => scroll('left')}
              className="p-3 bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-600 rounded-xl transition-all border border-gray-100 shadow-sm cursor-pointer"
              aria-label="Faire défiler à gauche"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              id="slide-right-btn"
              onClick={() => scroll('right')}
              className="p-3 bg-gray-50 hover:bg-emerald-50 text-gray-700 hover:text-emerald-600 rounded-xl transition-all border border-gray-100 shadow-sm cursor-pointer"
              aria-label="Faire défiler à droite"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Container scrollable */}
        <div
          ref={sliderRef}
          className="flex overflow-x-auto gap-6 pb-6 no-scrollbar snap-x snap-mandatory scroll-smooth relative"
        >
          {popularCauses.map((cause) => {
            const pct = Math.min(100, Math.round((cause.collected / cause.target) * 100));
            return (
              <motion.div
                key={cause.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                whileHover={{ y: -8 }}
                className="w-[305px] sm:w-[380px] shrink-0 bg-gray-50 rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between snap-start"
              >
                {/* Cause Image */}
                <div className="relative h-48 sm:h-56 overflow-hidden group">
                  <img
                    src={cause.imageUrl}
                    alt={cause.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {cause.urgent && (
                    <div className="absolute top-3 right-3 bg-red-500 text-white font-bold text-[10px] sm:text-xs px-3 py-1 rounded-full flex items-center space-x-1 shadow-md uppercase tracking-wider animate-pulse">
                      <Sparkles className="w-3 h-3 fill-current" />
                      <span>Urgent</span>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 bg-black/55 backdrop-blur-md text-white font-medium text-xs px-2.5 py-1 rounded-lg">
                    {cause.date}
                  </div>
                </div>

                {/* Card Content body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-xs text-emerald-600 font-bold uppercase tracking-wide mb-1.5">
                      Bénéficiaire : {cause.beneficiary}
                    </div>
                    <button
                      id={`title-cause-pop-${cause.id}`}
                      onClick={() => onSelectCause(cause.id)}
                      className="block text-left text-base sm:text-lg font-serif font-bold text-gray-950 line-clamp-2 hover:text-emerald-600 transition-colors cursor-pointer"
                    >
                      {cause.title}
                    </button>
                    <p className="text-gray-500 text-xs sm:text-sm mt-2 line-clamp-2">
                      {cause.description}
                    </p>
                  </div>

                  {/* Pricing Progress block */}
                  <div className="mt-6">
                    {/* Progress details */}
                    <div className="flex items-center justify-between text-xs sm:text-sm font-semibold mb-2">
                      <span className="text-gray-900 font-mono">
                        {cause.collected.toLocaleString('fr-FR')} € <span className="font-sans text-gray-400 font-normal">récoltés</span>
                      </span>
                      <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md font-mono">
                        {pct}%
                      </span>
                    </div>

                    {/* Progress Bar background */}
                    <div className="w-full h-2.5 bg-gray-200/80 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full bg-emerald-500 rounded-full"
                      />
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-400 mt-2 font-mono">
                      <span>Objectif: {cause.target.toLocaleString('fr-FR')} €</span>
                    </div>
                  </div>
                </div>

                {/* Footer specs */}
                <div className="px-5 sm:px-6 py-4 bg-gray-100/50 border-t border-gray-100/80 flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-xs text-gray-500 font-mono">
                    <span className="flex items-center space-x-1">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span>{cause.contributors}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Eye className="w-4 h-4 text-gray-400" />
                      <span>{cause.views}</span>
                    </span>
                  </div>

                  {/* Mini CTAs */}
                  <div className="flex items-center space-x-1.5">
                    <button
                      id={`slider-participate-btn-${cause.id}`}
                      onClick={() => onOpenDonateModal({ id: cause.id, title: cause.title })}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg transition-all cursor-pointer shadow-sm shadow-emerald-600/10"
                    >
                      Soutenir
                    </button>
                    <button
                      id={`slider-more-btn-${cause.id}`}
                      onClick={() => onSelectCause(cause.id)}
                      className="p-1.5 bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs rounded-lg transition-colors cursor-pointer"
                      title="Voir le détail"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

        {/* Small Tip footer */}
        <div className="mt-4 text-center text-xs text-gray-400 italic">
          💡 Balayez l'écran vers la gauche ou la droite pour explorer l'ensemble des causes phares.
        </div>
      </div>
    </section>
  );
}
