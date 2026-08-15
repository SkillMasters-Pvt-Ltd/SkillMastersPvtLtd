import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Send,
  Phone,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Clock,
  ShieldCheck,
  Tag
} from 'lucide-react';
import { InstagramIcon, FacebookIcon } from '../common/SocialIcons';
import SectionTitle from '../common/SectionTitle';
import GlassCard from '../common/GlassCard';
import Button from '../common/Button';
import { siteConfig } from '../../config/siteConfig';

const serviceOptions = [
  "Freelancing",
  "College Project",
  "MERN / Full Stack",
  "AI Project",
  "MS Office",
  "UI/UX Design",
  "Poster Design",
  "Promo Video",
  "Video Editing",
  "Other"
];

export const Contact = ({ prefilledService, prefilledDiscountCode, onShowToast }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'College Project',
    discountCode: '',
    details: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedRef, setSubmittedRef] = useState('');

  // Update when prefilled service or discount changes
  useEffect(() => {
    if (prefilledService) {
      // Find closest match or custom
      const matched = serviceOptions.find((opt) =>
        prefilledService.toLowerCase().includes(opt.toLowerCase()) ||
        opt.toLowerCase().includes(prefilledService.toLowerCase())
      );
      setFormData((prev) => ({
        ...prev,
        service: matched || prev.service,
        details: prev.details || `I would like to inquire about ${prefilledService}.`,
      }));
    }
  }, [prefilledService]);

  useEffect(() => {
    if (prefilledDiscountCode) {
      setFormData((prev) => ({
        ...prev,
        discountCode: prefilledDiscountCode,
      }));
    }
  }, [prefilledDiscountCode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your full name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email format.';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide your phone number.';
    } else if (formData.phone.trim().length < 7) {
      newErrors.phone = 'Please enter a valid phone number with country code.';
    }
    if (!formData.details.trim()) {
      newErrors.details = 'Please briefly describe your requirements or topic.';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (onShowToast) {
        onShowToast({
          type: 'error',
          title: 'Validation Error',
          message: 'Please complete all required fields before sending.'
        });
      }
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable enquiry dispatch
    setTimeout(() => {
      const refCode = `SM-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedRef(refCode);
      setIsSubmitting(false);
      setIsSubmitted(true);

      if (onShowToast) {
        onShowToast({
          type: 'success',
          title: 'Enquiry Received!',
          message: `Your reference code is ${refCode}. We will contact you within 2 hours.`
        });
      }
    }, 1200);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: 'College Project',
      discountCode: '',
      details: '',
    });
    setErrors({});
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden bg-tech-grid">
      {/* Glow Orbs */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading */}
        <SectionTitle
          badge="Get in Touch"
          title="LET'S WORK"
          highlight="TOGETHER"
          subtitle="Ready to discuss your project or need an instant quote? Reach out to our team."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Official Contact Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-8 rounded-3xl bg-dark-900/80 border border-purple-500/30 backdrop-blur-xl shadow-2xl space-y-6">
              <div>
                <h3 className="text-2xl font-bold font-display text-white mb-2">
                  Contact Information
                </h3>
                <p className="text-sm text-slate-300">
                  Send your enquiry using the form or connect directly with our coordination team.
                </p>
              </div>

              {/* Contact Channels */}
              <div className="space-y-4">
                
                {/* Email */}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/40 hover:bg-white/[0.06] transition-all group"
                >
                  <div className="p-3 rounded-xl bg-purple-500/20 text-purple-400 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase text-slate-400">Official Email</div>
                    <div className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                      {siteConfig.email}
                    </div>
                  </div>
                </a>

                {/* Instagram */}
                <a
                  href={siteConfig.socials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-pink-500/40 hover:bg-white/[0.06] transition-all group"
                >
                  <div className="p-3 rounded-xl bg-pink-500/20 text-pink-400 group-hover:scale-110 transition-transform">
                    <InstagramIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase text-slate-400">Instagram Handle</div>
                    <div className="text-sm font-semibold text-white group-hover:text-pink-300 transition-colors">
                      @{siteConfig.socials.instagram.handle}
                    </div>
                  </div>
                </a>

                {/* Facebook */}
                <a
                  href={siteConfig.socials.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/40 hover:bg-white/[0.06] transition-all group"
                >
                  <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400 group-hover:scale-110 transition-transform">
                    <FacebookIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase text-slate-400">Facebook Page</div>
                    <div className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                      {siteConfig.socials.facebook.handle}
                    </div>
                  </div>
                </a>

              </div>

              {/* Response Promise Card */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/60 to-cyan-950/60 border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase tracking-wider">
                  <Clock className="w-4 h-4" />
                  <span>Rapid Response Time</span>
                </div>
                <p className="text-xs text-slate-300">
                  We reply to all student inquiries and paid project briefs within <strong className="text-white">2 hours</strong> on working days.
                </p>
              </div>

            </div>
          </motion.div>

          {/* Right Column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl bg-dark-900/90 border border-purple-500/30 backdrop-blur-xl shadow-2xl relative overflow-hidden">
              
              {isSubmitted ? (
                /* Success View */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold font-display text-white">
                      Enquiry Submitted Successfully!
                    </h3>
                    <p className="text-slate-300 text-sm max-w-md mx-auto">
                      Thank you for contacting SKILL MASTERS. Our team has received your project details and will get back to you shortly.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-dark-950/80 border border-white/10 max-w-xs mx-auto text-xs font-mono text-cyan-300">
                    Reference ID: <span className="font-bold text-white">{submittedRef}</span>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                    <Button
                      onClick={handleReset}
                      variant="secondary"
                      size="md"
                    >
                      Send Another Message
                    </Button>
                    <Button
                      href={`https://wa.me/${siteConfig.whatsapp.number.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi SKILL MASTERS! I just submitted an enquiry (Ref: ${submittedRef}) regarding ${formData.service}.`)}`}
                      target="_blank"
                      variant="primary"
                      size="md"
                      icon={MessageSquare}
                    >
                      Message on WhatsApp
                    </Button>
                  </div>
                </motion.div>
              ) : (
                /* Form View */
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <h3 className="text-xl font-bold font-display text-white">
                      Project Enquiry Form
                    </h3>
                    <span className="text-xs text-slate-400 font-mono">* Required fields</span>
                  </div>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Rahul Sharma"
                        className={`w-full px-4 py-3 rounded-xl bg-dark-950/80 border text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 transition-all ${
                          errors.name
                            ? 'border-rose-500 focus:ring-rose-500/30'
                            : 'border-white/10 focus:border-cyan-400 focus:ring-cyan-400/20'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-rose-400 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. rahul@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-dark-950/80 border text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 transition-all ${
                          errors.email
                            ? 'border-rose-500 focus:ring-rose-500/30'
                            : 'border-white/10 focus:border-cyan-400 focus:ring-cyan-400/20'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-rose-400 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone & Service Required Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="e.g. +91 98765 43210"
                        className={`w-full px-4 py-3 rounded-xl bg-dark-950/80 border text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 transition-all ${
                          errors.phone
                            ? 'border-rose-500 focus:ring-rose-500/30'
                            : 'border-white/10 focus:border-cyan-400 focus:ring-cyan-400/20'
                        }`}
                      />
                      {errors.phone && (
                        <p className="text-rose-400 text-xs mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                        Service Required *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-dark-950/80 border border-white/10 text-white text-sm focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 cursor-pointer transition-all"
                      >
                        {serviceOptions.map((opt) => (
                          <option key={opt} value={opt} className="bg-dark-900 text-white">
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Promo / Discount Code field */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                      <span>Discount / Referral Code (Optional)</span>
                      {formData.discountCode === 'STUDENT30' && (
                        <span className="text-emerald-400 text-[11px] font-bold flex items-center gap-1">
                          <Tag className="w-3 h-3" /> 30% Student Discount Applied!
                        </span>
                      )}
                    </label>
                    <input
                      type="text"
                      name="discountCode"
                      value={formData.discountCode}
                      onChange={handleChange}
                      placeholder="e.g. STUDENT30"
                      className="w-full px-4 py-2.5 rounded-xl bg-dark-950/80 border border-white/10 text-cyan-300 placeholder-slate-500 font-mono text-sm focus:outline-none focus:border-cyan-400 transition-all"
                    />
                  </div>

                  {/* Project Details */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                      Project Details / Requirements *
                    </label>
                    <textarea
                      rows={4}
                      name="details"
                      value={formData.details}
                      onChange={handleChange}
                      placeholder="Describe your project, technology requirements, deadline, guidelines or any questions..."
                      className={`w-full px-4 py-3 rounded-xl bg-dark-950/80 border text-white placeholder-slate-500 text-sm focus:outline-none focus:ring-2 transition-all resize-none ${
                        errors.details
                          ? 'border-rose-500 focus:ring-rose-500/30'
                          : 'border-white/10 focus:border-cyan-400 focus:ring-cyan-400/20'
                      }`}
                    />
                    {errors.details && (
                      <p className="text-rose-400 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.details}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    icon={Send}
                    className="w-full text-base font-bold shadow-glow-purple"
                  >
                    {isSubmitting ? 'Sending Enquiry...' : 'Send Enquiry'}
                  </Button>
                </form>
              )}

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
