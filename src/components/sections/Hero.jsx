import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  Code2,
  Cpu,
  Layers,
  CheckCircle,
  Zap,
  Terminal,
  ShieldCheck,
  Flame
} from 'lucide-react';
import Button from '../common/Button';
import GlassCard from '../common/GlassCard';
import { siteConfig } from '../../config/siteConfig';

export const Hero = () => {
  const handleScroll = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 md:pt-40 md:pb-28 flex items-center overflow-hidden bg-tech-grid"
    >
      {/* Radiant Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-pink-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-7 text-center lg:text-left z-10"
          >
            {/* Small Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs sm:text-sm font-semibold tracking-wide mb-6 shadow-glow-purple/20 backdrop-blur-md"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
              </span>
              <span>🚀 Freelancing • Projects • Digital Solutions</span>
            </motion.div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-black font-display tracking-tight text-white leading-[1.08] mb-6">
              TURN YOUR IDEAS <br className="hidden sm:inline" />
              INTO REALITY <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-300 to-pink-400 drop-shadow-sm">
                WITH SKILL MASTERS
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8 font-normal">
              Professional digital solutions for <span className="text-cyan-300 font-medium">students</span>, <span className="text-purple-300 font-medium">creators</span>, <span className="text-pink-300 font-medium">startups</span> and businesses. Fast delivery, high quality, and student-friendly pricing.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <Button
                onClick={() => handleScroll('contact')}
                variant="primary"
                size="lg"
                icon={ArrowRight}
                className="w-full sm:w-auto"
              >
                Get Started
              </Button>

              <Button
                onClick={() => handleScroll('services')}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                Explore Services
              </Button>
            </div>

            {/* Floating Statistics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-6 border-t border-white/10">
              {siteConfig.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + idx * 0.1, duration: 0.5 }}
                  className="p-3 sm:p-4 rounded-xl bg-dark-900/50 border border-white/5 backdrop-blur-sm text-center lg:text-left"
                >
                  <div className="font-display font-black text-2xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-300">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-0.5">
                    {stat.label}
                  </div>
                  <div className="text-[11px] text-slate-400 hidden sm:block mt-0.5">
                    {stat.sub}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Futuristic Abstract 3D / Tech Dashboard Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-5 relative flex justify-center items-center"
          >
            {/* Ambient Background Tech Halo */}
            <div className="relative w-full max-w-lg aspect-square">
              
              {/* Outer Glowing Circle Rings */}
              <div className="absolute inset-0 rounded-full border border-purple-500/20 animate-spin-slow pointer-events-none" />
              <div className="absolute inset-6 rounded-full border border-dashed border-cyan-500/30 animate-spin-slow pointer-events-none" style={{ animationDirection: 'reverse' }} />
              
              {/* Central Main Glass Console Card */}
              <div className="absolute inset-4 sm:inset-6 rounded-3xl bg-dark-900/80 border border-purple-500/30 backdrop-blur-2xl p-6 shadow-2xl shadow-purple-950/60 flex flex-col justify-between overflow-hidden">
                {/* Console Bar Header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                    <span className="text-xs font-mono text-slate-400 ml-2">skillmasters.engine // live</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ACTIVE
                  </span>
                </div>

                {/* Simulated Visual Code / Project Blueprint */}
                <div className="my-4 space-y-3 font-mono text-xs text-slate-300">
                  <div className="p-3 rounded-xl bg-dark-950/80 border border-white/10 space-y-1.5">
                    <div className="flex items-center justify-between text-slate-400 text-[11px]">
                      <span>ProjectPipeline.execute()</span>
                      <span className="text-cyan-400">100% Quality</span>
                    </div>
                    <div className="h-1.5 w-full bg-dark-800 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-purple-500 via-cyan-400 to-pink-500"
                        animate={{ width: ['20%', '100%', '85%'] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                      />
                    </div>
                  </div>

                  {/* Core Services Pills */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-purple-500/20">
                      <Code2 className="w-4 h-4 text-purple-400" />
                      <span className="text-[11px] font-sans font-semibold text-slate-200">MERN Stack</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-cyan-500/20">
                      <Cpu className="w-4 h-4 text-cyan-400" />
                      <span className="text-[11px] font-sans font-semibold text-slate-200">AI &amp; ML Apps</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-pink-500/20">
                      <Layers className="w-4 h-4 text-pink-400" />
                      <span className="text-[11px] font-sans font-semibold text-slate-200">College Capstone</span>
                    </div>
                    <div className="flex items-center gap-2 p-2.5 rounded-lg bg-white/[0.03] border border-emerald-500/20">
                      <Zap className="w-4 h-4 text-emerald-400" />
                      <span className="text-[11px] font-sans font-semibold text-slate-200">UI/UX &amp; Media</span>
                    </div>
                  </div>
                </div>

                {/* Live Guarantee Badge */}
                <div className="p-3 rounded-xl bg-gradient-to-r from-purple-950/60 to-cyan-950/60 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-cyan-300" />
                    <span className="text-xs font-semibold text-white">Verified Delivery Guarantee</span>
                  </div>
                  <span className="text-xs font-mono text-purple-300">#1 Choice</span>
                </div>
              </div>

              {/* Floating Orbiting Satellite Card 1 - Top Right */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 p-3.5 rounded-2xl bg-dark-900/90 border border-cyan-500/40 backdrop-blur-xl shadow-xl shadow-cyan-950/40 flex items-center gap-3"
              >
                <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-300">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Fast Turnaround</div>
                  <div className="text-[10px] text-cyan-300">24-48 hr Available</div>
                </div>
              </motion.div>

              {/* Floating Orbiting Satellite Card 2 - Bottom Left */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -left-4 p-3.5 rounded-2xl bg-dark-900/90 border border-pink-500/40 backdrop-blur-xl shadow-xl shadow-pink-950/40 flex items-center gap-3"
              >
                <div className="p-2 rounded-xl bg-pink-500/20 text-pink-300">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Student Special</div>
                  <div className="text-[10px] text-pink-300">Flat 30% OFF</div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
