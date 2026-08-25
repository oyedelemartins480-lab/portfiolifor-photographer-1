import React from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import { SERVICE_PACKAGES } from '../data/photographyData';
import { ServicePackage } from '../types';

interface ServicesSectionProps {
  onSelectPackage: (pkg: ServicePackage) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectPackage }) => {
  return (
    <section id="investment" className="relative py-28 md:py-36 bg-[#0c0c0c] text-[#f5f5f0] border-t border-white/5 overflow-hidden">
      {/* Background outline typography watermark */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-[130px] sm:text-[200px] lg:text-[260px] font-serif font-bold outline-text opacity-10 leading-none select-none pointer-events-none tracking-tighter whitespace-nowrap">
        STUDIO RATES
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <div className="inline-flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-[#d4a24e]/60" />
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#d4a24e] font-sans font-bold">
              05 / Investment & Offerings
            </span>
            <div className="h-px w-12 bg-[#d4a24e]/60" />
          </div>
          <h2 className="font-serif text-5xl sm:text-6xl text-[#f5f5f0] font-normal tracking-tight mb-6">
            Commissions & Packages
          </h2>
          <p className="text-xs sm:text-sm text-[#f5f5f0]/60 font-sans tracking-wider leading-relaxed">
            Every commission is approached as a bespoke artistic creation. Transparent pricing with
            meticulous preparation, medium-format capture, and archival color grading included.
          </p>
        </div>

        {/* 3 Package Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {SERVICE_PACKAGES.map((pkg, idx) => {
            const isPopular = pkg.popular;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`relative flex flex-col justify-between p-8 sm:p-10 rounded-sm transition-all duration-300 ${
                  isPopular
                    ? 'glass-card border-2 border-[#d4a24e] shadow-2xl shadow-[#d4a24e]/10'
                    : 'glass-card border border-white/10 hover:border-[#d4a24e]/40'
                }`}
              >
                {/* Popular Highlight Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#d4a24e] text-[#0a0a0a] px-4 py-1 rounded-xs text-[9px] uppercase font-sans font-bold tracking-[0.3em] shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 fill-[#0a0a0a]" />
                    <span>Most Requested</span>
                  </div>
                )}

                <div>
                  {/* Category Pill */}
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4a24e] font-sans font-bold block mb-3">
                    {pkg.categoryTag}
                  </span>

                  {/* Title & Price */}
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#f5f5f0] font-normal mb-4 tracking-tight">
                    {pkg.name}
                  </h3>

                  <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-white/10">
                    <span className="font-serif text-4xl sm:text-5xl text-[#f5f5f0] font-normal">
                      {pkg.price}
                    </span>
                    <span className="text-xs text-[#f5f5f0]/40 font-sans tracking-widest uppercase">
                      / session
                    </span>
                  </div>

                  <p className="text-xs text-[#f5f5f0]/70 font-sans leading-relaxed mb-6 font-light">
                    {pkg.description}
                  </p>

                  {/* Duration & Deliverables Highlights */}
                  <div className="space-y-2.5 mb-8 p-4 rounded-sm bg-black/40 border border-white/5 text-xs font-sans">
                    <div className="flex items-center gap-2 text-[#f5f5f0]/80">
                      <Clock className="w-3.5 h-3.5 text-[#d4a24e]" />
                      <span>{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#f5f5f0]/80">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#d4a24e]" />
                      <span>{pkg.deliverables}</span>
                    </div>
                  </div>

                  {/* Inclusions List */}
                  <div className="space-y-3 mb-10">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#f5f5f0]/40 font-sans font-bold block mb-2">
                      Package Inclusions:
                    </span>
                    {pkg.inclusions.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-[#f5f5f0]/80 font-sans leading-snug">
                        <Check className="w-3.5 h-3.5 text-[#d4a24e] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Inquire Button */}
                <div>
                  <button
                    onClick={() => onSelectPackage(pkg)}
                    className={`w-full py-3.5 rounded-sm text-xs uppercase tracking-[0.25em] font-sans font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                      isPopular
                        ? 'bg-[#d4a24e] hover:bg-[#e5b35f] text-[#0a0a0a] shadow-lg'
                        : 'border border-[#d4a24e]/50 hover:border-[#d4a24e] bg-[#d4a24e]/10 hover:bg-[#d4a24e] text-[#f5f5f0] hover:text-[#0a0a0a]'
                    }`}
                  >
                    <span>Inquire for Date</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Custom Commissions Note */}
        <div className="mt-16 text-center text-xs text-[#f5f5f0]/50 font-sans tracking-wide">
          <span>Need a customized editorial campaign or multi-day international expedition? </span>
          <a
            href="#contact"
            className="text-[#d4a24e] underline hover:text-[#e5b35f] ml-1 transition-colors font-medium"
          >
            Request a bespoke creative proposal →
          </a>
        </div>
      </div>
    </section>
  );
};
