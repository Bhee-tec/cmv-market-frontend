import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'inverted' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  const variants = {
    primary: 'border border-brand-blue bg-brand-blue text-white hover:border-brand-blue-hover hover:bg-brand-blue-hover',
    secondary: 'border border-brand-blue bg-surface text-brand-blue hover:bg-blue-50 dark:hover:bg-blue-950/30',
    inverted: 'border border-white bg-white text-brand-blue hover:bg-blue-50',
    ghost: 'border border-transparent bg-transparent text-text-primary hover:bg-bg-secondary',
    destructive: 'border border-error bg-error text-white hover:bg-rose-700'
  };
  const sizes = { sm: 'h-9 px-3 text-sm', md: 'h-11 px-5 text-sm', lg: 'h-12 px-6 text-base' };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center whitespace-nowrap rounded-lg font-semibold shadow-sm transition-[background-color,border-color,color,transform] duration-150 ease-out disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}>
      
      {children}
    </motion.button>);

}