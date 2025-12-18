import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  variant?: 'glass' | 'neomorph' | 'gradient';
  hover?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Card = ({
  children,
  variant = 'glass',
  hover = true,
  className = '',
  onClick,
}: CardProps) => {
  const variants = {
    glass: 'glass rounded-2xl',
    neomorph: 'neomorph rounded-2xl',
    gradient: 'bg-gradient-to-br from-purple-900/20 to-pink-900/20 rounded-2xl border border-purple-500/20',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -5, scale: 1.02 } : {}}
      className={`${variants[variant]} p-6 ${className} ${
        onClick ? 'cursor-pointer' : ''
      }`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};
