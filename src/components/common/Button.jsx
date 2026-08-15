import React from 'react';
import { motion } from 'framer-motion';

export const Button = ({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'discount' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  icon: Icon,
  iconPosition = 'right',
  href,
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  ...props
}) => {
  const sizeClasses = {
    sm: 'px-4 py-2 text-xs font-semibold rounded-lg gap-1.5',
    md: 'px-6 py-3 text-sm font-bold rounded-xl gap-2',
    lg: 'px-8 py-4 text-base font-bold rounded-xl gap-2.5',
  };

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-purple-600 via-primary-500 to-cyan-500 text-white shadow-lg shadow-purple-900/30 hover:shadow-glow-purple border border-white/20 hover:border-white/40',
    secondary:
      'bg-white/10 hover:bg-white/15 text-white backdrop-blur-md border border-white/15 hover:border-white/30 shadow-md',
    outline:
      'bg-transparent hover:bg-purple-950/40 text-cyan-300 border border-cyan-500/50 hover:border-cyan-400 shadow-glow-cyan/20',
    discount:
      'bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 text-white shadow-lg shadow-pink-900/40 hover:shadow-glow-pink border border-white/20',
    ghost:
      'bg-transparent hover:bg-white/5 text-slate-300 hover:text-white',
  };

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className={size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon className={`${size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} transition-transform duration-300 group-hover:translate-x-1`} />
      )}
    </>
  );

  const baseClasses = `group inline-flex items-center justify-center font-sans tracking-wide cursor-pointer select-none transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        className={baseClasses}
        onClick={onClick}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      disabled={disabled}
      onClick={onClick}
      className={baseClasses}
      {...props}
    >
      {content}
    </motion.button>
  );
};

export default Button;
