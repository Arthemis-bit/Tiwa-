/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cause } from '../types';
import { Heart, ArrowLeft, Share2, Users, Eye, Sparkles, Check, Bookmark, Calendar } from 'lucide-react';

interface CollecteDetailProps {
  cause: Cause;
  onBack: () => void;
  onOpenDonateModal: (causeGroup?: { id: string; title: string }) => void;
  onShareIncrement: (causeId: string) => void;
}

export default function CollecteDetail({
  cause,
  onBack,
  onOpenDonateModal,
  onShareIncrement,
}: CollecteDetailProps) {
  const [copied, setCopied] = useState(false);

  // Compute stats
  const pct = Math.min(100, Math.round((cause.collected / cause.target) * 100));

  const handleShareClick = () => {
    onShareIncrement(cause.id);
    
    // Copy a simulated sharing link to user clipboard as a high-fidelity detail
    const shareUrl = `${window.location.origin}/collectes/${cause.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }).catch(() => {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    });
  };

  return (
    <article id="collecte-details-view" className="py-24 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link Row */}
        <button
          id="back-to-home-link"
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-sm text-gray-500 hover:text-emerald-600 transition-colors cursor-pointer group mb-8 focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span className="font-semibold">Retourner à l'accueil</span>
        </button>

        {/* Large Main Photo */}
        <div className="relative rounded-3xl overflow-hidden aspect-[16/9] w-full bg-gray-100 shadow-md border border-gray-100/70 mb-10">
          <img
            src={cause.imageUrl}
            alt={cause.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          {cause.urgent && (
            <div className="absolute top-5 right-5 bg-red-500 text-white font-extrabold text-[11px] sm:text-xs px-4 py-1.5 rounded-full flex items-center space-x-1.5 shadow-md uppercase tracking-wider animate-bounce">
              <Sparkles className="w-3.5 h-3.5 fill-current" />
              <span>Priorité médicale</span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 sm:p-8 flex flex-col justify-end">
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-emerald-400 bg-emerald-900/40 backdrop-blur-md px-3 py-1 rounded-lg w-max mb-3 border border-emerald-500/20">
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              <span>Publié le : {cause.date}</span>
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl font-extrabold text-white text-shadow-md leading-tight max-w-4xl">
              {cause.title}
            </h1>
          </div>
        </div>

        {/* Primary Row grid info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Main Story (Left, col-span-2) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Beneficiary Badge and Description block */}
            <div className="border-b border-gray-100 pb-6">
              <div className="inline-flex items-center space-x-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-full font-bold mb-4">
                <Bookmark className="w-3.5 h-3.5 text-emerald-600 fill-current" />
                <span>Bénéficiaire certifié : {cause.beneficiary}</span>
              </div>
              
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-gray-900 mb-4">
                Description du cas
              </h2>
              <div className="text-gray-600 space-y-4 text-base sm:text-lg leading-relaxed font-light">
                {/* Break paragraphs dynamically by newlines to render beautifully */}
                {cause.detailedDescription.split('\n').map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>

            {/* Platform commitment message */}
            <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100 flex items-start space-x-4">
              <div className="w-10 h-10 shrink-0 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center font-bold">
                ✓
              </div>
              <div>
                <h4 className="font-bold text-gray-950 text-sm">Engagement de transparence</h4>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Les fonds versés sur Collecte Solidaire font l'objet d'un transfert sécurisé géré par notre charte éthique. Tous les justificatifs de frais de {cause.beneficiary} ont été intégralement audités et approuvés.
                </p>
              </div>
            </div>

          </div>

          {/* Sidebar Donation Box (Right) */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-gray-50 border border-gray-100 rounded-3xl p-6 sm:p-8 shadow-sm">
              <h3 className="text-lg font-serif font-bold text-gray-900 mb-6 flex items-center space-x-1.5">
                <Heart className="w-5 h-5 text-emerald-600 fill-current" />
                <span>Soutenir ce projet</span>
              </h3>

              {/* Progress and indicators */}
              <div className="space-y-4">
                
                {/* Numeric values */}
                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-400 font-medium">Déjà récolté</span>
                    <span className="font-mono text-2xl font-extrabold text-emerald-600">
                      {cause.collected.toLocaleString('fr-FR')} €
                    </span>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-xs text-gray-400 font-medium">Objectif</span>
                    <span className="font-mono text-base font-bold text-gray-900">
                      {cause.target.toLocaleString('fr-FR')} €
                    </span>
                  </div>
                </div>

                {/* Progress bar line */}
                <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-emerald-500 rounded-full"
                  />
                </div>

                {/* Progress metadata list */}
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-b border-gray-100/90 py-4 text-xs font-mono text-gray-500">
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-gray-400" />
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900">{cause.contributors}</span>
                      <span>Donateurs</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Eye className="w-4 h-4 text-gray-400" />
                    <div className="flex flex-col">
                      <span className="font-bold text-gray-900">{cause.views}</span>
                      <span>Vues</span>
                    </div>
                  </div>
                </div>

                {/* Shares count statistics */}
                <div className="flex items-center justify-between text-xs text-gray-400 font-mono py-1">
                  <span>Partages : {cause.shares} fois</span>
                  <span className="text-emerald-600 font-extrabold">{pct}% Atteins</span>
                </div>

                {/* CTAs */}
                <div className="space-y-2.5 pt-4">
                  <button
                    id="cause-participate-direct-btn"
                    onClick={() => onOpenDonateModal({ id: cause.id, title: cause.title })}
                    className="w-full py-4 text-center text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-2xl shadow-lg shadow-emerald-600/10 hover:shadow-xl transition-all cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <Heart className="w-4.5 h-4.5 fill-current" />
                    <span>Participer</span>
                  </button>

                  <button
                    id="cause-share-link-btn"
                    onClick={handleShareClick}
                    className="w-full py-3.5 text-center text-sm font-semibold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 active:bg-gray-100 rounded-2xl transition-colors cursor-pointer flex items-center justify-center space-x-2"
                  >
                    <Share2 className="w-4.5 h-4.5 text-gray-500" />
                    <span>Partager</span>
                  </button>

                  <AnimatePresence>
                    {copied && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-2xl text-xs font-semibold text-center mt-2"
                      >
                        <div className="flex items-center justify-center space-x-1.5">
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>Lien copié dans votre presse-papier !</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </article>
  );
}
