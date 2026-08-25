import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Info,
  Camera,
  MapPin,
  Calendar,
  Layers,
  Sparkles,
} from 'lucide-react';
import { GalleryItem } from '../types';

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  currentIndex,
  isOpen,
  onClose,
  onSelectIndex,
}) => {
  const [showInfo, setShowInfo] = useState(true);
  const [isZoomed, setIsZoomed] = useState(false);

  const currentItem = items[currentIndex];

  const handlePrev = () => {
    setIsZoomed(false);
    onSelectIndex((currentIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setIsZoomed(false);
    onSelectIndex((currentIndex + 1) % items.length);
  };

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'i' || e.key === 'I') setShowInfo((prev) => !prev);
      if (e.key === 'z' || e.key === 'Z') setIsZoomed((prev) => !prev);
    };

    window.addEventListener('keydown', handleKeyDown);
    // Prevent body scrolling
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, currentIndex, items.length]);

  if (!isOpen || !currentItem) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-xl flex flex-col justify-between select-none"
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 z-20 bg-black/40">
          <div className="flex items-center gap-4">
            <span className="text-xs uppercase tracking-[0.25em] text-[#d4a24e] font-sans font-medium">
              {currentItem.categoryLabel}
            </span>
            <span className="text-white/20">•</span>
            <span className="text-xs text-[#f5f5f0]/60 font-sans tracking-widest">
              {String(currentIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {/* Toggle Info Button */}
            <button
              onClick={() => setShowInfo(!showInfo)}
              className={`p-2 rounded-full border transition-colors cursor-pointer ${
                showInfo
                  ? 'border-[#d4a24e] text-[#d4a24e] bg-[#d4a24e]/10'
                  : 'border-white/20 text-[#f5f5f0]/70 hover:text-white'
              }`}
              title="Toggle Details (I)"
            >
              <Info className="w-4 h-4" />
            </button>

            {/* Toggle Zoom Button */}
            <button
              onClick={() => setIsZoomed(!isZoomed)}
              className={`p-2 rounded-full border transition-colors cursor-pointer ${
                isZoomed
                  ? 'border-[#d4a24e] text-[#d4a24e] bg-[#d4a24e]/10'
                  : 'border-white/20 text-[#f5f5f0]/70 hover:text-white'
              }`}
              title="Toggle Zoom (Z)"
            >
              {isZoomed ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Close Lightbox */}
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-white/20 hover:border-[#d4a24e] hover:text-[#d4a24e] text-[#f5f5f0] transition-colors cursor-pointer"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Stage View */}
        <div className="relative flex-1 flex items-center justify-center p-4 md:p-8 overflow-hidden">
          {/* Previous Image Button */}
          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/60 hover:bg-[#d4a24e] border border-white/20 hover:border-[#d4a24e] text-[#f5f5f0] hover:text-[#0a0a0a] transition-all duration-300 shadow-xl cursor-pointer"
            aria-label="Previous photograph"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Image Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/60 hover:bg-[#d4a24e] border border-white/20 hover:border-[#d4a24e] text-[#f5f5f0] hover:text-[#0a0a0a] transition-all duration-300 shadow-xl cursor-pointer"
            aria-label="Next photograph"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Active Image with transition */}
          <div className="relative max-w-full max-h-[75vh] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: isZoomed ? 1.25 : 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className={`relative transition-transform duration-300 ${
                  isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                }`}
                onClick={() => setIsZoomed(!isZoomed)}
              >
                <img
                  src={currentItem.imageUrl}
                  alt={currentItem.title}
                  className="max-h-[70vh] max-w-[85vw] object-contain shadow-2xl rounded-sm"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Floating Details Drawer / Overlay */}
          <AnimatePresence>
            {showInfo && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-6 left-6 right-6 md:left-auto md:right-8 md:max-w-md bg-black/85 backdrop-blur-md border border-white/15 p-6 rounded-md shadow-2xl z-20 text-[#f5f5f0]"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="font-serif text-2xl text-[#f5f5f0] font-light leading-snug">
                    {currentItem.title}
                  </h3>
                  <span className="text-[11px] font-sans uppercase tracking-widest text-[#d4a24e] border border-[#d4a24e]/30 px-2 py-0.5 rounded">
                    {currentItem.year}
                  </span>
                </div>

                {currentItem.client && (
                  <p className="text-xs font-sans uppercase tracking-wider text-[#f5f5f0]/50 mb-3">
                    Commission for <span className="text-[#f5f5f0]/80">{currentItem.client}</span>
                  </p>
                )}

                <p className="text-xs text-[#f5f5f0]/80 font-sans leading-relaxed mb-4">
                  {currentItem.story}
                </p>

                {/* Camera / Technical Specs */}
                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[#f5f5f0]/60 font-sans">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#d4a24e]" />
                    <span>{currentItem.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-[#d4a24e]" />
                    <span>{currentItem.camera} · {currentItem.lens}</span>
                  </div>
                  {currentItem.settings && (
                    <div className="text-[#f5f5f0]/40">
                      {currentItem.settings}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Thumbnail Strip */}
        <div className="px-6 py-3 border-t border-white/10 bg-black/60 overflow-x-auto flex items-center justify-center gap-3">
          {items.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setIsZoomed(false);
                onSelectIndex(idx);
              }}
              className={`relative flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-xs overflow-hidden border transition-all cursor-pointer ${
                idx === currentIndex
                  ? 'border-[#d4a24e] scale-105 opacity-100 ring-2 ring-[#d4a24e]/40'
                  : 'border-white/10 opacity-40 hover:opacity-80'
              }`}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
