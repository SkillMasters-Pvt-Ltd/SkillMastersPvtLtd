import React, { useState } from 'react';
import Navbar from './components/layout/Navbar';
import ScrollProgress from './components/layout/ScrollProgress';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import StudentOffer from './components/sections/StudentOffer';
import About from './components/sections/About';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Projects from './components/sections/Projects';
import HowItWorks from './components/sections/HowItWorks';
import FinalCTA from './components/sections/FinalCTA';
import Contact from './components/sections/Contact';
import Footer from './components/layout/Footer';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';
import BackToTop from './components/common/BackToTop';
import Toast from './components/common/Toast';

export function App() {
  const [selectedServiceForContact, setSelectedServiceForContact] = useState('');
  const [discountCodeForContact, setDiscountCodeForContact] = useState('');
  const [toast, setToast] = useState(null);

  const showToast = ({ type = 'info', title, message }) => {
    setToast({ type, title, message });
    setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  const handleSelectService = (serviceName) => {
    setSelectedServiceForContact(serviceName);
    showToast({
      type: 'info',
      title: 'Service Selected',
      message: `Selected "${serviceName}". Complete your details below to request quote.`
    });
  };

  const handleClaimDiscount = (code) => {
    setDiscountCodeForContact(code);
    showToast({
      type: 'success',
      title: '🎉 30% Student Discount Applied!',
      message: `Promo code "${code}" added to your form. Submit to claim your discount.`
    });
  };

  return (
    <div className="relative min-h-screen bg-dark-950 text-slate-100 selection:bg-purple-600/30 selection:text-cyan-300">
      {/* Scroll Progress Bar at top */}
      <ScrollProgress />

      {/* Sticky Header Navbar */}
      <Navbar />

      {/* Main Page Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Services Section ("WHAT WE DO" - 8 cards) */}
        <Services onSelectService={handleSelectService} />

        {/* 3. Student Offer Section ("30% OFF FOR STUDENTS!!!") */}
        <StudentOffer onClaimDiscount={handleClaimDiscount} />

        {/* 4. About Section ("ABOUT SKILL MASTERS") */}
        <About />

        {/* 5. Why Choose Us Section ("WHY SKILL MASTERS?" - 4 cards) */}
        <WhyChooseUs />

        {/* 6. Projects / Portfolio Section ("OUR WORK" - Filterable) */}
        <Projects onSelectProject={handleSelectService} />

        {/* 7. How It Works (4-step timeline) */}
        <HowItWorks />

        {/* 8. Final Call to Action ("HAVE A PROJECT IN MIND?") */}
        <FinalCTA />

        {/* 9. Contact Section ("LET'S WORK TOGETHER" - Form & Info) */}
        <Contact
          prefilledService={selectedServiceForContact}
          prefilledDiscountCode={discountCodeForContact}
          onShowToast={showToast}
        />
      </main>

      {/* Footer */}
      <Footer onSelectService={handleSelectService} />

      {/* Floating Global Widgets */}
      <FloatingWhatsApp />
      <BackToTop />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

export default App;
