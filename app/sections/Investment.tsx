'use client';

import { motion } from 'framer-motion';
import { DollarSign, Target, TrendingUp, CheckCircle } from 'lucide-react';
import { pitchDeckData } from '../lib/data';

const COLORS = [
  { bg: 'bg-blue-500', text: 'text-blue-600', light: 'bg-blue-50' },
  { bg: 'bg-green-500', text: 'text-green-600', light: 'bg-green-50' },
  { bg: 'bg-orange-500', text: 'text-orange-600', light: 'bg-orange-50' },
  { bg: 'bg-red-500', text: 'text-red-600', light: 'bg-red-50' }
];

export function Investment() {
  return (
    <section id="investment" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-6">
              <DollarSign className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Investment Opportunity & Use of Funds
            </h2>
            <div className="bg-gradient-to-r from-primary/10 to-teal-50 rounded-2xl border border-primary/20 p-8 max-w-3xl mx-auto mb-6">
              <p className="text-3xl font-bold text-primary mb-3">
                Capital Sought: {pitchDeckData.investment.amount}
              </p>
              <p className="text-lg text-gray-700">
                <span className="font-semibold">Objective:</span> {pitchDeckData.investment.objective}
              </p>
            </div>
          </div>

          {/* Fund Allocation Title */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Fund Allocation:</h3>
          </div>

          {/* Allocation Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {pitchDeckData.investment.allocation.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <h4 className="text-xl font-bold text-gray-900">{item.category}</h4>
                  <span className="text-3xl font-bold text-primary">{item.percentage}%</span>
                </div>
                <p className="text-gray-600 mb-4">{item.description}</p>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${COLORS[index].bg}`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Expected Outcome */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-r from-primary/5 to-teal-50 rounded-2xl border border-primary/20 p-10"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Expected Outcome:</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {pitchDeckData.investment.outcomes.map((outcome, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-gray-700 font-medium">{outcome}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
