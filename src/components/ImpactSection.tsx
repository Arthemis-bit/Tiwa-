/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Users, Coins, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
import { initialImpactStats } from '../data';

interface CountUpProps {
  endValue: number;
  durationMs?: number;
  suffix?: string;
}

function CountUp({ endValue, durationMs = 1500, suffix = '' }: CountUpProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / durationMs, 1);
      setCount(Math.floor(progress * endValue));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [endValue, durationMs]);

  return (
    <span className="font-mono text-3xl sm:text-5xl font-black text-gray-950 tracking-tight">
      {count.toLocaleString('fr-FR')}
      {suffix}
    </span>
  );
}

export default function ImpactSection() {
  return (
    <section id="impact-section" className="py-20 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Transparence & Traçabilité</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Votre générosité en action
          </h2>
          <p className="text-gray-500 mt-3 text-sm sm:text-base">
            Chaque euro investi sur notre plateforme est tracé méticuleusement et versé directement. Voici l'empreinte de notre solidarité partagée.
          </p>
        </div>

        {/* 4 Cards Grid of Counters */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Stat 1: Montant total */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gray-50 p-8 rounded-3xl border border-gray-100 text-center flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-bl-3xl" />
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Coins className="w-6 h-6" />
            </div>
            <div>
              <div className="block mb-2 text-gray-600 font-sans">
                <CountUp endValue={initialImpactStats.montantTotalDistribue} suffix=" €" />
              </div>
              <h3 className="text-sm font-bold text-gray-900">Montant total distribué</h3>
              <p className="text-xs text-gray-405 mt-2 font-light">
                Intégralement reversé aux projets après audit financier.
              </p>
            </div>
          </motion.div>

          {/* Stat 2: Personnes aidées */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-gray-50 p-8 rounded-3xl border border-gray-100 text-center flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-bl-3xl" />
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="block mb-2 text-gray-600 font-sans">
                <CountUp endValue={initialImpactStats.personnesAidees} suffix=" +" />
              </div>
              <h3 className="text-sm font-bold text-gray-900">Personnes aidées</h3>
              <p className="text-xs text-gray-450 mt-2 font-light">
                Enfants, familles, personnes âgées et étudiants sauvés du dénuement.
              </p>
            </div>
          </motion.div>

          {/* Stat 3: Collectes financées */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-gray-50 p-8 rounded-3xl border border-gray-100 text-center flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-bl-3xl" />
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="block mb-2 text-gray-600 font-sans">
                <CountUp endValue={initialImpactStats.collectesFinancees} />
              </div>
              <h3 className="text-sm font-bold text-gray-900">Collectes financées</h3>
              <p className="text-xs text-gray-450 mt-2 font-light">
                Campagnes d'urgence ayant d'ores et déjà atteint 100% de leur objectif.
              </p>
            </div>
          </motion.div>

          {/* Stat 4: Donateurs uniques */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-gray-50 p-8 rounded-3xl border border-gray-100 text-center flex flex-col justify-between hover:shadow-lg transition-shadow duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-bl-3xl" />
            <div className="w-12 h-12 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="block mb-2 text-gray-600 font-sans">
                <CountUp endValue={initialImpactStats.donateursUniques} suffix=" +" />
              </div>
              <h3 className="text-sm font-bold text-gray-900">Donateurs mensuels</h3>
              <p className="text-xs text-gray-450 mt-2 font-light">
                Contributeurs ayant offert un soutien ou partagé nos récits.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Dynamic Graphic Banner inside Impact Section */}
        <div className="mt-16 bg-emerald-600 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl shadow-emerald-600/10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.15)_0%,transparent_70%)]" />
          <div className="relative z-10 max-w-3xl">
            <h3 className="font-serif text-xl sm:text-3xl font-extrabold text-white">
              Prêt à impulser le changement ?
            </h3>
            <p className="text-emerald-100 mt-4 text-xs sm:text-base leading-relaxed font-light">
              Que ce soit par un don de 5€ ou par un simple partage sur vos réseaux sociaux, votre action débloque des situations cruciales. Rejoignez les forces de la solidarité.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#all-collects-section"
                className="px-6 py-3 bg-white hover:bg-gray-100 active:bg-gray-200 text-emerald-950 font-bold text-xs sm:text-sm rounded-2xl transition-all cursor-pointer shadow-md inline-block"
              >
                Parcourir les cagnottes actives
              </a>
              <span className="text-xs text-emerald-250 italic">
                🔒 audit de sécurité agrégé
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
