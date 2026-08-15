import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, MessageSquare, Send } from 'lucide-react';
import Button from '../common/Button';

export const FinalCTA = () => {
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-gradient-to-r from-purple-950 via-dark-900 to-indigo-950 border-2 border-purple-500/40 p-8 sm:p-14 lg:p-20 text-center shadow-2xl shadow-purple-950/70 overflow-hidden"
        >
          {/* Radiant background orbs */}
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-purple-500/30 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-cyan-500/30 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-900/60 border border-purple-400/40 text-purple-300 text-xs font-bold uppercase tracking-widest">
              <Sparkles className="w-4 h-4 text-cyan-300" />
              <span>Ready To Build Something Great?</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display text-white tracking-tight leading-tight">
              HAVE A PROJECT <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-300 to-pink-400">
                IN MIND?
              </span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl mx-auto">
              Let's turn your idea into something amazing. Contact our team today for quick quotes, milestone planning, and prompt delivery.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Button
                onClick={() => handleScroll('contact')}
                variant="primary"
                size="lg"
                icon={Send}
                className="w-full sm:w-auto text-base"
              >
                Start Your Project
              </Button>

              <Button
                onClick={() => handleScroll('contact')}
                variant="secondary"
                size="lg"
                icon={MessageSquare}
                className="w-full sm:w-auto text-base"
              >
                Contact Us
              </Button>
            </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default FinalCTA;
