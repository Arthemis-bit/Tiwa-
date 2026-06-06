/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Quote, Heart } from 'lucide-react';
import { testimonials } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials-section" className="py-20 bg-gray-50/50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-emerald-700 bg-emerald-100/70 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider">
            Histoires vécues
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight mt-4">
            Ils témoignent de votre impact
          </h2>
          <p className="text-gray-500 mt-3 text-sm sm:text-base">
            Découvrez les récits authentiques de bénéficiaires et de donateurs de notre communauté solidaire.
          </p>
        </div>

        {/* Testimonials grid list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((test, index) => {
            const isBeneficiary = test.role === 'bénéficiaire';
            return (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-gray-100/80 shadow-sm hover:shadow-lg transition-shadow relative flex flex-col justify-between"
              >
                {/* Quote Indicator Icon badge overlay */}
                <div className="absolute top-6 right-6 text-gray-100">
                  <Quote className="w-10 h-10 fill-current opacity-30" />
                </div>

                <div className="space-y-6">
                  {/* Testimonial speech line */}
                  <p className="text-gray-600 italic text-sm sm:text-base leading-relaxed">
                    "{test.text}"
                  </p>

                  {/* Profile Section */}
                  <div className="flex items-center space-x-4 pt-4 border-t border-gray-100/80">
                    <div className="relative">
                      <img
                        src={test.imageUrl}
                        alt={test.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500/20"
                        referrerPolicy="no-referrer"
                      />
                      <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-white text-[9px] ${
                        isBeneficiary ? 'bg-emerald-600' : 'bg-indigo-600'
                      }`}>
                        <Heart className="w-2.5 h-2.5 fill-current" />
                      </div>
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-950 text-sm">
                        {test.name}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs">
                        <span className={`font-semibold uppercase tracking-wider text-[10px] ${
                          isBeneficiary ? 'text-emerald-700' : 'text-indigo-700'
                        }`}>
                          {test.role}
                        </span>
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-500 font-light">{test.location}</span>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
