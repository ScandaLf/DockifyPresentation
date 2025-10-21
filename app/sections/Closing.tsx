'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { pitchDeckData } from '../lib/data';

export function Closing() {
  return (
    <section id="closing" className="py-32 bg-gradient-to-br from-primary via-teal-600 to-teal-700 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          {/* Icon and Title */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl mb-8">
              <Sparkles className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {pitchDeckData.closingStatement.title}
            </h2>
          </motion.div>

          {/* Statements */}
          <div className="space-y-10 mb-16">
            {pitchDeckData.closingStatement.statements.map((statement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="text-center"
              >
                <p className="text-xl md:text-2xl text-white/95 leading-relaxed font-light">
                  {statement}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Final CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/30 rounded-2xl px-12 py-6 hover:bg-white/20 transition-all">
              <p className="text-2xl md:text-3xl font-bold text-white">
                Join Our Journey
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
