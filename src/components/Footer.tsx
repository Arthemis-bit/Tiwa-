/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Heart, Globe, Twitter, Instagram, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigateHome: () => void;
  onFilterUrgent: () => void;
  onOpenDonateModal: () => void;
}

export default function Footer({
  onNavigateHome,
  onFilterUrgent,
  onOpenDonateModal,
}: FooterProps) {
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer-component" className="bg-gray-950 text-white pt-16 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Columns Grid block */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          
          {/* Logo brand and presentation */}
          <div className="space-y-4">
            <button
              id="footer-logo-btn"
              onClick={onNavigateHome}
              className="flex items-center space-x-2 text-white font-serif text-lg font-bold hover:opacity-90 focus:outline-none cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <Heart className="w-4.5 h-4.5 fill-current" />
              </div>
              <span>Collecte Solidaire</span>
            </button>
            <p className="text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
              Une plateforme moderne de financement éthique et transparent dédiée à soutenir les personnes en difficulté, financer des opérations cardiaques ou rétablir l'accès à l'eau courante.
            </p>
            <p className="text-xs text-emerald-400/80 font-semibold font-mono">
              ★ Certifié 100% solidaire sans aucun intermédiaire fiscal.
            </p>
          </div>

          {/* À Propos block */}
          <div>
            <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-4">
              À propos
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400 font-light">
              <li>
                <button
                  id="footer-about"
                  onClick={onNavigateHome}
                  className="hover:text-emerald-300 transition-colors cursor-pointer block"
                >
                  Qui sommes-nous ?
                </button>
              </li>
              <li>
                <button
                  id="footer-mission"
                  onClick={onNavigateHome}
                  className="hover:text-emerald-300 transition-colors cursor-pointer block"
                >
                  Notre mission
                </button>
              </li>
              <li>
                <span className="text-gray-600 line-through">Recrutement solidaire</span>
              </li>
              <li>
                <span className="text-gray-600 line-through">Charte éthique</span>
              </li>
            </ul>
          </div>

          {/* Découvrir block */}
          <div>
            <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-4">
              Découvrir
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400 font-light">
              <li>
                <button
                  id="footer-popular"
                  onClick={onNavigateHome}
                  className="hover:text-emerald-300 transition-colors cursor-pointer block"
                >
                  Causes populaires
                </button>
              </li>
              <li>
                <button
                  id="footer-urgent-filter"
                  onClick={onFilterUrgent}
                  className="hover:text-emerald-300 font-semibold text-rose-350 transition-colors cursor-pointer block"
                >
                  Urgences absolues
                </button>
              </li>
              <li>
                <button
                  id="footer-donate-pool"
                  onClick={onOpenDonateModal}
                  className="hover:text-emerald-300 transition-colors cursor-pointer block"
                >
                  Faire un don direct
                </button>
              </li>
            </ul>
          </div>

          {/* Réseaux Sociaux and Floating scrolltop */}
          <div>
            <h3 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider mb-4">
              Réseaux sociaux
            </h3>
            
            {/* Social Icons group */}
            <div className="flex items-center space-x-3 mb-6">
              <a
                href="#main-footer-component"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-emerald-600 hover:text-white flex items-center justify-center text-gray-400 transition-colors"
                title="Facebook"
              >
                <Globe className="w-4.5 h-4.5" />
              </a>
              <a
                href="#main-footer-component"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-emerald-600 hover:text-white flex items-center justify-center text-gray-400 transition-colors"
                title="Twitter X"
              >
                <Twitter className="w-4.5 h-4.5" />
              </a>
              <a
                href="#main-footer-component"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-emerald-600 hover:text-white flex items-center justify-center text-gray-400 transition-colors"
                title="Instagram"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
            </div>

            {/* Back to top button */}
            <button
              id="footer-scroll-top-btn"
              onClick={scrollToTop}
              className="flex items-center space-x-2 text-xs bg-white/5 hover:bg-white/15 px-4 py-2 border border-white/10 rounded-xl text-gray-300 hover:text-white cursor-pointer transition-all active:scale-95"
            >
              <ArrowUp className="w-4 h-4" />
              <span>Scroll to Top</span>
            </button>
          </div>

        </div>

        {/* Lower credit block */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400">
          <p>© 2026 Collecte Solidaire. Tous droits réservés.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0 opacity-70">
            <span>Mentions légales</span>
            <span>•</span>
            <span>Sécurité & RGPD</span>
            <span>•</span>
            <span>Données privées</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
