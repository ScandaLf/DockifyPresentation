'use client';

import { motion } from 'framer-motion';
import { Sparkles, Check } from 'lucide-react';
import { pitchDeckData } from '../lib/data';

export function Solution() {
  return (
    <section id="solution" className="py-24 bg-gradient-to-br from-primary-50 via-teal-50 to-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-6">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Solution
            </h2>
            <p className="text-2xl font-semibold text-gray-900 mb-4">
              {pitchDeckData.solution.title}
            </p>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              {pitchDeckData.solution.description}
            </p>
          </div>

          {/* Key Benefits Title */}
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-gray-900">Key Benefits:</h3>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pitchDeckData.solution.benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl border border-primary/20 p-8 hover:shadow-xl transition-all hover:border-primary/50 hover:scale-105"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary rounded-xl flex items-center justify-center mt-1">
                    <Check className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
