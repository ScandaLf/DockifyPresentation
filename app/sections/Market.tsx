'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Globe, Target, DollarSign } from 'lucide-react';
import { pitchDeckData } from '../lib/data';

export function Market() {
  return (
    <section id="market" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-6">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Market Opportunity
            </h2>
          </div>

          {/* Cloud Market Growth Title */}
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Cloud Market Growth:</h3>

            {/* Growth Stats - Grid 2 columns */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-2xl border border-gray-200 p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <Globe className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 leading-relaxed mb-2">
                      Global cloud market projected to reach <span className="font-bold text-primary">{pitchDeckData.market.cloudMarketSize}</span> ({pitchDeckData.market.sources.join(', ')}).
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-gray-50 rounded-2xl border border-gray-200 p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 leading-relaxed">
                      <span className="font-bold text-primary">{pitchDeckData.market.multiCloudAdoption}</span> of enterprises already use multi-cloud or hybrid strategies.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-gray-50 rounded-2xl border border-gray-200 p-8 md:col-span-2"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700 leading-relaxed">
                      <span className="font-bold text-primary">{pitchDeckData.market.costOptimizationGap}</span> of companies struggle with cost optimization — a gap our solution directly addresses.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Our Opportunity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-primary/5 to-teal-50 rounded-2xl border border-primary/20 p-10"
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-14 h-14 bg-primary rounded-xl flex items-center justify-center">
                <Target className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Opportunity:</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Targeting SMEs, startups, and software agencies — a <span className="font-bold text-primary">{pitchDeckData.market.addressableMarket}</span> addressable market within the next 5–7 years.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
