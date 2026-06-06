/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { faqItems } from '../data';

export default function FAQSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq-section" className="py-20 bg-white border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-6 h-6 text-emerald-600" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Des réponses à vos questions
          </h2>
          <p className="text-gray-500 mt-3 text-sm sm:text-base">
            Vous avez des questions sur la sécurité des transactions, les audits de cagnottes ou d'autres sujets ? Consultez nos réponses détaillées.
          </p>
        </div>

        {/* Dynamic Accordion list */}
        <div className="space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = activeIndex === index;
            return (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl border border-gray-100/90 overflow-hidden transition-all duration-300 hover:border-emerald-250"
              >
                {/* Accordion Trigger heading */}
                <button
                  type="button"
                  id={`faq-trigger-${index}`}
                  onClick={() => toggleAccordion(index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between cursor-pointer focus:outline-none"
                >
                  <span className="text-sm sm:text-base font-bold text-gray-900 pr-4 select-none">
                    {item.question}
                  </span>
                  <div className={`p-1 bg-white rounded-lg border border-gray-150 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 text-emerald-600 border-emerald-200' : 'text-gray-550'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Accordion Content Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-gray-550 leading-relaxed border-t border-gray-200/50 pt-4 font-light">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
