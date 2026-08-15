import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  FileSpreadsheet,
  Layers,
  Cpu,
  Palette,
  Layout,
  Video,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Send
} from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import GlassCard from '../common/GlassCard';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { servicesData } from '../../data/servicesData';

const iconMap = {
  Briefcase,
  GraduationCap,
  FileSpreadsheet,
  Layers,
  Cpu,
  Palette,
  Layout,
  Video,
};

export const Services = ({ onSelectService }) => {
  const [selectedService, setSelectedService] = useState(null);

  const handleOpenDetail = (service) => {
    setSelectedService(service);
  };

  const handleOrderService = (service) => {
    setSelectedService(null);
    if (onSelectService) {
      onSelectService(service.title);
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative py-24 md:py-32 bg-dark-900/40 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionTitle
          badge="Our Expertise"
          title="WHAT WE"
          highlight="DO"
          subtitle="Professional services designed to turn your ideas into real digital solutions."
        />

        {/* 8 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {servicesData.map((service, index) => {
            const IconComponent = iconMap[service.icon] || Layers;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <GlassCard
                  onClick={() => handleOpenDetail(service)}
                  glowColor={service.glowColor}
                  className="h-full flex flex-col justify-between group p-6 sm:p-7 border-white/10 hover:border-purple-500/40"
                >
                  <div>
                    {/* Top Icon and Badge */}
                    <div className="flex items-center justify-between mb-5">
                      <div className={`p-3.5 rounded-2xl bg-gradient-to-tr ${service.gradient} text-white shadow-lg shadow-purple-950/40 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 bg-white/[0.04] px-2.5 py-1 rounded-full border border-white/10 group-hover:border-purple-500/30 group-hover:text-purple-300 transition-colors">
                        {service.badge}
                      </span>
                    </div>

                    {/* Service Title */}
                    <h3 className="text-xl font-bold font-display text-white mb-3 group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-slate-300 text-sm leading-relaxed mb-6 font-normal">
                      {service.shortDesc}
                    </p>
                  </div>

                  {/* Card Footer / Action Link */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-purple-400 group-hover:text-cyan-300 transition-colors">
                    <span>Learn More &amp; Order</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <Modal
          isOpen={!!selectedService}
          onClose={() => setSelectedService(null)}
          title={selectedService.title}
        >
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-950 border border-purple-500/40 text-purple-300`}>
                {selectedService.badge}
              </span>
              <span className="text-xs text-slate-400">Available for Fast Delivery</span>
            </div>

            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              {selectedService.fullDesc}
            </p>

            {/* Key Features */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-300 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>What We Provide</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {selectedService.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverables */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
                Included Deliverables:
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedService.deliverables.map((item, i) => (
                  <span key={i} className="px-3 py-1 rounded-lg bg-dark-950 border border-white/10 text-xs font-mono text-slate-300">
                    ✓ {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Action CTA */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3 justify-end">
              <Button
                onClick={() => setSelectedService(null)}
                variant="ghost"
                size="sm"
              >
                Close
              </Button>
              <Button
                onClick={() => handleOrderService(selectedService)}
                variant="primary"
                size="md"
                icon={Send}
              >
                Request This Service
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
};

export default Services;
