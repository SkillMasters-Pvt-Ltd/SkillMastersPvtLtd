import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Sparkles } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';

export const FloatingWhatsApp = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const cleanNumber = siteConfig.whatsapp.number.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(siteConfig.whatsapp.defaultMessage)}`;

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: -10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -10, scale: 0.9 }}
            className="absolute bottom-16 left-0 w-60 p-3 rounded-xl bg-dark-900/95 border border-emerald-500/40 shadow-xl shadow-emerald-950/40 backdrop-blur-md text-xs text-slate-200 pointer-events-none"
          >
            <div className="flex items-center gap-1.5 font-bold text-emerald-400 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Chat on WhatsApp</span>
            </div>
            <p className="text-slate-300">
              Need quick pricing or project discussion? Message us directly!
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-500 to-emerald-400 text-white shadow-xl shadow-emerald-900/40 border border-white/20 transition-all duration-300"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulsing ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500/30 animate-ping pointer-events-none" />
        
        {/* WhatsApp Icon */}
        <svg
          className="w-7 h-7 fill-current relative z-10 transition-transform group-hover:rotate-6"
          viewBox="0 0 24 24"
        >
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.073-2.146-.532-1.854-.775-3.04-2.671-3.132-2.795-.093-.124-.755-.999-.755-1.908 0-.909.477-1.356.646-1.54.17-.184.37-.23.493-.23.123 0 .247.001.353.006.113.006.264-.043.413.315.154.37.525 1.278.571 1.37.046.092.077.2.015.324-.061.124-.092.2-.184.308-.093.108-.195.241-.279.324-.092.092-.188.192-.081.376.107.184.476.786 1.021 1.272.702.628 1.294.822 1.478.915.184.092.292.077.4-.046.108-.124.462-.538.585-.723.123-.184.246-.154.415-.092.17.061 1.077.508 1.262.6.185.092.308.138.354.215.046.077.046.446-.098.851zM12 2C6.477 2 2 6.477 2 12c0 1.891.524 3.662 1.434 5.178L2 22l4.957-1.398A9.956 9.956 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2z"/>
        </svg>
      </motion.a>
    </div>
  );
};

export default FloatingWhatsApp;
