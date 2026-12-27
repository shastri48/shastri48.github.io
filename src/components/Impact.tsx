"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Banknote, Clock, IndianRupee, Package, Rocket, Zap } from 'lucide-react';

const Impact = () => {
  const impact = [
    { icon: Package, title: 'Bundle size', value: '30 MB → 12 MB', description: 'With a shared component library at Vegrow', color: 'from-blue-500 to-purple-600' },
    { icon: Rocket, title: 'Deployment time', value: '30 min → 4 min', description: 'With zero downtime, at Vegrow', color: 'from-green-500 to-emerald-600' },
    { icon: Clock, title: 'Customer onboarding', value: '1 day → 8 min', description: 'With an in-house replacement for a third-party CRM', color: 'from-orange-500 to-red-600' },
    { icon: IndianRupee, title: 'Annual saving', value: '₹4.5 million', description: 'From replacing the third-party CRM', color: 'from-yellow-500 to-orange-600' },
    { icon: Banknote, title: 'Payment cycle', value: '3–7 days → same day', description: 'With B2B payment and delivery apps at Vegrow', color: 'from-indigo-500 to-blue-600' },
    { icon: Zap, title: 'Feature delivery time', value: '33% less', description: 'After adopting AI-assisted development at Vegrow', color: 'from-gray-600 to-gray-800' }
  ];

  return (
    <section id="impact" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Measured <span className="text-blue-600">Impact</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Approximate results from products I built or led
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {impact.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center mb-6`}>
                  <Icon className="text-white" size={32} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                
                <div className="text-2xl font-bold text-transparent bg-gradient-to-r bg-clip-text from-blue-600 to-purple-600 mb-3">
                  {item.value}
                </div>
                
                <p className="text-gray-600 dark:text-gray-300">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Impact;
