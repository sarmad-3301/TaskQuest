import { motion } from 'framer-motion';
import type { ReactNode, ButtonHTMLAttributes } from 'react';
import { cn } from '../lib/cn';

type Variant = 'primary' | 'secondary' | 'accent' | 'gold' | 'danger' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  loading?: boolean;
  children?: ReactNode;
}

const variantClass: Record<Variant, string> = {
  primary: 'bg-gradient-to-b from-violet-500 to-violet-700 text-white shadow-bevel',
  secondary: 'bg-gradient-to-b from-orange-400 to-orange-600 text-white shadow-bevel',
  accent: 'bg-gradient-to-b from-green-400 to-green-600 text-white shadow-bevel',
  gold: 'bg-gradient-to-b from-yellow-300 to-yellow-500 text-amber-900 shadow-bevel',
  danger: 'bg-gradient-to-b from-red-400 to-red-600 text-white shadow-bevel',
  ghost: 'bg-white/10 text-white backdrop-blur shadow-soft',
};

const sizeClass: Record<Size, string> = {
  sm: 'px-4 py-2 text-sm rounded-2xl',
  md: 'px-6 py-3 text-base rounded-2xl',
  lg: 'px-8 py-4 text-lg rounded-3xl',
};

export default function GameButton({ variant = 'primary', size = 'md', icon, loading, children, className, disabled, ...rest }: Props) {
  return (
    <motion.button
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ y: 2, scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
      disabled={disabled || loading}
      className={cn(
        'relative inline-flex items-center justify-center gap-2 font-display font-bold tracking-wide select-none',
        'border border-white/20 disabled:opacity-50 disabled:cursor-not-allowed',
        'focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40',
        variantClass[variant],
        sizeClass[size],
        className,
      )}
      {...(rest as any)}
    >
      <span className="absolute inset-x-0 top-0 h-1/2 rounded-t-2xl bg-white/20 pointer-events-none" />
      {loading ? <span className="animate-spin">⏳</span> : icon}
      {children}
    </motion.button>
  );
}
