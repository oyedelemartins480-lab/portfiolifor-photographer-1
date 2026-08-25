import React, { useState, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { GallerySection } from './components/GallerySection';
import { FeaturedCaseStudies } from './components/FeaturedCaseStudies';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ServicePackage } from './types';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('Editorial & Brand Narrative');

  const scrollToContact = (packageName?: string) => {
    if (packageName) {
      setSelectedService(packageName);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToGallery = () => {
    const galleryEl = document.getElementById('gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPackage = (pkg: ServicePackage) => {
    scrollToContact(pkg.name);
  };

  const handleInquireStory = (caseStudyTitle: string) => {
    scrollToContact(`Case Study Inquiry: ${caseStudyTitle}`);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f5f0] selection:bg-[#d4a24e]/30 selection:text-[#f5f5f0] font-sans relative">
      {/* Subtle Analog Film Grain Overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.025] mix-blend-screen"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Sticky Navigation Bar */}
      <Navbar onOpenContact={() => scrollToContact()} />

      {/* Hero Section */}
      <Hero
        onExploreClick={scrollToGallery}
        onInquireClick={() => scrollToContact()}
      />

      {/* Biography & Vision */}
      <AboutSection />

      {/* Portfolio Gallery */}
      <GallerySection />

      {/* Signature Case Studies */}
      <FeaturedCaseStudies onInquireStory={handleInquireStory} />

      {/* Client Testimonials */}
      <TestimonialsSection />

      {/* Pricing / Investment Packages */}
      <ServicesSection onSelectPackage={handleSelectPackage} />

      {/* Contact & Inquiries */}
      <ContactSection initialService={selectedService} />

      {/* Editorial Footer */}
      <Footer />
    </div>
  );
}
