/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cause, Category } from '../types';
import { categories } from '../data';
import { Heart, Landmark, PlusCircle, ArrowLeft, Image, Sparkles, CheckCircle2 } from 'lucide-react';

interface CreateCampaignFormProps {
  onBack: () => void;
  onSubmit: (newCause: Cause) => void;
}

export default function CreateCampaignForm({ onBack, onSubmit }: CreateCampaignFormProps) {
  const [title, setTitle] = useState('');
  const [beneficiary, setBeneficiary] = useState('');
  const [category, setCategory] = useState('medical');
  const [target, setTarget] = useState<number>(5000);
  const [description, setDescription] = useState('');
  const [detailedDescription, setDetailedDescription] = useState('');
  
  // High-quality public preselected images that fit our categories
  const imageAssets = [
    { id: 'img-1', url: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=1200', label: 'Bénévolat / Solidarité' },
    { id: 'img-2', url: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=1200', label: 'Médical / Clinique' },
    { id: 'img-3', url: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1200', label: 'Éducation / Enfance' },
    { id: 'img-4', url: 'https://images.unsplash.com/photo-1541252260730-0412e8e2108e?auto=format&fit=crop&q=80&w=1200', label: 'Eau propre / Puits' },
  ];
  const [selectedImage, setSelectedImage] = useState(imageAssets[0].url);

  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !beneficiary.trim() || !description.trim() || !detailedDescription.trim() || target <= 0) {
      return;
    }

    const uniqueId = `cause-custom-${Date.now()}`;
    const newCause: Cause = {
      id: uniqueId,
      title,
      beneficiary,
      description,
      detailedDescription,
      imageUrl: selectedImage,
      collected: 0,
      target,
      contributors: 0,
      views: 12,
      shares: 0,
      category,
      date: 'Aujourd\'hui',
      urgent: false,
    };

    onSubmit(newCause);
    setIsSuccess(true);
  };

  return (
    <section id="create-campaign-view" className="py-24 bg-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back control */}
        <button
          id="back-btn-campaign-creator"
          type="button"
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-sm text-gray-500 hover:text-emerald-600 font-semibold mb-8 cursor-pointer focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retourner à l'accueil</span>
        </button>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="bg-gray-50 rounded-3xl border border-gray-150 p-6 sm:p-10 shadow-sm"
            >
              {/* Form Title */}
              <div className="text-center max-w-lg mx-auto mb-10">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <PlusCircle className="w-6 h-6" />
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-950">
                  Lancer votre cagnotte
                </h2>
                <p className="text-gray-500 mt-2 text-xs sm:text-sm">
                  Publiez une demande d'entraide pour vous-même, un proche en situation précaire, ou une cause d'utilité publique.
                </p>
              </div>

              {/* Form container */}
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* 1. Title */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
                    Titre évocateur de la cagnotte
                  </label>
                  <input
                    id="new-cause-title-input"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ex: Soutien urgent pour la reconstruction du hangar d'Albert"
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all"
                  />
                  <span className="text-[10px] text-gray-400 mt-1 block">
                    Soyez clair, précis et digne dans l'écriture de votre titre.
                  </span>
                </div>

                {/* Grid for Name & Target */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Beneficiary */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
                      Nom du bénéficiaire (Personne ou Orga)
                    </label>
                    <input
                      id="new-cause-beneficiary-input"
                      type="text"
                      required
                      value={beneficiary}
                      onChange={(e) => setBeneficiary(e.target.value)}
                      placeholder="Ex: Albert, 62 ans"
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all"
                    />
                  </div>

                  {/* Financial Goal */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
                      Objectif financier requis (€)
                    </label>
                    <input
                      id="new-cause-target-input"
                      type="number"
                      min="100"
                      required
                      value={target}
                      onChange={(e) => setTarget(parseInt(e.target.value) || 0)}
                      placeholder="Ex: 4500"
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm font-semibold font-mono transition-all"
                    />
                  </div>
                </div>

                {/* Grid for category */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
                    Catégorie principale de la collecte
                  </label>
                  <select
                    id="new-cause-category-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm font-semibold text-gray-700 transition-all cursor-pointer"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Short resume description */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
                    Bref résumé court (Affiché sur les cartes)
                  </label>
                  <textarea
                    id="new-cause-description-textarea"
                    rows={2}
                    required
                    maxLength={130}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Ex: Albert a perdu tout son hangar d'agriculture lors des dernières bourrasques. Nous voulons l'aider à repartir."
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all"
                  />
                  <span className="text-[10px] text-gray-400 mt-1 block border-t border-gray-100 pt-1 text-right">
                    {description.length} / 130 caractères maximum.
                  </span>
                </div>

                {/* Full detailed case description */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2">
                    Présentation détaillée du cas (Racontez l'histoire)
                  </label>
                  <textarea
                    id="new-cause-detailed-textarea"
                    rows={5}
                    required
                    value={detailedDescription}
                    onChange={(e) => setDetailedDescription(e.target.value)}
                    placeholder="Décrivez avec sincérité la situation, vos besoins, comment l'argent récolté sera alloué, de manière à susciter une empathie sincère..."
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all"
                  />
                </div>

                {/* Image selection presets */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase mb-2 flex items-center space-x-1">
                    <Image className="w-4 h-4 text-emerald-600" />
                    <span>Choisir une illustration illustrative</span>
                  </label>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-2">
                    {imageAssets.map((asset) => {
                      const isChosen = selectedImage === asset.url;
                      return (
                        <button
                          key={asset.id}
                          type="button"
                          id={`img-choice-${asset.id}`}
                          onClick={() => setSelectedImage(asset.url)}
                          className={`relative rounded-xl overflow-hidden aspect-video border-2 transition-all cursor-pointer ${
                            isChosen ? 'border-emerald-600 scale-102 ring-4 ring-emerald-500/15' : 'border-transparent opacity-75'
                          }`}
                        >
                          <img src={asset.url} alt={asset.label} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 flex items-end p-1.5 justify-center">
                            <span className="text-[9px] text-white font-bold tracking-tight text-center truncate w-full block">
                              {asset.label}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action button */}
                <div className="pt-4 border-t border-gray-100">
                  <button
                    id="submit-campaign-form-btn"
                    type="submit"
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-600/10 transition-all cursor-pointer text-sm"
                  >
                    Soumettre et mettre en ligne
                  </button>
                </div>

              </form>
            </motion.div>
          ) : (
            /* Submission success state */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gray-50 rounded-3xl border border-gray-150 p-8 sm:p-12 text-center space-y-6"
            >
              <div className="w-16 h-16 bg-emerald-150 text-emerald-700 rounded-full flex items-center justify-center mx-auto shadow-md">
                <CheckCircle2 className="w-10 h-10 font-black text-emerald-600" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-100/50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Projet publié avec succès
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-gray-950">
                  Votre cagnotte est désormais en ligne
                </h3>
                <p className="text-gray-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                  Notre équipe de contrôle a pré-approuvé informatiquement votre histoire. Elle apparaît immédiatement dans la grille globale <strong>"Toutes les collectes actives"</strong>. Vous pouvez y participer vous-même ou partager son lien.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-dashed border-gray-200 text-xs text-gray-450 italic max-w-sm mx-auto">
                Conseil : N'hésitez pas à transmettre la cagnotte à votre entourage pour récolter vos premiers soutiens décisifs !
              </div>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  id="success-back-to-home-btn"
                  onClick={onBack}
                  className="w-full sm:w-auto px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Découvrir les collectes actives
                </button>
                <button
                  type="button"
                  onClick={() => {
                    // reset creator form to allow creating another
                    setTitle('');
                    setBeneficiary('');
                    setTarget(5000);
                    setDescription('');
                    setDetailedDescription('');
                    setIsSuccess(false);
                  }}
                  className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 font-bold text-xs rounded-xl transition-all cursor-pointer"
                >
                  Lancer une autre cagnotte
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
