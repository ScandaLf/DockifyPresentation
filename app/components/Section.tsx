'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface SectionProps {
  id: string;
  className?: string;
  children: ReactNode;
  pattern?: 'dots' | 'gradient' | 'none';
}

export function Section({ id, className, children, pattern = 'none' }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative min-h-screen flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8',
        pattern === 'dots' && 'dot-pattern',
        pattern === 'gradient' && 'gradient-mesh',
        className
      )}
    >
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        viewport={{ once: true }}
        className="relative z-10 container mx-auto max-w-7xl w-full"
      >
        {children}
      </motion.div>
    </section>
  );
}
