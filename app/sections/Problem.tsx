'use client';

import { motion } from 'framer-motion';
import { AlertCircle, DollarSign, Zap, Lock, TrendingDown } from 'lucide-react';
import { pitchDeckData } from '../lib/data';

const icons = [DollarSign, Zap, Lock, TrendingDown];

export function Problem() {
  return (
    <section id="problem" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-2xl mb-6">
              <AlertCircle className="w-8 h-8 text-amber-600" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              The Problem
            </h2>
            <p className="text-2xl font-semibold text-gray-900 mb-4">
              {pitchDeckData.problem.title}
            </p>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {pitchDeckData.problem.description}
            </p>
          </div>

          {/* Challenges Grid */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {pitchDeckData.problem.challenges.map((challenge, index) => {
              const Icon = icons[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-amber-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{challenge.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{challenge.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Real-World Example */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="bg-amber-50 rounded-2xl border border-amber-200 p-8 mb-8"
          >
            <p className="text-lg font-semibold text-gray-900 mb-3">Real-World Example:</p>
            <p className="text-gray-700 leading-relaxed">
              {pitchDeckData.problem.example}
            </p>
          </motion.div>

          {/* Impact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-200 p-8 text-center"
          >
            <p className="text-xl font-semibold text-gray-900">
              {pitchDeckData.problem.impact}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
