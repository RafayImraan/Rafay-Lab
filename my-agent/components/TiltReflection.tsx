'use client';

import { useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';

interface TiltReflectionProps {
  children: React.ReactNode;
  className?: string;
}

export default function TiltReflection({ children, className = '' }: TiltReflectionProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-300, 300], [15, -15]);
  const rotateY = useTransform(x, [-300, 300], [-15, 15]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      x.set(e.clientX - centerX);
      y.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    const card = cardRef.current;
    if (card) {
      card.addEventListener('mousemove', handleMouseMove);
      card.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        card.removeEventListener('mousemove', handleMouseMove);
        card.removeEventListener('mouseleave', handleMouseLeave);
      };
    }
  }, [x, y]);

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`relative ${className}`}
    >
      {/* Main content */}
      <div style={{ transform: 'translateZ(20px)' }}>
        {children}
      </div>

      {/* Reflection */}
      <div
        className="absolute inset-0 rounded-[16px] opacity-20"
        style={{
          background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 50%, rgba(0,0,0,0.1) 100%)',
          transform: 'translateZ(-20px) rotateX(180deg)',
          filter: 'blur(1px)',
        }}
      />

      {/* Soft mirrored gradient */}
      <div
        className="absolute inset-0 rounded-[16px] opacity-10"
        style={{
          background: 'linear-gradient(45deg, rgba(59,130,246,0.1) 0%, rgba(147,51,234,0.1) 50%, rgba(236,72,153,0.1) 100%)',
          transform: 'translateZ(-10px)',
        }}
      />
    </motion.div>
  );
}
