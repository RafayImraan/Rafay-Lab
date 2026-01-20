'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PricingPreviewProps {
  serviceId: string;
  isHovered: boolean;
  pricing: {
    startingFrom: string;
    estimatedTime: string;
    currency?: string;
  };
}

export default function PricingPreview({ serviceId, isHovered, pricing }: PricingPreviewProps) {
  const [showMeter, setShowMeter] = useState(false);

  return (
    <AnimatePresence>
      {isHovered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          transition={{ duration: 0.2 }}
          className="absolute -top-16 left-1/2 transform -translate-x-1/2 z-10"
        >
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4 min-w-48">
            <div className="text-center">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Starting from</div>
              <div className="text-2xl font-bold text-green-600 dark:text-green-400 mb-2">
                {pricing.currency || '$'}{pricing.startingFrom}
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                Est. delivery: {pricing.estimatedTime}
              </div>

              {/* Animated value meter */}
              <div className="relative h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '75%' }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-green-400 to-blue-500 rounded-full"
                />
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-center">
                Value vs Cost
              </div>
            </div>

            {/* Arrow pointing down */}
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
              <div className="w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white dark:border-t-gray-800"></div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
