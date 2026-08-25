import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Sparkles, MapPin, ArrowUpRight } from 'lucide-react';
import { PHOTOGRAPHER_INFO } from '../data/photographyData';

interface HeroProps {
  onExploreClick: () => void;
  onInquireClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onInquireClick }) => {
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 800], [0, 180]);
  const opacityParallax = useTransform(scrollY, [0, 500], [1, 0.2]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Huge Outline Watermark in Background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[140px] sm:text-[220px] lg:text-[280px] font-serif font-bold outline-text leading-none select-none pointer-events-none opacity-20 z-[1] whitespace-nowrap tracking-tighter">
        VANCE
      </div>

      {/* Background Image with subtle Parallax and Vignette */}
      <motion.div
        style={{ y: yParallax }}
        className="absolute inset-0 z-0 scale-105"
      >
        <img
          src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=85&w=2000"
          alt="Cinematic Photography Hero Background"
          className="w-full h-full object-cover object-center brightness-60 contrast-110 filter saturate-75"
        />
        {/* Cinematic gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-black/70" />
        <div className="absolute inset-0 bg-radial from-transparent via-[#0a0a0a]/50 to-[#0a0a0a]/95" />
      </motion.div>

      {/* Hero Content Container */}
      <motion.div
        style={{ opacity: opacityParallax }}
        className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center flex flex-col items-center pt-28 pb-16"
      >
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass-card px-5 py-2 rounded-sm text-[10px] uppercase tracking-[0.35em] text-[#f5f5f0] mb-6 flex items-center gap-3"
        >
          <div className="w-2 h-2 rounded-full bg-[#d4a24e] animate-pulse" />
          <span className="font-sans font-semibold tracking-[0.3em]">{PHOTOGRAPHER_INFO.status}</span>
        </motion.div>

        {/* Main Name Heading with dramatic leading & typography */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-col items-center mb-6"
        >
          <h1 className="font-serif text-6xl sm:text-8xl md:text-9xl lg:text-[130px] text-[#f5f5f0] tracking-tighter uppercase font-normal leading-[0.85] select-none text-center">
            Aurelia<br />
            <span className="italic font-light text-[#f5f5f0]/95">Vance</span>
          </h1>
          <p className="text-[#d4a24e] text-xs sm:text-sm uppercase tracking-[0.4em] font-semibold mt-5">
            Cinematic Vision & Fine Art Direction
          </p>
          <div className="w-20 h-px bg-[#d4a24e] mt-3" />
        </motion.div>

        {/* Short Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="font-serif italic text-lg sm:text-2xl text-[#f5f5f0]/85 font-light max-w-xl mx-auto mb-4 tracking-wide leading-relaxed"
        >
          "{PHOTOGRAPHER_INFO.tagline}"
        </motion.p>

        {/* Subtitle / Discipline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-[11px] sm:text-xs text-[#f5f5f0]/60 uppercase tracking-[0.3em] font-sans max-w-lg mb-10 leading-relaxed"
        >
          {PHOTOGRAPHER_INFO.subtitle}
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 w-full sm:w-auto"
        >
          <button
            id="hero-explore-works-btn"
            onClick={onExploreClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-sm bg-[#d4a24e] hover:bg-[#e5b35f] text-[#0a0a0a] text-xs uppercase tracking-[0.25em] font-bold transition-all duration-300 shadow-xl cursor-pointer"
          >
            Explore Portfolio
          </button>
          <button
            id="hero-book-session-btn"
            onClick={onInquireClick}
            className="w-full sm:w-auto px-8 py-3.5 rounded-sm glass-card hover:border-[#d4a24e] text-[#f5f5f0] text-xs uppercase tracking-[0.25em] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 group"
          >
            <span>Commission Studio</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </motion.div>

        {/* Location Footer Bar within Hero */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-16 flex items-center justify-center gap-6 text-[10px] uppercase tracking-[0.3em] text-[#f5f5f0]/50 font-sans"
        >
          <div className="flex items-center gap-2">
            <MapPin className="w-3 h-3 text-[#d4a24e]" />
            <span>Paris · Zurich · New York</span>
          </div>
          <span className="hidden sm:inline opacity-30">•</span>
          <span className="hidden sm:inline">Medium Format & 35mm Prime</span>
        </motion.div>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer group"
        onClick={onExploreClick}
      >
        <span className="text-[9px] uppercase tracking-[0.35em] text-[#f5f5f0]/50 group-hover:text-[#d4a24e] transition-colors font-sans">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-[#d4a24e] to-transparent animate-bounce" />
      </motion.div>
    </section>
  );
};
