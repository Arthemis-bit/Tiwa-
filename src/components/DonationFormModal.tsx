/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, X, Check, ArrowRight, ArrowLeft, CreditCard, Wallet, Landmark, Award } from 'lucide-react';

interface DonationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetCause: { id: string; title: string } | null;
  onDonationSuccess: (causeId: string | null, amount: number) => void;
}

export default function DonationFormModal({
  isOpen,
  onClose,
  targetCause,
  onDonationSuccess,
}: DonationFormModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [amount, setAmount] = useState<number>(30); // default preset
  const [customAmountText, setCustomAmountText] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'skill' | 'wise' | 'card' | 'transfer'>('card');

  // Navigation handlers
  const handleNextStep = () => {
    if (step === 1) {
      if (!firstName.trim() || !lastName.trim()) return;
    }
    if (step === 2) {
      const donationAmount = customAmountText ? parseFloat(customAmountText) : amount;
      if (!donationAmount || donationAmount <= 0) return;
    }
    setStep((prev) => (prev + 1) as any);
  };

  const handlePrevStep = () => {
    setStep((prev) => (prev - 1) as any);
  };

  const handleSubmitDonation = () => {
    const finalAmount = customAmountText ? parseFloat(customAmountText) : amount;
    // callback to update local state in App.tsx
    onDonationSuccess(targetCause ? targetCause.id : null, finalAmount);
    setStep(5); // Go to confirmation
  };

  const handleResetAndClose = () => {
    // Reset wizard
    setStep(1);
    setFirstName('');
    setLastName('');
    setAmount(30);
    setCustomAmountText('');
    setPaymentMethod('card');
    onClose();
  };

  const actualAmount = customAmountText ? parseFloat(customAmountText) || 0 : amount;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Modal Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          onClick={handleResetAndClose}
          className="fixed inset-0 bg-black"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-gray-100 z-10 flex flex-col justify-between"
        >
          {/* Top Wizard Line indicator */}
          <div className="w-full h-1.5 bg-gray-100 flex">
            {[1, 2, 3, 4, 5].map((s) => (
              <div
                key={s}
                className={`flex-1 transition-all duration-300 ${
                  step >= s ? 'bg-emerald-600' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>

          {/* Modal Header */}
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div>
              <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block">
                Étape {step} sur 5
              </span>
              <h3 className="font-serif text-lg font-bold text-gray-900">
                {targetCause
                  ? `Soutenir "${targetCause.title}"`
                  : 'Faire un don de solidarité générale'}
              </h3>
            </div>
            {step < 5 && (
              <button
                id="close-donate-modal-btn"
                onClick={handleResetAndClose}
                className="p-1.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Main content body containing steps */}
          <div className="p-6 flex-1 min-h-[300px]">
            {/* STEP 1: Nom / Prénom */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center max-w-sm mx-auto mb-4">
                  <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Heart className="w-6 h-6 fill-current text-emerald-500" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">Qui êtes-vous ?</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Ces informations nous permettent de lister les contributeurs et de vous transmettre un reçu de générosité.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-2">
                      Prénom
                    </label>
                    <input
                      id="don-prenom-field"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Ex: Jean"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 uppercase mb-2">
                      Nom de famille
                    </label>
                    <input
                      id="don-nom-field"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Ex: Dupont"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 text-sm transition-all"
                      required
                    />
                  </div>
                </div>

                {(!firstName.trim() || !lastName.trim()) && (
                  <p className="text-xs text-amber-600 font-medium text-center">
                    ⚠️ Saisissez votre nom et prénom pour continuer
                  </p>
                )}
              </motion.div>
            )}

            {/* STEP 2: Montant */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center max-w-sm mx-auto">
                  <h4 className="font-bold text-gray-900 text-sm">Montant de votre contribution</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Choisissez l'un de nos montants préconfigurés ou saisissez le montant de votre choix.
                  </p>
                </div>

                {/* Preset Chips */}
                <div className="grid grid-cols-4 gap-3">
                  {[10, 30, 50, 150].map((preset) => {
                    const isSelected = amount === preset && !customAmountText;
                    return (
                      <button
                        key={preset}
                        type="button"
                        id={`btn-preset-${preset}`}
                        onClick={() => {
                          setAmount(preset);
                          setCustomAmountText('');
                        }}
                        className={`py-3 rounded-2xl font-mono text-sm font-bold text-center border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-650 border-emerald-600 text-emerald-600 bg-emerald-55 font-extrabold shadow-sm'
                            : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        {preset} €
                      </button>
                    );
                  })}
                </div>

                {/* Custom input */}
                <div>
                  <label className="block text-xs font-bold text-gray-600 uppercase mb-2">
                    Ou saisir un montant libre (€)
                  </label>
                  <div className="relative">
                    <input
                      id="don-montant-libre-field"
                      type="number"
                      min="1"
                      placeholder="Autre montant libre (Ex: 75)"
                      value={customAmountText}
                      onChange={(e) => {
                        setCustomAmountText(e.target.value);
                      }}
                      className="w-full pl-4 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 font-semibold font-mono text-sm transition-all"
                    />
                    <span className="absolute right-4 top-3.5 text-gray-400 text-sm font-bold">
                      €
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-100/50 flex items-start space-x-3">
                  <span className="text-emerald-700 font-extrabold text-sm">ℹ</span>
                  <p className="text-xs text-emerald-800 leading-normal">
                    <strong>Pourquoi 30€ ?</strong> En moyenne, un don de 30€ permet de financer une journée entière de colis alimentaires pour une famille ou d'acheter une boîte de soins antibiotiques.
                  </p>
                </div>

                {actualAmount <= 0 && (
                  <p className="text-xs text-red-500 text-center font-medium">
                    ⚠️ Saisissez un montant valide supérieur à 0 €
                  </p>
                )}
              </motion.div>
            )}

            {/* STEP 3: Payment channel */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-4"
              >
                <div className="text-center max-w-sm mx-auto mb-2">
                  <h4 className="font-bold text-gray-900 text-sm">Moyen de paiement</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Sélectionnez votre canal pour transférer vos fonds de manière sécurisée de bout en bout.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {/* Skill Payment (-skill option) */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('skill')}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                      paymentMethod === 'skill'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold'
                        : 'border-gray-200 hover:border-emerald-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                        <Wallet className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs sm:text-sm font-semibold text-gray-950 block">
                          Skill Pay (Mobile instantané)
                        </span>
                        <span className="text-[10.5px] text-gray-400 block font-normal">
                          Validation sécurisée via votre numéro mobile
                        </span>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      paymentMethod === 'skill' ? 'bg-emerald-600 border-emerald-600' : 'border-gray-300'
                    }`}>
                      {paymentMethod === 'skill' && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                  </button>

                  {/* Wise Payment (-wise option) */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('wise')}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                      paymentMethod === 'wise'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold'
                        : 'border-gray-200 hover:border-emerald-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-10 h-10 rounded-xl bg-cyan-100 flex items-center justify-center text-cyan-600">
                        <Wallet className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs sm:text-sm font-semibold text-gray-950 block">
                          Wise (Virement international)
                        </span>
                        <span className="text-[10.5px] text-gray-400 block font-normal">
                          Zéro frais interbancaire outre-mer
                        </span>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      paymentMethod === 'wise' ? 'bg-emerald-600 border-emerald-600' : 'border-gray-300'
                    }`}>
                      {paymentMethod === 'wise' && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                  </button>

                  {/* CB */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold'
                        : 'border-gray-200 hover:border-emerald-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                        <CreditCard className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs sm:text-sm font-semibold text-gray-950 block">
                          Carte bancaire (Visa, MasterCard)
                        </span>
                        <span className="text-[10.5px] text-gray-400 block font-normal">
                          Process cryptographique Stripe 3D Secure
                        </span>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      paymentMethod === 'card' ? 'bg-emerald-600 border-emerald-600' : 'border-gray-300'
                    }`}>
                      {paymentMethod === 'card' && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                  </button>

                  {/* Wire transfer */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('transfer')}
                    className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between cursor-pointer ${
                      paymentMethod === 'transfer'
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold'
                        : 'border-gray-200 hover:border-emerald-200'
                    }`}
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                        <Landmark className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xs sm:text-sm font-semibold text-gray-950 block">
                          Virement bancaire (IBAN)
                        </span>
                        <span className="text-[10.5px] text-gray-400 block font-normal">
                          Idéal pour les montants importants
                        </span>
                      </div>
                    </div>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      paymentMethod === 'transfer' ? 'bg-emerald-600 border-emerald-600' : 'border-gray-300'
                    }`}>
                      {paymentMethod === 'transfer' && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                    </div>
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Resume */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="text-center max-w-sm mx-auto">
                  <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto mb-2">
                    <Award className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-gray-900 text-sm">Résumé de votre don</h4>
                  <p className="text-xs text-gray-400 mt-1">
                    Vérifiez les détails récapitulatifs ci-dessous avant de procéder au virement solidaire.
                  </p>
                </div>

                {/* Table details */}
                <div className="bg-gray-50 rounded-2xl border border-gray-100 p-5 space-y-3.5 font-mono text-xs text-gray-600">
                  <div className="flex justify-between border-b border-gray-200/60 pb-2.5">
                    <span className="font-sans text-gray-400 font-medium">Donateur :</span>
                    <span className="font-bold text-gray-900">{firstName} {lastName}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200/60 pb-2.5">
                    <span className="font-sans text-gray-400 font-medium">Cause ciblée :</span>
                    <span className="font-bold text-gray-900 text-right font-serif truncate max-w-[200px]" title={targetCause ? targetCause.title : 'Solidarité Générale'}>
                      {targetCause ? targetCause.title : 'Soutien Solidaire Général'}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200/60 pb-2.5">
                    <span className="font-sans text-gray-400 font-medium">Moyen de paiement :</span>
                    <span className="font-bold text-emerald-700 capitalize">
                      {paymentMethod === 'skill' && 'Skill Pay'}
                      {paymentMethod === 'wise' && 'Wise'}
                      {paymentMethod === 'card' && 'Carte bancaire'}
                      {paymentMethod === 'transfer' && 'Virement (IBAN)'}
                    </span>
                  </div>
                  <div className="flex justify-between pt-1.5 items-baseline">
                    <span className="font-sans text-gray-950 font-bold text-sm">Montant Total :</span>
                    <span className="font-mono text-xl font-black text-emerald-600 block">
                      {actualAmount.toLocaleString('fr-FR')} €
                    </span>
                  </div>
                </div>

                <div className="text-[11px] text-gray-400 text-center italic">
                  En cliquant sur "Confirmer", vous engagez les fonds au profit de cette noble cause et acceptez l'intégralité de nos chartes éthiques de l'économie sociale et solidaire.
                </div>
              </motion.div>
            )}

            {/* STEP 5: Confirmation */}
            {step === 5 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center space-y-6 py-4 relative"
              >
                {/* Simulated Hearts flying float animation block */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none select-none flex items-center justify-center">
                  <span className="text-xl text-emerald-500 animate-[bounce_1.5s_infinite] inline-block mx-4">♥</span>
                  <span className="text-2xl text-red-400 animate-[bounce_1.8s_infinite] inline-block mx-2">♥</span>
                  <span className="text-xl text-emerald-400 animate-[bounce_2s_infinite] inline-block mx-5">♥</span>
                </div>

                <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/15 border border-emerald-100">
                  <Check className="w-10 h-10 font-black text-emerald-600" />
                </div>

                <div className="space-y-2">
                  <h4 className="font-serif text-2xl font-bold text-gray-950">
                    Merci du fond du cœur !
                  </h4>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-sm mx-auto leading-relaxed">
                    Votre incroyable don de <strong className="text-emerald-700 font-mono">{actualAmount} €</strong> a bien été reçu et comptabilisé sous la référence unique <strong>#CS-{Math.floor(Math.random() * 90000) + 10000}</strong>.
                  </p>
                </div>

                <div className="bg-emerald-50 rounded-2xl border border-emerald-100/60 p-4 max-w-xs mx-auto text-xs text-rose-950 leading-relaxed font-light">
                  "Chaque pierre écarte la misère du chemin. Votre soutien direct apporte à <strong className="font-semibold text-emerald-700">{targetCause ? targetCause.title.slice(0, 30) + '...' : 'notre communauté'}</strong> un espoir immense de vaincre l'adversité."
                </div>

                <button
                  id="final-confirm-close-btn"
                  onClick={handleResetAndClose}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition-all inline-block cursor-pointer"
                >
                  Fermer cet écran
                </button>
              </motion.div>
            )}
          </div>

          {/* Modal Footer (Controls steps) */}
          {step < 5 && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
              {/* Back controls */}
              {step > 1 ? (
                <button
                  id="wizard-prev-btn"
                  onClick={handlePrevStep}
                  className="px-4 py-2 text-xs font-bold text-gray-600 hover:text-gray-900 bg-white border border-gray-200 rounded-xl transition-all flex items-center space-x-1 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Précédent</span>
                </button>
              ) : (
                <div /> // dummy
              )}

              {/* Next/Submit controls */}
              {step < 4 ? (
                <button
                  id="wizard-next-btn"
                  onClick={handleNextStep}
                  disabled={
                    (step === 1 && (!firstName.trim() || !lastName.trim())) ||
                    (step === 2 && actualAmount <= 0)
                  }
                  className={`px-5 py-2.5 text-xs font-bold text-white rounded-xl transition-all flex items-center space-x-1 cursor-pointer ${
                    ((step === 1 && (!firstName.trim() || !lastName.trim())) ||
                    (step === 2 && actualAmount <= 0))
                      ? 'bg-gray-300 cursor-not-allowed opacity-50'
                      : 'bg-emerald-600 hover:bg-emerald-700 shadow-sm shadow-emerald-600/10'
                  }`}
                >
                  <span>Continuer</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                /* Étape 4 triggers Submit */
                <button
                  id="wizard-submit-btn"
                  onClick={handleSubmitDonation}
                  className="px-6 py-3 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-xl shadow-md transition-all flex items-center space-x-2 cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-current text-white/90" />
                  <span>Confirmer le don</span>
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
