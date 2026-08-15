import React from 'react';
import { motion } from 'framer-motion';
import { Award, DollarSign, Cpu, Headphones, CheckCircle, ArrowUpRight } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import GlassCard from '../common/GlassCard';

export const WhyChooseUs = () => {
  const reasons = [
    {
      number: "01",
      title: "Professional Quality",
      desc: "High-quality work designed with attention to detail, rigorous code standards, and modern aesthetic finesse.",
      icon: Award,
      color: "from-purple-500 to-indigo-500",
      glow: "rgba(168, 85, 247, 0.3)",
      tags: ["Bug-free code", "Clean design", "Pixel-perfect"]
    },
    {
      number: "02",
      title: "Affordable Pricing",
      desc: "Student-friendly and competitive pricing with flexible milestone payments and special discount options.",
      icon: DollarSign,
      color: "from-cyan-500 to-teal-500",
      glow: "rgba(6, 182, 212, 0.3)",
      tags: ["Transparent quotes", "No hidden charges", "Student deals"]
    },
    {
      number: "03",
      title: "Modern Technology",
      desc: "Modern technologies and development practices across MERN stack, Next.js, Python AI, Figma, and Motion graphics.",
      icon: Cpu,
      color: "from-pink-500 to-purple-600",
      glow: "rgba(236, 72, 153, 0.3)",
      tags: ["React & Node", "AI / LLMs", "Cloud deployment"]
    },
    {
      number: "04",
      title: "Reliable Support",
      desc: "Clear communication and support throughout the project, with remote setup assistance and viva guidance.",
      icon: Headphones,
      color: "from-emerald-500 to-cyan-500",
      glow: "rgba(16, 185, 129, 0.3)",
      tags: ["24/7 responsiveness", "Setup assistance", "Viva coaching"]
    },
  ];

  return (
    <section id="why-us" className="py-24 md:py-32 bg-dark-900/40 relative overflow-hidden">
      {/* Background glow orb */}
      <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <SectionTitle
          badge="The Skill Masters Advantage"
          title="WHY"
          highlight="SKILL MASTERS?"
          subtitle="Built on trust, speed, modern tech, and unmatched client support."
        />

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {reasons.map((reason, idx) => {
            const IconComponent = reason.icon;

            return (
              <motion.div
                key={reason.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <GlassCard
                  glowColor={reason.glow}
                  className="h-full flex flex-col justify-between p-6 sm:p-7 border-white/10 hover:border-cyan-500/40 group"
                >
                  <div>
                    {/* Number Badge & Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono font-black text-3xl text-slate-400 group-hover:text-cyan-400 transition-colors">
                        {reason.number}
                      </span>
                      <div className={`p-3 rounded-xl bg-gradient-to-tr ${reason.color} text-white shadow-md group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-cyan-300 transition-colors">
                      {reason.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-300 text-sm leading-relaxed mb-6">
                      {reason.desc}
                    </p>
                  </div>

                  {/* Bullet Tags */}
                  <div className="pt-4 border-t border-white/10 space-y-1.5">
                    {reason.tags.map((tag, tIdx) => (
                      <div key={tIdx} className="flex items-center gap-2 text-xs text-slate-400">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{tag}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
