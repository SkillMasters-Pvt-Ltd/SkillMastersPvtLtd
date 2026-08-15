import React from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ShieldCheck,
  Zap,
  Target,
  Users,
  Code,
  Award,
  Clock,
  Sparkles
} from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import GlassCard from '../common/GlassCard';

export const About = () => {
  const pillars = [
    {
      title: "Quality Work",
      desc: "Pixel-perfect designs, clean maintainable code, and rigorous testing for reliable execution.",
      icon: Award,
      color: "from-purple-500 to-indigo-500",
    },
    {
      title: "Student-Friendly Pricing",
      desc: "Transparent, reasonable pricing designed specifically so students and startups can build great things.",
      icon: Users,
      color: "from-cyan-500 to-teal-500",
    },
    {
      title: "On-Time Delivery",
      desc: "Committed sprint timelines and fast milestone check-ins to make sure you never miss a deadline.",
      icon: Clock,
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left: About Text & Pillars */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border border-purple-500/30 bg-purple-950/40 text-purple-300">
              <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
              <span>Who We Are</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display text-white tracking-tight leading-tight">
              ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400">SKILL MASTERS</span>
            </h2>

            <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed font-normal">
              <p className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/20 text-purple-100 font-medium">
                SKILL MASTERS is a premier freelancing company where you can get professional paid works and digital solutions.
              </p>

              <p>
                At <strong className="text-white font-semibold">SKILL MASTERS</strong>, we help students, creators, startups and businesses transform ideas into practical digital solutions. From college projects and full-stack applications to AI-based solutions, UI/UX design and creative media, we combine technology and creativity to deliver reliable results.
              </p>

              <p className="text-sm text-slate-400">
                Whether you are preparing for your college semester viva, launching a new startup MVP, or upgrading your brand's digital identity, our team ensures seamless execution from concept to final handover.
              </p>
            </div>

            {/* Three Key Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-dark-850/80 border border-white/10 hover:border-purple-500/30 transition-colors"
                  >
                    <div className={`w-9 h-9 rounded-lg bg-gradient-to-tr ${pillar.color} flex items-center justify-center text-white mb-3 shadow-md`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold text-white mb-1 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{pillar.title}</span>
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right: Modern Visual Card Matrix */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl bg-dark-900/90 border border-purple-500/30 p-6 sm:p-8 backdrop-blur-xl shadow-2xl shadow-purple-950/50 space-y-6">
              
              {/* Card Header Badge */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-400" />
                  <span className="font-display font-bold text-white text-base">Agency Workflow</span>
                </div>
                <span className="text-xs font-mono text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-full border border-emerald-500/30">
                  100% Verified
                </span>
              </div>

              {/* Visual Stats List */}
              <div className="space-y-3 font-sans">
                <div className="p-3.5 rounded-xl bg-dark-950/80 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400">
                      <Code className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Clean Architecture</div>
                      <div className="text-[11px] text-slate-400">Industry standard practices</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-purple-300">Modern Stacks</span>
                </div>

                <div className="p-3.5 rounded-xl bg-dark-950/80 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Full Privacy &amp; IP</div>
                      <div className="text-[11px] text-slate-400">100% Confidential Work</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-cyan-300">Protected</span>
                </div>

                <div className="p-3.5 rounded-xl bg-dark-950/80 border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-pink-500/20 text-pink-400">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white">Live Execution Support</div>
                      <div className="text-[11px] text-slate-400">Step-by-step installation help</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-pink-300">Guided Setup</span>
                </div>
              </div>

              {/* Bottom Quote / Guarantee Callout */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/80 via-dark-850 to-cyan-950/80 border border-white/10 text-center">
                <p className="text-xs text-slate-300 italic">
                  "Turning complex tech requirements into delivered, working solutions."
                </p>
                <div className="mt-2 text-[11px] font-bold text-cyan-300 uppercase tracking-wider">
                  — The Skill Masters Guarantee
                </div>
              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;
