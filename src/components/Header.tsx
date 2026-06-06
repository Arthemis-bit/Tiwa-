/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Menu, X, Heart, Sparkles, PlusCircle, HelpCircle, Users } from 'lucide-react';

interface HeaderProps {
  onNavigate: (view: 'home' | 'detail' | 'create-project', causeId?: string) => void;
  onSearchChange: (query: string) => void;
  searchQuery: string;
  onOpenDonateModal: () => void;
}

export default function Header({
  onNavigate,
  onSearchChange,
  searchQuery,
  onOpenDonateModal,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Monitor window scroll to add elegant active border/blur effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (view: 'home' | 'detail' | 'create-project') => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 py-3'
            : 'bg-white py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between relative">
            
            {/* Search Trigger (Left) */}
            <div className="flex items-center space-x-1">
              <button
                id="search-btn-trigger"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-gray-600 hover:text-emerald-600 hover:bg-gray-50 rounded-full transition-colors duration-200 cursor-pointer"
                aria-label="Rechercher une collecte"
              >
                {isSearchOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Search className="w-5 h-5" />
                )}
              </button>
              <span className="hidden md:inline text-xs text-gray-400 font-medium select-none">
                Rechercher
              </span>
            </div>

            {/* Logo (Centered) */}
            <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
              <button
                id="logo-btn-home"
                onClick={() => {
                  onNavigate('home');
                  onSearchChange('');
                  setIsSearchOpen(false);
                }}
                className="flex items-center space-x-2 group cursor-pointer focus:outline-none"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform duration-200">
                  <Heart className="w-5 h-5 fill-current" />
                </div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-gray-900 tracking-tight select-none">
                  Collecte<span className="text-emerald-600">Solidaire</span>
                </span>
              </button>
            </div>

            {/* Right Action buttons and Hamburger Menu */}
            <div className="flex items-center space-x-3">
              <button
                id="quick-direct-donate-btn"
                onClick={onOpenDonateModal}
                className="hidden sm:flex items-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-full transition-all duration-200 shadow-sm shadow-emerald-600/10 hover:shadow-md cursor-pointer"
              >
                Faire un don
              </button>

              <button
                id="hamburger-menu-btn"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-600 hover:text-emerald-600 hover:bg-gray-50 rounded-lg transition-colors duration-200 cursor-pointer"
                aria-label="Ouvrir le menu"
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>

          </div>
        </div>

        {/* Dynamic Slide-down Search Bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              id="search-slide-down-overlay"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden bg-white border-t border-gray-100"
            >
              <div className="max-w-3xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
                <div className="relative">
                  <input
                    id="search-input-field"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Saisissez un nom, un mot-clé ou une cause à soutenir..."
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 hover:bg-gray-100/70 focus:bg-white text-sm text-gray-900 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all duration-200"
                    autoFocus
                  />
                  <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-3.5" />
                  {searchQuery && (
                    <button
                      id="clear-search-btn"
                      onClick={() => onSearchChange('')}
                      className="absolute right-3 top-3 p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-200 cursor-pointer"
                    >
                      <X className="w-4.5 h-4.5" />
                    </button>
                  )}
                </div>
                {searchQuery && (
                  <div className="mt-2 text-xs text-gray-400 text-center">
                    Filtrage des cagnottes contenant : <span className="font-semibold text-emerald-600">"{searchQuery}"</span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Sliding Sidebar Hamburger Menu Context */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              id="sidebar-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />
            
            {/* Drawer */}
            <motion.div
              id="hamburger-drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-white shadow-xl z-50 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                      <Heart className="w-4.5 h-4.5 fill-current" />
                    </div>
                    <span className="font-serif text-lg font-bold text-gray-900">
                      Menu Solidaire
                    </span>
                  </div>
                  <button
                    id="close-hamburger-drawer-btn"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-8 space-y-4">
                  <button
                    id="link-home-nav"
                    onClick={() => handleLinkClick('home')}
                    className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-xl font-medium transition-all group cursor-pointer"
                  >
                    <Sparkles className="w-5 h-5 text-gray-400 group-hover:text-emerald-500" />
                    <span>Accueil & Les Causes</span>
                  </button>

                  <button
                    id="link-create-p-nav"
                    onClick={() => handleLinkClick('create-project')}
                    className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-xl font-medium transition-all group cursor-pointer"
                  >
                    <PlusCircle className="w-5 h-5 text-gray-400 group-hover:text-emerald-500" />
                    <span>Lancer une Cagnotte</span>
                  </button>

                  <a
                    href="#impact-section"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-xl font-medium transition-all group cursor-pointer"
                  >
                    <Users className="w-5 h-5 text-gray-400 group-hover:text-emerald-500" />
                    <span>L'Impact & Chiffres</span>
                  </a>

                  <a
                    href="#faq-section"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full flex items-center space-x-3 px-4 py-3 text-left text-gray-700 hover:text-emerald-600 hover:bg-emerald-50/50 rounded-xl font-medium transition-all group cursor-pointer"
                  >
                    <HelpCircle className="w-5 h-5 text-gray-400 group-hover:text-emerald-500" />
                    <span>Questions fréquentes (FAQ)</span>
                  </a>
                </nav>
              </div>

              {/* Bottom Drawer Actions */}
              <div className="pt-6 border-t border-gray-100">
                <p className="text-xs text-gray-400 text-center mb-4">
                  Chaque geste compte. Ensemble, changeons une vie.
                </p>
                <div className="grid grid-cols-1 gap-2">
                  <button
                    id="sidebar-cta-direct-donate"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      onOpenDonateModal();
                    }}
                    className="w-full py-3 text-center text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-md transition-all duration-200 cursor-pointer"
                  >
                    Faire un Don Direct
                  </button>
                  <button
                    id="sidebar-cta-discover-home"
                    onClick={() => handleLinkClick('home')}
                    className="w-full py-3 text-center text-sm font-semibold text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-xl transition-all cursor-pointer"
                  >
                    Voir les Projets
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
