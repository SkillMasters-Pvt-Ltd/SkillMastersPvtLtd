import React from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  ArrowUp,
  Heart,
  Sparkles,
  ExternalLink,
  Shield
} from 'lucide-react';
import { InstagramIcon, FacebookIcon } from '../common/SocialIcons';
import { siteConfig } from '../../config/siteConfig';

export const Footer = ({ onSelectService }) => {
  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleServiceClick = (e, serviceName) => {
    e.preventDefault();
    if (onSelectService) {
      onSelectService(serviceName);
    }
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const footerServices = [
    { label: "Freelancing", query: "Freelancing" },
    { label: "College Projects", query: "College Projects" },
    { label: "MERN Projects", query: "MERN / Full Stack" },
    { label: "AI Projects", query: "AI-Based Projects" },
    { label: "UI/UX Design", query: "UI/UX Designing" },
    { label: "Creative Design & Posters", query: "Posters" },
    { label: "Video Editing & Promos", query: "Promo Videos" },
  ];

  return (
    <footer className="relative bg-dark-950 border-t border-white/10 pt-16 pb-12 overflow-hidden">
      {/* Radiant glow orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-purple-600/15 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand & Bio (5 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center gap-3 group inline-flex"
            >
              <div className="w-11 h-11 rounded-xl bg-dark-900/90 border border-emerald-500/40 p-1.5 shadow-lg shadow-emerald-950/40 group-hover:scale-105 group-hover:border-emerald-400 transition-all duration-300 flex items-center justify-center">
                <img src="/assets/logo-icon.svg" alt="SKILL MASTERS Logo" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-display font-black text-xl tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                    SKILL MASTERS
                  </span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/40 text-emerald-400">
                    PVT LTD
                  </span>
                </div>
                <span className="text-[10px] uppercase font-semibold tracking-widest text-slate-400 -mt-0.5">
                  Paid Works &amp; Digital Solutions
                </span>
              </div>
            </a>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Professional digital solutions, creative services and project development. Turning your ideas into reality with speed, precision, and student-friendly pricing.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.socials.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 hover:border-pink-500/40 hover:bg-pink-950/40 text-slate-400 hover:text-pink-300 flex items-center justify-center transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href={siteConfig.socials.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 hover:border-blue-500/40 hover:bg-blue-950/40 text-slate-400 hover:text-blue-300 flex items-center justify-center transition-all"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 hover:border-purple-500/40 hover:bg-purple-950/40 text-slate-400 hover:text-purple-300 flex items-center justify-center transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {siteConfig.navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="hover:text-cyan-300 transition-colors inline-block py-0.5"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {footerServices.map((serv) => (
                <li key={serv.label}>
                  <a
                    href="#contact"
                    onClick={(e) => handleServiceClick(e, serv.query)}
                    className="hover:text-purple-300 transition-colors inline-block py-0.5"
                  >
                    {serv.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Official Contact & Hours (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Direct Contact
            </h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div>
                <span className="text-xs font-mono text-slate-400 block">Email Inquiries:</span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-white hover:text-cyan-300 transition-colors font-medium break-all"
                >
                  {siteConfig.email}
                </a>
              </div>

              <div>
                <span className="text-xs font-mono text-slate-400 block">Socials:</span>
                <span className="text-slate-300 text-xs block">Instagram: @{siteConfig.socials.instagram.handle}</span>
                <span className="text-slate-300 text-xs block">Facebook: @{siteConfig.socials.facebook.handle}</span>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-slate-300">
                <span className="font-semibold text-emerald-400">● Open for Paid Orders</span>
                <p className="text-[11px] text-slate-400 mt-0.5">Quick delivery available nationwide.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 SKILL MASTERS. All Rights Reserved.</p>

          <div className="flex items-center gap-6">
            <span>Paid Works &amp; Digital Solutions</span>
            <span className="hidden sm:inline">•</span>
            <span className="text-slate-400">Engineered with modern web standards</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
