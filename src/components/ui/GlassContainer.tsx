import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassContainerProps {
  children: ReactNode;
  className?: string;
  blur?: 'light' | 'medium' | 'heavy';
}

export const GlassContainer = ({
  children,
  className = '',
  blur = 'medium',
}: GlassContainerProps) => {
  const blurVariants = {
    light: 'glass',
    medium: 'glass-strong',
    heavy: 'glass-dark',
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`${blurVariants[blur]} rounded-3xl p-8 ${className}`}
    >
      {children}
    </motion.div>
  );
};
