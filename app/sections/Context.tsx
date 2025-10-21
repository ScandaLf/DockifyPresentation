'use client';

import { motion } from 'framer-motion';
import { Users, Building2, Code } from 'lucide-react';
import { pitchDeckData } from '../lib/data';

const icons = [Users, Building2, Code];

export function Context() {
  return (
    <section id="context" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Context and Target Users
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {pitchDeckData.context.description}
            </p>
          </div>

          {/* Target Users Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {pitchDeckData.context.targetUsers.map((user, index) => {
              const Icon = icons[index];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-gray-50 rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-all hover:border-primary/30"
                >
                  <div className="w-14 h-14 bg-primary rounded-xl flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{user.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{user.description}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Value Prop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-primary/5 to-teal-50 rounded-2xl border border-primary/20 p-8 text-center"
          >
            <p className="text-xl font-semibold text-gray-900">
              {pitchDeckData.context.value}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
