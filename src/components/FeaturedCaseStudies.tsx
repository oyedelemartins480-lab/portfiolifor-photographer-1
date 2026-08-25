import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, MapPin, Calendar, Quote, ChevronRight, Sparkles } from 'lucide-react';
import { FEATURED_CASE_STUDIES } from '../data/photographyData';
import { CaseStudy } from '../types';

interface FeaturedCaseStudiesProps {
  onInquireStory: (caseStudyTitle: string) => void;
}

export const FeaturedCaseStudies: React.FC<FeaturedCaseStudiesProps> = ({ onInquireStory }) => {
  const [activeStoryModal, setActiveStoryModal] = useState<CaseStudy | null>(null);

  return (
    <section id="stories" className="relative py-28 md:py-36 bg-[#0c0c0c] text-[#f5f5f0] border-t border-white/5 overflow-hidden">
      {/* Background outline typography watermark */}
      <div className="absolute top-12 right-0 text-[130px] sm:text-[200px] lg:text-[260px] font-serif font-bold outline-text opacity-15 leading-none select-none pointer-events-none tracking-tighter">
        STORIES
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#d4a24e] font-sans font-bold">
                03 / Signature Narratives
              </span>
              <div className="h-px w-20 bg-[#d4a24e]/60" />
            </div>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl text-[#f5f5f0] font-normal tracking-tight">
              Featured Case Studies
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#f5f5f0]/60 max-w-md font-sans tracking-wider leading-relaxed">
            In-depth visual explorations tracing the intersection between dramatic atmospheric light,
            fine art medium format captures, and bespoke creative direction.
          </p>
        </div>

        {/* Case Studies List */}
        <div className="space-y-32">
          {FEATURED_CASE_STUDIES.map((study, idx) => {
            const isReversed = idx % 2 !== 0;

            return (
              <motion.div
                key={study.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.9 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
              >
                {/* Hero Showcase Photo */}
                <div
                  className={`lg:col-span-7 relative ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative group overflow-hidden rounded-sm bg-[#141414] border border-white/10">
                    {/* Main Image */}
                    <div className="aspect-[16/11] overflow-hidden">
                      <img
                        src={study.heroImage}
                        alt={study.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 filter contrast-110 brightness-95"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />

                    {/* Badge Overlay */}
                    <div className="absolute top-6 left-6 flex items-center gap-3">
                      <span className="text-[10px] uppercase tracking-[0.3em] font-sans font-bold text-[#f5f5f0] glass-card px-3.5 py-1.5 rounded-sm">
                        {study.category}
                      </span>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-xs text-[#f5f5f0]/80 font-sans">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#d4a24e]" />
                        <span className="tracking-wider">{study.location}</span>
                      </div>
                      <span className="font-serif italic text-sm text-[#f5f5f0]">{study.client}</span>
                    </div>
                  </div>

                  {/* Secondary Image Thumbnails Grid */}
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    {study.galleryImages.map((img, imgIdx) => (
                      <div
                        key={imgIdx}
                        className="aspect-[4/3] overflow-hidden rounded-sm border border-white/10 group/thumb relative"
                      >
                        <img
                          src={img.url}
                          alt={img.caption}
                          className="w-full h-full object-cover group-hover/thumb:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/30 group-hover/thumb:bg-black/10 transition-colors" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Case Study Story Content */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    isReversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[#d4a24e] font-sans font-semibold">
                      <span>Case Study 0{idx + 1}</span>
                      <span>•</span>
                      <span>{study.year}</span>
                    </div>

                    <h3 className="font-serif text-4xl sm:text-5xl text-[#f5f5f0] font-normal leading-tight tracking-tight">
                      {study.title}
                    </h3>

                    <p className="text-base font-serif italic text-[#f5f5f0]/80">
                      "{study.subtitle}"
                    </p>

                    <p className="text-xs sm:text-sm text-[#f5f5f0]/80 font-sans leading-relaxed font-light">
                      {study.summary}
                    </p>

                    {/* Pull Quote Box */}
                    <div className="p-6 rounded-sm glass-card border-l-2 border-[#d4a24e] relative">
                      <Quote className="w-6 h-6 text-[#d4a24e]/30 absolute top-4 right-4" />
                      <p className="font-serif italic text-sm text-[#f5f5f0]/90 leading-relaxed mb-3">
                        "{study.quote.text}"
                      </p>
                      <p className="text-[10px] font-sans uppercase tracking-widest text-[#d4a24e] font-bold">
                        {study.quote.author} <span className="text-[#f5f5f0]/40 font-normal">/ {study.quote.title}</span>
                      </p>
                    </div>

                    {/* Technical Equipment Breakdown */}
                    <div className="pt-4 border-t border-white/10 space-y-2 text-xs font-sans text-[#f5f5f0]/60">
                      <div className="flex items-center gap-2">
                        <Camera className="w-3.5 h-3.5 text-[#d4a24e]" />
                        <span className="font-medium text-[#f5f5f0]/80">Camera:</span>
                        <span>{study.cameraSpecs.body}</span>
                      </div>
                      <div className="text-[11px] text-[#f5f5f0]/50 pl-5">
                        Lenses: {study.cameraSpecs.lenses.join(', ')}
                      </div>
                    </div>
                  </div>

                  {/* Trigger Action */}
                  <div className="pt-8">
                    <button
                      onClick={() => onInquireStory(study.title)}
                      className="inline-flex items-center gap-3 px-6 py-3 rounded-sm border border-[#d4a24e] bg-[#d4a24e]/10 hover:bg-[#d4a24e] text-[#f5f5f0] hover:text-[#0a0a0a] text-xs uppercase tracking-[0.2em] font-sans font-bold transition-all duration-300 cursor-pointer group shadow-lg"
                    >
                      <span>Inquire About Similar Direction</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
