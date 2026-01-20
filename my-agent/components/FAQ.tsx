'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How long does it take to build a website?',
      answer:
        'Typically, a standard website takes 4-6 weeks from start to finish. This includes design, development, testing, and revisions. More complex projects with custom features may take 8-12 weeks. We provide a detailed timeline during our initial consultation.',
    },
    {
      question: 'Do you provide ongoing maintenance and support?',
      answer:
        'Yes! All our plans include post-launch support. We offer monthly maintenance packages that include updates, security monitoring, backups, and technical support. You can also reach out anytime for urgent issues.',
    },
    {
      question: 'Will my website be mobile-friendly?',
      answer:
        'Absolutely! All websites we build are fully responsive and optimized for mobile devices, tablets, and desktops. We follow mobile-first design principles to ensure your site looks perfect on any screen size.',
    },
    {
      question: 'Can you help with SEO and digital marketing?',
      answer:
        'Yes, we provide comprehensive SEO services including keyword research, on-page optimization, technical SEO, and content strategy. We also offer digital marketing services like social media management, email marketing, and PPC campaigns.',
    },
    {
      question: 'What if I need changes after the website is live?',
      answer:
        'We include a revision period after launch. For ongoing changes, you can either use our maintenance package or request changes on a per-project basis. We also provide training so you can make simple updates yourself.',
    },
    {
      question: 'Do you work with existing websites or only new projects?',
      answer:
        'We work with both! Whether you need a complete redesign, want to add new features, or need to migrate to a new platform, we can help. We will assess your current site and recommend the best approach.',
    }
  ];

  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-800">
      <div className="mx-auto max-w-[900px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-[40px] md:text-[48px] font-bold text-[var(--text)] mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-[18px] text-[var(--text-secondary)]">
            Everything you need to know about our services
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-[16px] border border-[var(--border)] overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                type="button"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <span className="text-[18px] font-semibold text-[var(--text)] pr-8">
                  {faq.question}
                </span>

                <motion.svg
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-6 w-6 text-[var(--primary)] flex-shrink-0"
                >
                  <path
                    d="M19 9l-7 7-7-7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6 text-[16px] text-[var(--text-secondary)] leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[24px] text-white"
        >
          <h3 className="text-[24px] font-bold mb-3">Still have questions?</h3>
          <p className="mb-6">
            Can't find the answer you're looking for? Please chat with our
            friendly team.
          </p>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-3 rounded-[12px] font-semibold hover:bg-gray-100 transition-colors"
          >
            Get in Touch
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
