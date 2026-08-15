import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, GraduationCap, Tag, ArrowRight, Gift, Percent } from 'lucide-react';
import confetti from 'canvas-confetti';
import Button from '../common/Button';

export const StudentOffer = ({ onClaimDiscount }) => {
  const handleClaim = () => {
    // Fire festive confetti animation
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#A855F7', '#22D3EE', '#EC4899', '#F59E0B'],
    });

    if (onClaimDiscount) {
      onClaimDiscount('STUDENT30');
    }

    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dominant Promotional Card Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative rounded-3xl bg-gradient-to-r from-purple-950/90 via-dark-900/90 to-pink-950/90 border-2 border-purple-500/40 p-8 sm:p-12 lg:p-16 shadow-2xl shadow-purple-950/60 overflow-hidden"
        >
          {/* Animated Background Mesh & Glow Orbs */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-pink-500/30 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-cyan-500/30 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-tech-grid opacity-30 pointer-events-none" />

          {/* Foreground Content Grid */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Dominant 30% OFF Badge / Visual */}
            <div className="lg:col-span-5 text-center flex flex-col items-center justify-center p-6 sm:p-8 rounded-2xl bg-dark-950/70 border border-purple-500/30 backdrop-blur-xl shadow-xl">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-bold uppercase tracking-widest border border-pink-500/40 mb-3 animate-pulse">
                <Tag className="w-3.5 h-3.5" />
                <span>LIMITED TIME ACADEMIC DEAL</span>
              </div>

              {/* Massive 30% OFF Graphic Text */}
              <div className="font-display font-black text-6xl sm:text-7xl md:text-8xl tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-yellow-300 via-pink-400 to-purple-400 drop-shadow-[0_0_35px_rgba(236,72,153,0.5)]">
                30% OFF
              </div>

              <div className="font-display font-black text-xl sm:text-2xl tracking-widest uppercase text-white mt-1">
                FOR STUDENTS!!!
              </div>

              <div className="mt-3 px-3 py-1 rounded-md bg-white/[0.06] border border-white/10 text-xs font-mono text-cyan-300">
                PROMO CODE: <span className="font-bold text-yellow-300">STUDENT30</span>
              </div>
            </div>

            {/* Right: Pitch & Direct Action */}
            <div className="lg:col-span-7 text-center lg:text-left space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-950/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider border border-cyan-500/30">
                <GraduationCap className="w-4 h-4" />
                <span>Academic &amp; College Special</span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white tracking-tight leading-tight">
                Special Student Offer
              </h2>

              <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
                Get professional digital services at a student-friendly price. Whether you need full academic project code, IEEE reports, PPT slides, or portfolio websites, we deliver top grades without blowing your budget.
              </p>

              {/* Bullet Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-sm text-slate-200">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>Valid for all college mini &amp; major projects</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-pink-400" />
                  <span>Free viva guidance &amp; code walkthrough</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>IEEE format synopsis &amp; final reports</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-400" />
                  <span>Fast 24-48 hr milestone deliveries</span>
                </div>
              </div>

              {/* Claim CTA Button */}
              <div className="pt-4">
                <Button
                  onClick={handleClaim}
                  variant="discount"
                  size="lg"
                  icon={ArrowRight}
                  className="w-full sm:w-auto text-base shadow-glow-pink font-extrabold tracking-wider uppercase"
                >
                  Claim Student Discount (30% OFF)
                </Button>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default StudentOffer;
