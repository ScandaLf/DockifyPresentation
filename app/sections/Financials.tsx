'use client';

import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, CheckCircle } from 'lucide-react';
import { pitchDeckData } from '../lib/data';

export function Financials() {
  const chartData = pitchDeckData.financials.projections.map(proj => ({
    name: proj.year,
    'Base Subscription': proj.baseSubscription,
    'Consumption': proj.consumption,
    'Premium Services': proj.premium,
    'Total': proj.total
  }));

  return (
    <section id="financials" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-2xl mb-6">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Financial Projections
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Revenue growth driven by consumption and premium upsells
            </p>
          </div>

          {/* Revenue Breakdown Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl border border-gray-200 p-8 mb-8 shadow-sm"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Revenue Breakdown (USD Million)</h3>
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#6B7280" style={{ fontSize: '14px', fontWeight: 500 }} />
                <YAxis stroke="#6B7280" style={{ fontSize: '14px', fontWeight: 500 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  labelStyle={{ color: '#111827', fontWeight: 600 }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="Base Subscription" fill="#60A5FA" radius={[8, 8, 0, 0]} />
                <Bar dataKey="Consumption" fill="#34D399" radius={[8, 8, 0, 0]} />
                <Bar dataKey="Premium Services" fill="#A78BFA" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Total Revenue Growth Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl border border-gray-200 p-8 mb-12 shadow-sm"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Total Revenue Growth (USD Million)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="name" stroke="#6B7280" style={{ fontSize: '14px', fontWeight: 500 }} />
                <YAxis stroke="#6B7280" style={{ fontSize: '14px', fontWeight: 500 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  labelStyle={{ color: '#111827', fontWeight: 600 }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
                <Line type="monotone" dataKey="Total" stroke="#14b8a6" strokeWidth={4} dot={{ fill: '#14b8a6', r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Key Assumptions */}
          <div className="mb-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Assumptions:</h3>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              {pitchDeckData.financials.assumptions.map((assumption, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-gray-700 font-medium">{assumption}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Growth Drivers */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-primary/5 to-teal-50 rounded-2xl border border-primary/20 p-10"
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Growth Drivers:</h3>
            <ul className="space-y-4">
              {pitchDeckData.financials.growthDrivers.map((driver, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 text-lg">{driver}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
