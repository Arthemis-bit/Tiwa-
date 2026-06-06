/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cause } from './types';
import { initialCauses } from './data';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import CausesSlider from './components/CausesSlider';
import CategoriesList from './components/CategoriesList';
import AllCollectsGrid from './components/AllCollectsGrid';
import CollecteDetail from './components/CollecteDetail';
import CreateCampaignForm from './components/CreateCampaignForm';
import ImpactSection from './components/ImpactSection';
import Testimonials from './components/Testimonials';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import DonationFormModal from './components/DonationFormModal';

export default function App() {
  // Application Data States
  const [causes, setCauses] = useState<Cause[]>(initialCauses);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Routing View States
  const [currentView, setCurrentView] = useState<'home' | 'detail' | 'create-project'>('home');
  const [selectedCauseId, setSelectedCauseId] = useState<string | null>(null);

  // Donation Dialog States
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [donateTarget, setDonateTarget] = useState<{ id: string; title: string } | null>(null);

  // Custom visual feedback state
  const [activeToast, setActiveToast] = useState<string | null>(null);

  // View Detail page and increment view count for high fidelity
  const handleSelectCause = (causeId: string) => {
    setSelectedCauseId(causeId);
    setCurrentView('detail');
    
    // Increment view count
    setCauses((prevCauses) =>
      prevCauses.map((c) => (c.id === causeId ? { ...c, views: c.views + 1 } : c))
    );
    
    // Reset page scroll position smoothly
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Navigate between pages
  const handleNavigate = (view: 'home' | 'detail' | 'create-project', causeId?: string) => {
    setCurrentView(view);
    if (view === 'detail' && causeId) {
      setSelectedCauseId(causeId);
    } else if (view === 'home') {
      setSelectedCauseId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open general or direct campaign donation modal
  const handleOpenDonate = (causeGroup?: { id: string; title: string }) => {
    if (causeGroup) {
      setDonateTarget(causeGroup);
    } else {
      setDonateTarget(null);
    }
    setIsDonateOpen(true);
  };

  // Handle successful payments
  const handleDonationSuccess = (causeId: string | null, amount: number) => {
    if (causeId) {
      // Direct campaign contribution
      setCauses((prevCauses) =>
        prevCauses.map((c) =>
          c.id === causeId
            ? { ...c, collected: c.collected + amount, contributors: c.contributors + 1 }
            : c
        )
      );
      
      const targetCauseObj = causes.find((c) => c.id === causeId);
      triggerToast(`Félicitations ! Votre don de ${amount}€ pour "${targetCauseObj?.title.slice(0, 35)}..." a bien été enregistré !`);
    } else {
      // General solidarity contribution
      triggerToast(`Merci infiniment ! Votre don de ${amount}€ pour notre fonds solidaire global a bien été enregistré !`);
    }
  };

  // Increment campaign shares count
  const handleShareIncrement = (causeId: string) => {
    setCauses((prevCauses) =>
      prevCauses.map((c) => (c.id === causeId ? { ...c, shares: c.shares + 1 } : c))
    );
  };

  // Submit and append a newly made campaign
  const handleCreateCampaign = (newCause: Cause) => {
    setCauses((prevCauses) => [newCause, ...prevCauses]);
    triggerToast(`Génial ! Votre cagnotte "${newCause.title.slice(0, 30)}..." est désormais en ligne !`);
  };

  // Filter urgent category click handler from footer
  const handleFilterUrgent = () => {
    setSelectedCategory(null);
    setCurrentView('home');
    setSearchQuery('');
    setTimeout(() => {
      const element = document.getElementById('all-collects-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Trigger floating alert toast helper
  const triggerToast = (message: string) => {
    setActiveToast(message);
    setTimeout(() => {
      setActiveToast(null);
    }, 6000);
  };

  // Smooth scroll to catalog
  const scrolltoCatalog = () => {
    setCurrentView('home');
    setTimeout(() => {
      const targetSection = document.getElementById('categories-section');
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  // Grab active cause detail item
  const activeCause = causes.find((c) => c.id === selectedCauseId);

  return (
    <div className="solidarite-progressive-bg min-h-screen text-gray-900 selection:bg-emerald-200">
      
      {/* 1. Universal Layout Header */}
      <Header
        onNavigate={handleNavigate}
        onSearchChange={setSearchQuery}
        searchQuery={searchQuery}
        onOpenDonateModal={() => handleOpenDonate()}
      />

      {/* 2. Floating Toast alerts */}
      <AnimatePresence>
        {activeToast && (
          <motion.div
            id="app-feedback-toast"
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            className="fixed top-24 left-4 right-4 md:left-1/2 md:right-auto md:-translate-x-1/2 z-50 bg-gray-900 border border-gray-800 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center space-x-3.5 max-w-md w-auto"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-gray-900 flex items-center justify-center font-bold font-mono">
              ★
            </div>
            <p className="text-xs sm:text-sm font-medium leading-normal flex-1">
              {activeToast}
            </p>
            <button
              onClick={() => setActiveToast(null)}
              className="text-gray-400 hover:text-white font-bold px-1.5 py-0.5 text-xs rounded hover:bg-white/10"
            >
              Fermer
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Primary Workspace rendering based on Routing */}
      <main className="pt-[72px]">
        <AnimatePresence mode="wait">
          {currentView === 'home' && (
            <motion.div
              key="view-home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero showcase */}
              <Hero
                onOpenDonateModal={() => handleOpenDonate()}
                onDiscoverCauses={scrolltoCatalog}
              />

              {/* Popular slide showcase */}
              <CausesSlider
                causes={causes}
                onSelectCause={handleSelectCause}
                onOpenDonateModal={handleOpenDonate}
              />

              {/* Categories segment list */}
              <CategoriesList
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />

              {/* Core interactive grid */}
              <AllCollectsGrid
                causes={causes}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                searchQuery={searchQuery}
                onSelectCause={handleSelectCause}
                onOpenDonateModal={handleOpenDonate}
              />

              {/* Real-time telemetry impact */}
              <ImpactSection />

              {/* Testimonials block */}
              <Testimonials />

              {/* Accordion FAQ block */}
              <FAQSection />
            </motion.div>
          )}

          {currentView === 'detail' && activeCause && (
            <motion.div
              key="view-detail"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CollecteDetail
                cause={activeCause}
                onBack={() => handleNavigate('home')}
                onOpenDonateModal={handleOpenDonate}
                onShareIncrement={handleShareIncrement}
              />
            </motion.div>
          )}

          {currentView === 'create-project' && (
            <motion.div
              key="view-create-cagnotte"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <CreateCampaignForm
                onBack={() => handleNavigate('home')}
                onSubmit={handleCreateCampaign}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* 4. Universal Interactive Footer */}
      <Footer
        onNavigateHome={() => handleNavigate('home')}
        onFilterUrgent={handleFilterUrgent}
        onOpenDonateModal={() => handleOpenDonate()}
      />

      {/* 5. Central 5-Step Donation overlay modal */}
      <DonationFormModal
        isOpen={isDonateOpen}
        onClose={() => setIsDonateOpen(false)}
        targetCause={donateTarget}
        onDonationSuccess={handleDonationSuccess}
      />

    </div>
  );
}
