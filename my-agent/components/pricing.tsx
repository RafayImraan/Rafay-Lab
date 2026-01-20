'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small projects and startups',
      monthlyPrice: 499,
      yearlyPrice: 4990,
      features: [
        '5 Page Website',
        'Responsive Design',
        'Basic SEO',
        '1 Month Support',
        'Contact Form',
        'Social Media Integration',
      ],
      popular: false,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Professional',
      description: 'Ideal for growing businesses',
      monthlyPrice: 999,
      yearlyPrice: 9990,
      features: [
        '15 Page Website',
        'Advanced Design',
        'Premium SEO',
        '3 Months Support',
        'E-Commerce Integration',
        'Analytics Dashboard',
        'Content Management',
        'Email Marketing Setup',
      ],
      popular: true,
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Enterprise',
      description: 'For large-scale projects',
      monthlyPrice: 2499,
      yearlyPrice: 24990,
      features: [
        'Unlimited Pages',
        'Custom Design',
        'Enterprise SEO',
        '12 Months Support',
        'Advanced E-Commerce',
        'Custom Integrations',
        'Priority Support',
        'Dedicated Account Manager',
        'Performance Optimization',
        'Security Audit',
      ],
      popular: false,
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <section className="py-24 bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-[40px] md:text-[48px] font-bold text-[var(--text)] mb-4">
            Transparent Pricing
          </h2>
          <p className="text-[18px] text-[var(--text-secondary)] max-w-2xl mx-auto mb-8">
            Choose the perfect plan for your business needs
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-2 bg-gray-100 dark:bg-gray-800 rounded-full">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-white dark:bg-gray-700 text-[var(--text)] shadow-md'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-white dark:bg-gray-700 text-[var(--text)] shadow-md'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-green-500 text-white px-2 py-1 rounded-full">
                Save 17%
              </span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`relative rounded-[24px] border-2 ${
                plan.popular
                  ? 'border-purple-500 shadow-2xl scale-105'
                  : 'border-[var(--border)] shadow-lg'
              } bg-white dark:bg-gray-800 p-8 overflow-hidden`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                  Most Popular
                </div>
              )}

              <div className={`h-16 w-16 rounded-xl bg-gradient-to-br ${plan.color} text-white inline-flex items-center justify-center mb-6 shadow-lg`}>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-8 w-8">
                  <path d="M12 2l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-7z" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>

              <h3 className="text-[28px] font-bold text-[var(--text)] mb-2">{plan.name}</h3>
              <p className="text-[14px] text-[var(--text-secondary)] mb-6">{plan.description}</p>

              <div className="mb-6">
                <span className="text-[48px] font-bold text-[var(--text)]">
                  ${billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                </span>
                <span className="text-[var(--text-secondary)]">
                  /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                </span>
              </div>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                className={`block w-full text-center py-3 rounded-[12px] font-semibold mb-8 transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-100 dark:bg-gray-700 text-[var(--text)] hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                Get Started
              </motion.a>

              <ul className="space-y-4">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-[var(--text-secondary)]">{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}