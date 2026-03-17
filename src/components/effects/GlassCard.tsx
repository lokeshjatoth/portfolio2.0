import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({
  children,
  className = '',
  hover = true,
  glow = false,
}: GlassCardProps) {
  return (
    <motion.div
      className={`
        relative bg-white/[0.03] backdrop-blur-xl 
        border border-cyber-purple/20 rounded-2xl p-6
        ${hover ? 'transition-all duration-300 hover:border-cyber-purple/50 hover:-translate-y-1' : ''}
        ${glow ? 'shadow-glow' : ''}
        ${className}
      `}
      whileHover={hover ? { scale: 1.01 } : undefined}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}
