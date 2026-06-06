/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Heart, Users, Sparkles, ArrowDown } from 'lucide-react';

interface HeroProps {
  onOpenDonateModal: () => void;
  onDiscoverCauses: () => void;
}

export default function Hero({ onOpenDonateModal, onDiscoverCauses }: HeroProps) {
  return (
    <section
      id="hero-section-container"
      className="relative min-h-[95vh] flex items-center justify-center bg-gray-950 text-white overflow-hidden pt-16"
    >
      {/* Background Image with optimized zoom and darkening vignette */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=82&w=1920"
          alt="Bénéficiaires solidaires de la communauté"
          className="w-full h-full object-cover object-center opacity-45 scale-105 animate-[zoom_60s_infinite_alternate]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-transparent to-gray-950/20" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        
        {/* Urgent Alert Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-semibold mb-6 sm:mb-8"
        >
          <Sparkles className="w-4 h-4 animate-spin-slow text-yellow-300" />
          <span>Plateforme 100% vérifiée et solidaire</span>
        </motion.div>

        {/* Primary Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-tight"
        >
          Ensemble, changeons une vie <span className="text-emerald-400">aujourd'hui</span>
        </motion.h1>

        {/* Secondary Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg md:text-xl text-gray-300/95 max-w-2xl mx-auto leading-relaxed font-light"
        >
          Chaque contribution apporte une aide concrète à une personne en difficulté.
          Rejoignez des milliers de donateurs engagés à travers le monde.
        </motion.p>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
        >
          <button
            id="hero-cta-donate"
            onClick={onOpenDonateModal}
            className="w-full sm:w-auto px-8 py-4 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-gray-950 font-bold rounded-2xl shadow-xl shadow-emerald-500/25 transition-all text-base transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center space-x-2"
          >
            <Heart className="w-5 h-5 fill-current" />
            <span>Faire un don maintenant</span>
          </button>
          
          <button
            id="hero-cta-discover"
            onClick={onDiscoverCauses}
            className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 active:bg-white/30 text-white font-semibold rounded-2xl border border-white/20 hover:border-white/40 transition-all text-base backdrop-blur-md transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center space-x-2"
          >
            <span>Découvrir les causes</span>
          </button>
        </motion.div>

        {/* Extra Mini-Trust Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 sm:mt-24 grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto pt-8 border-t border-white/10 text-xs sm:text-sm text-gray-400"
        >
          <div className="flex flex-col items-center">
            <div className="flex items-center text-white font-bold text-lg sm:text-xl font-serif">
              <span className="text-emerald-400 mr-1.5">★</span>100%
            </div>
            <span className="mt-1">Paiement ultra-sécurisé</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center text-white font-bold text-lg sm:text-xl font-serif">
              <Users className="w-4 h-4 mr-1.5 text-emerald-400" /> +8,200
            </div>
            <span className="mt-1">Donateurs mensuels actifs</span>
          </div>
          <div className="hidden md:flex flex-col items-center">
            <div className="flex items-center text-white font-bold text-lg sm:text-xl font-serif">
              0€
            </div>
            <span className="mt-1">Frais de plateforme</span>
          </div>
        </motion.div>

        {/* Elegant down arrow floating */}
        <motion.button
          id="scroll-helper-floating"
          onClick={onDiscoverCauses}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-10 mx-auto w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 flex items-center justify-center text-gray-400 hover:text-white cursor-pointer transition-colors"
          aria-label="Faire défiler vers le bas"
        >
          <ArrowDown className="w-5 h-5" />
        </motion.button>
      </div>
    </section>
  );
}
