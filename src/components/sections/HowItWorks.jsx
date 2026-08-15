import React from 'react';
import { motion } from 'framer-motion';
import { FileText, MessageSquare, Code, CheckCircle, ArrowRight } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';

export const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      title: "Share Your Requirement",
      desc: "Tell us what you need. Share your topic, deadline, requirements, design reference, or project guidelines.",
      icon: FileText,
      color: "from-purple-600 to-indigo-600",
      glow: "rgba(168, 85, 247, 0.4)",
    },
    {
      number: "02",
      title: "Discuss & Plan",
      desc: "We understand your requirements, finalize the tech stack, provide a transparent quote, and prepare the solution roadmap.",
      icon: MessageSquare,
      color: "from-cyan-600 to-teal-600",
      glow: "rgba(6, 182, 212, 0.4)",
    },
    {
      number: "03",
      title: "Build & Design",
      desc: "Our dedicated developers and designers build your project with regular milestone progress updates and code walkthroughs.",
      icon: Code,
      color: "from-pink-600 to-purple-600",
      glow: "rgba(236, 72, 153, 0.4)",
    },
    {
      number: "04",
      title: "Deliver",
      desc: "Get your completed work ready to use — with source code, documentation, PPTs, and setup assistance on your computer.",
      icon: CheckCircle,
      color: "from-emerald-600 to-cyan-600",
      glow: "rgba(16, 185, 129, 0.4)",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-dark-900/40 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionTitle
          badge="Seamless Process"
          title="HOW IT"
          highlight="WORKS"
          subtitle="From your first message to complete project delivery in 4 simple steps."
        />

        {/* Timeline Desktop & Mobile */}
        <div className="relative mt-16">
          
          {/* Desktop Connecting Line (Hidden on Mobile) */}
          <div className="hidden lg:block absolute top-1/2 left-12 right-12 h-0.5 bg-gradient-to-r from-purple-500 via-cyan-400 to-emerald-400 -translate-y-12 z-0 opacity-40" />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => {
              const IconComponent = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.12 }}
                  className="relative flex flex-col items-center text-center group"
                >
                  {/* Step Number & Glowing Icon Bubble */}
                  <div className="relative mb-6">
                    <div className={`w-20 h-20 rounded-2xl bg-gradient-to-tr ${step.color} p-0.5 shadow-xl shadow-purple-950/50 group-hover:scale-110 transition-transform duration-300`}>
                      <div className="w-full h-full bg-dark-950/90 rounded-[14px] flex items-center justify-center text-white backdrop-blur-md">
                        <IconComponent className="w-8 h-8 text-cyan-300 group-hover:text-white transition-colors" />
                      </div>
                    </div>

                    {/* Step Number Badge */}
                    <div className="absolute -top-2 -right-2 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-mono font-bold text-xs shadow-md border border-white/20">
                      {step.number}
                    </div>
                  </div>

                  {/* Step Card Body */}
                  <div className="p-6 rounded-2xl bg-dark-850/60 border border-white/10 group-hover:border-purple-500/30 group-hover:bg-dark-800/80 transition-all duration-300 w-full h-full flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold font-display text-white mb-2 group-hover:text-cyan-300 transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/5 text-[11px] font-mono text-purple-300">
                      Step {step.number} of 04
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
