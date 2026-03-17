import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface NeonButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'outline';
  className?: string;
  icon?: ReactNode;
}

export function NeonButton({
  children,
  onClick,
  href,
  variant = 'primary',
  className = '',
  icon,
}: NeonButtonProps) {
  const baseStyles = `
    relative inline-flex items-center justify-center gap-2
    px-8 py-3 rounded-lg font-medium
    transition-all duration-300 overflow-hidden
    ${variant === 'primary' 
      ? 'bg-cyber-purple text-cyber-snow border border-cyber-purple hover:shadow-glow-lg' 
      : 'bg-transparent text-cyber-snow border border-cyber-snow/30 hover:border-cyber-purple hover:shadow-glow'
    }
    ${className}
  `;

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && <span className="relative z-10">{icon}</span>}
    </>
  );

  const motionProps = {
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.2 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseStyles}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      onClick={onClick}
      className={baseStyles}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
