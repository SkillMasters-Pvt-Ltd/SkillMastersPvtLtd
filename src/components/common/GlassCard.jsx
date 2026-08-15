import React from 'react';
import { motion } from 'framer-motion';

export const GlassCard = ({
  children,
  className = '',
  hoverEffect = true,
  glowColor = 'rgba(168, 85, 247, 0.25)',
  onClick,
  ...props
}) => {
  return (
    <motion.div
      whileHover={
        hoverEffect
          ? {
              y: -5,
              transition: { duration: 0.25, ease: 'easeOut' },
            }
          : {}
      }
      onClick={onClick}
      className={`relative rounded-2xl bg-dark-850/60 backdrop-blur-xl border border-white/10 p-6 shadow-xl transition-all duration-300 ${
        hoverEffect ? 'hover:border-purple-500/40 hover:bg-dark-800/80 group' : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {/* Subtle top inner highlight */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

      {/* Subtle hover gradient glow inside border */}
      {hoverEffect && (
        <div
          className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none -z-10 blur-xl"
          style={{ background: glowColor }}
        />
      )}

      {children}
    </motion.div>
  );
};

export default GlassCard;
