import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight, Star, CheckCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data/photographyData';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="words" className="relative py-28 md:py-36 bg-[#0a0a0a] text-[#f5f5f0] overflow-hidden">
      {/* Background outline typography watermark */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-[140px] sm:text-[220px] lg:text-[280px] font-serif font-bold outline-text opacity-10 leading-none select-none pointer-events-none tracking-tighter">
        PRAISE
      </div>

      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4a24e]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#d4a24e]/60" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#d4a24e] font-sans font-bold">
              04 / Client Words & Praise
            </span>
            <div className="h-px w-12 bg-[#d4a24e]/60" />
          </div>
          <h2 className="font-serif text-5xl sm:text-6xl text-[#f5f5f0] font-normal tracking-tight">
            Reflections
          </h2>
        </div>

        {/* Testimonial Carousel Card */}
        <div className="relative glass-card border border-white/10 rounded-sm p-8 sm:p-12 md:p-16 shadow-2xl">
          <Quote className="w-16 h-16 text-[#d4a24e]/15 absolute top-8 left-8 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="relative z-10 flex flex-col items-center text-center space-y-8"
            >
              {/* Star Rating */}
              <div className="flex items-center gap-1.5 text-[#d4a24e]">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#d4a24e]" />
                ))}
              </div>

              {/* Main Quote */}
              <blockquote className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-[#f5f5f0] leading-relaxed font-light max-w-3xl">
                "{current.quote}"
              </blockquote>

              {/* Client Info with Avatar */}
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-white/10">
                <div className="w-14 h-14 rounded-sm overflow-hidden border border-[#d4a24e]">
                  <img
                    src={current.avatar}
                    alt={current.clientName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <h4 className="font-serif text-2xl text-[#f5f5f0] font-normal">
                    {current.clientName}
                  </h4>
                  <p className="text-[10px] text-[#d4a24e] font-sans uppercase tracking-[0.25em] font-bold">
                    {current.role} · <span className="text-[#f5f5f0]/60">{current.companyOrOccasion}</span>
                  </p>
                  <p className="text-[10px] text-[#f5f5f0]/40 font-sans tracking-widest uppercase mt-0.5">
                    {current.location}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/10">
            {/* Pagination Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1 rounded-sm transition-all duration-300 cursor-pointer ${
                    idx === currentIndex
                      ? 'w-10 bg-[#d4a24e]'
                      : 'w-3 bg-white/20 hover:bg-white/40'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            {/* Prev / Next Arrows */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="p-3 rounded-sm border border-white/15 hover:border-[#d4a24e] hover:text-[#d4a24e] text-[#f5f5f0] transition-colors cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-3 rounded-sm border border-white/15 hover:border-[#d4a24e] hover:text-[#d4a24e] text-[#f5f5f0] transition-colors cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
