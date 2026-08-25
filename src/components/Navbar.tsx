import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ArrowUpRight, Camera } from 'lucide-react';
import { PHOTOGRAPHER_INFO } from '../data/photographyData';

interface NavbarProps {
  onOpenContact: (prefillPackage?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Check current visible section
      const sections = ['hero', 'about', 'gallery', 'stories', 'words', 'investment', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Works', href: '#gallery' },
    { label: 'About', href: '#about' },
    { label: 'Stories', href: '#stories' },
    { label: 'Words', href: '#words' },
    { label: 'Investment', href: '#investment' },
    { label: 'Contact', href: '#contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        id="main-navbar"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0a0a0a]/85 backdrop-blur-md py-4 border-b border-white/10 shadow-2xl'
            : 'bg-gradient-to-b from-black/80 via-black/30 to-transparent py-6 md:py-8'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Monogram */}
          <a
            href="#hero"
            onClick={(e) => scrollToSection(e, '#hero')}
            className="group flex items-center gap-3"
            id="nav-logo"
          >
            <div className="w-10 h-10 rounded-sm border border-[#d4a24e] glass-card group-hover:border-[#d4a24e] flex items-center justify-center text-xs font-serif tracking-widest text-[#d4a24e] transition-colors duration-300">
              {PHOTOGRAPHER_INFO.monogram}
            </div>
            <div>
              <span className="font-serif tracking-[0.25em] text-sm md:text-base text-[#f5f5f0] group-hover:text-[#d4a24e] transition-colors uppercase font-medium block">
                {PHOTOGRAPHER_INFO.name}
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#f5f5f0]/50 uppercase font-sans block font-semibold">
                Photography Atelier
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.25em] text-[#f5f5f0]/70 font-sans font-bold">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className={`relative py-1 transition-colors hover:text-[#d4a24e] ${
                  activeSection === link.href.replace('#', '') ? 'text-[#d4a24e] font-bold' : ''
                }`}
              >
                {link.label}
                {activeSection === link.href.replace('#', '') && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#d4a24e]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button
              id="nav-inquire-btn"
              onClick={() => onOpenContact()}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2 rounded-sm border border-[#d4a24e] bg-[#d4a24e]/10 hover:bg-[#d4a24e] text-[#f5f5f0] hover:text-[#0a0a0a] text-xs font-sans uppercase tracking-[0.2em] font-bold transition-all duration-300 group cursor-pointer shadow-lg"
            >
              <span>Inquire</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#f5f5f0] hover:text-[#d4a24e] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-[#0a0a0a]/95 backdrop-blur-xl lg:hidden flex flex-col justify-between pt-28 pb-12 px-8"
          >
            <div className="flex flex-col space-y-6 text-center">
              <span className="text-xs uppercase tracking-[0.3em] text-[#d4a24e] font-sans">
                Navigation
              </span>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className="font-serif text-3xl text-[#f5f5f0] hover:text-[#d4a24e] transition-colors py-2"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex flex-col items-center space-y-6">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact();
                }}
                className="w-full max-w-xs py-3.5 rounded-full bg-[#d4a24e] text-[#0a0a0a] font-sans text-xs uppercase tracking-[0.2em] font-semibold text-center hover:bg-[#e5b35f] transition-colors"
              >
                Inquire For Commissions
              </button>

              <div className="flex items-center gap-6 text-xs text-[#f5f5f0]/50 uppercase tracking-widest font-sans">
                <span>Paris</span>
                <span>•</span>
                <span>Zurich</span>
                <span>•</span>
                <span>New York</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
