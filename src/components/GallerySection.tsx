import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, MapPin, Eye, ArrowUpRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/photographyData';
import { Category, GalleryItem } from '../types';
import { LightboxModal } from './LightboxModal';

const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'portraits', label: 'Portraits' },
  { id: 'weddings', label: 'Weddings' },
  { id: 'landscapes', label: 'Landscapes' },
  { id: 'architecture', label: 'Architecture' },
];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleOpenLightbox = (item: GalleryItem) => {
    const index = filteredItems.findIndex((i) => i.id === item.id);
    if (index !== -1) {
      setSelectedPhotoIndex(index);
    }
  };

  return (
    <section id="gallery" className="relative py-28 md:py-36 bg-[#0a0a0a] text-[#f5f5f0] overflow-hidden">
      {/* Background outline typography watermark */}
      <div className="absolute top-10 left-0 text-[130px] sm:text-[200px] lg:text-[260px] font-serif font-bold outline-text opacity-15 leading-none select-none pointer-events-none tracking-tighter">
        ARCHIVE
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#d4a24e] font-sans font-bold">
                02 / Portfolio & Gallery
              </span>
              <div className="h-px w-20 bg-[#d4a24e]/60" />
            </div>
            <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl text-[#f5f5f0] font-normal tracking-tight">
              Selected Works
            </h2>
          </div>

          <p className="text-xs sm:text-sm text-[#f5f5f0]/60 max-w-md font-sans tracking-wider leading-relaxed">
            A curated compendium of editorial commissions, fine art studies, and timeless celebrations.
            Click any photograph to view high-resolution technical specifications.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 pb-8 mb-12 border-b border-white/10">
          {CATEGORIES.map((tab) => {
            const count =
              tab.id === 'all'
                ? GALLERY_ITEMS.length
                : GALLERY_ITEMS.filter((i) => i.category === tab.id).length;
            const isActive = activeCategory === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`relative px-5 py-2.5 rounded-sm text-xs uppercase tracking-[0.2em] font-sans transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-[#d4a24e] text-[#0a0a0a] font-bold shadow-lg'
                    : 'glass-card text-[#f5f5f0]/70 hover:text-[#f5f5f0] hover:border-white/20'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-xs ${
                    isActive ? 'bg-[#0a0a0a]/20 text-[#0a0a0a] font-bold' : 'bg-white/10 text-[#f5f5f0]/50'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence>
            {filteredItems.map((item, idx) => {
              const isWide = item.aspect === 'wide';

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  key={item.id}
                  onClick={() => handleOpenLightbox(item)}
                  className={`group relative overflow-hidden bg-[#121212] cursor-pointer rounded-xs border border-white/10 hover:border-[#d4a24e]/60 transition-all duration-500 ${
                    isWide ? 'md:col-span-2 aspect-[16/10]' : 'aspect-[4/5]'
                  }`}
                >
                  {/* Image with hover zoom */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out brightness-90 group-hover:brightness-100"
                    loading="lazy"
                  />

                  {/* Dark Vignette Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent opacity-65 group-hover:opacity-90 transition-opacity duration-400" />

                  {/* Top Category Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="text-[9px] uppercase tracking-[0.3em] font-sans font-bold text-[#f5f5f0] glass-card px-3 py-1 rounded-sm">
                      {item.categoryLabel}
                    </span>
                  </div>

                  {/* Hover "View" Floating Indicator */}
                  <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-sm bg-[#d4a24e] text-[#0a0a0a] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:scale-100 scale-75 transition-all duration-300 shadow-xl font-bold">
                    <Eye className="w-4 h-4" />
                  </div>

                  {/* Bottom Caption Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-[#d4a24e] font-sans font-semibold mb-1.5">
                      <MapPin className="w-3 h-3" />
                      <span>{item.location}</span>
                      <span>•</span>
                      <span>{item.year}</span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-3xl text-[#f5f5f0] group-hover:text-white transition-colors mb-2 font-normal leading-snug">
                      {item.title}
                    </h3>

                    {/* Camera spec detail reveal on hover */}
                    <div className="flex items-center justify-between text-xs text-[#f5f5f0]/70 font-sans border-t border-white/15 pt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="flex items-center gap-1.5">
                        <Camera className="w-3.5 h-3.5 text-[#d4a24e]" />
                        {item.camera}
                      </span>
                      <span className="text-[#d4a24e] flex items-center gap-1 group-hover:underline uppercase tracking-wider text-[11px] font-semibold">
                        View Study <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhotoIndex !== null && (
        <LightboxModal
          items={filteredItems}
          currentIndex={selectedPhotoIndex}
          isOpen={selectedPhotoIndex !== null}
          onClose={() => setSelectedPhotoIndex(null)}
          onSelectIndex={(index) => setSelectedPhotoIndex(index)}
        />
      )}
    </section>
  );
};
