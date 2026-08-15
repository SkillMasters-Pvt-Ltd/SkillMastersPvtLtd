import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Code2,
  Cpu,
  Layers,
  Sparkles,
  CheckCircle2,
  Send,
  Eye,
  ArrowRight
} from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import GlassCard from '../common/GlassCard';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { projectCategories, projectsData } from '../../data/projectsData';

export const Projects = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === 'all'
    ? projectsData
    : projectsData.filter((p) => p.categories.includes(activeCategory));

  const handleOpenProject = (project) => {
    setSelectedProject(project);
  };

  const handleRequestSimilar = (project) => {
    setSelectedProject(null);
    if (onSelectProject) {
      onSelectProject(`Similar to ${project.title}`);
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <SectionTitle
          badge="Featured Portfolio"
          title="OUR"
          highlight="WORK"
          subtitle="A glimpse of the solutions we can create."
        />

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {projectCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'text-white shadow-glow-purple/40'
                    : 'text-slate-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.07] border border-white/5'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeProjectCategory"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 border border-white/20"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
              >
                <GlassCard
                  onClick={() => handleOpenProject(project)}
                  className="h-full flex flex-col justify-between p-0 overflow-hidden group border-white/10 hover:border-purple-500/40"
                >
                  {/* Visual Mockup Header */}
                  <div className={`relative h-48 sm:h-52 w-full bg-gradient-to-br ${project.gradient} p-6 flex flex-col justify-between overflow-hidden`}>
                    {/* Background Pattern overlay */}
                    <div className="absolute inset-0 bg-dark-950/40 backdrop-blur-[2px] pointer-events-none" />
                    <div className="absolute inset-0 bg-tech-grid opacity-20 pointer-events-none" />

                    {/* Top Tag & Visual Icon */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-dark-950/80 text-cyan-300 border border-cyan-500/30 backdrop-blur-md">
                        {project.categoryLabel}
                      </span>
                      <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                        <Eye className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Mockup Title on gradient */}
                    <div className="relative z-10">
                      <h4 className="text-lg sm:text-xl font-bold font-display text-white line-clamp-2 drop-shadow-md">
                        {project.title}
                      </h4>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-slate-300 text-sm leading-relaxed mb-4 line-clamp-3">
                        {project.shortDesc}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {project.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white/[0.04] text-slate-300 border border-white/5 group-hover:border-purple-500/20 transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom CTA */}
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-cyan-400 group-hover:text-purple-300 transition-colors">
                      <span>View Details &amp; Specs</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Project Case Study Detail Modal */}
      {selectedProject && (
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          title={selectedProject.title}
          maxWidth="max-w-3xl"
        >
          <div className="space-y-6">
            
            {/* Header Badge */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-cyan-950 border border-cyan-500/40 text-cyan-300">
                {selectedProject.categoryLabel}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono text-purple-300 bg-purple-950/60 border border-purple-500/30">
                {selectedProject.metrics}
              </span>
            </div>

            {/* Description */}
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
              {selectedProject.fullDesc}
            </p>

            {/* Key Technical Highlights */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-cyan-300 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>Architecture &amp; Features</span>
              </h4>
              <div className="space-y-2">
                {selectedProject.highlights.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 p-2.5 rounded-xl bg-white/[0.03] border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-purple-300 mb-2">
                Technologies / Tools Applied:
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 rounded-lg bg-dark-950 border border-purple-500/20 text-xs font-mono text-cyan-300">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Action CTA */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3 justify-end">
              <Button
                onClick={() => setSelectedProject(null)}
                variant="ghost"
                size="sm"
              >
                Close
              </Button>
              <Button
                onClick={() => handleRequestSimilar(selectedProject)}
                variant="primary"
                size="md"
                icon={Send}
              >
                Request Similar Project
              </Button>
            </div>

          </div>
        </Modal>
      )}
    </section>
  );
};

export default Projects;
