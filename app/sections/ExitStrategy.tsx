'use client';

import { motion } from 'framer-motion';
import { Award, Building2 } from 'lucide-react';
import { pitchDeckData } from '../lib/data';

export function ExitStrategy() {
  return (
    <section id="exit-strategy" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-6">
              <Award className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Exit Strategy
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              {pitchDeckData.exitStrategy.description}
            </p>
          </div>

          {/* Potential Acquirers Title */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Potential Acquirers:</h3>
          </div>

          {/* Acquirers Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {pitchDeckData.exitStrategy.potentialAcquirers.map((acquirer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-all hover:border-primary/30"
              >
                <div className="flex items-center justify-center gap-3">
                  <Building2 className="w-6 h-6 text-primary flex-shrink-0" />
                  <p className="text-gray-900 font-bold text-lg text-center">{acquirer}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-r from-primary/5 to-teal-50 rounded-2xl border border-primary/20 p-10 text-center"
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              {pitchDeckData.exitStrategy.value}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
