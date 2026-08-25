import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Award, Compass, Eye, Sparkles } from 'lucide-react';
import { PHOTOGRAPHER_INFO } from '../data/photographyData';

// Count-up component for the stats
const AnimatedStatNumber: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 1800; // ms
    const increment = target / (duration / 25);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 25);

    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#f5f5f0] tracking-tight">
      {count}
      <span className="text-[#d4a24e] font-sans text-3xl sm:text-4xl">{suffix}</span>
    </span>
  );
};

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-28 md:py-36 bg-[#0a0a0a] text-[#f5f5f0] overflow-hidden">
      {/* Background outline typography watermark */}
      <div className="absolute top-12 right-0 text-[120px] sm:text-[180px] lg:text-[240px] font-serif font-bold outline-text opacity-15 leading-none select-none pointer-events-none tracking-tighter">
        ATELIER
      </div>

      {/* Background ambient gradient glow */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-[#d4a24e]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-white/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Category Header */}
        <div className="flex items-center gap-4 mb-16 md:mb-20">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#d4a24e] font-sans font-bold">
            01 / Studio & Vision
          </span>
          <div className="h-px w-20 bg-[#d4a24e]/60" />
        </div>

        {/* Grid Layout: Left Portrait & Right Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Portrait & Floating Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative group mx-auto max-w-md lg:max-w-none">
              {/* Decorative framing lines */}
              <div className="absolute -top-3 -left-3 w-12 h-12 border-t-2 border-l-2 border-[#d4a24e] pointer-events-none" />
              <div className="absolute -bottom-3 -right-3 w-12 h-12 border-b-2 border-r-2 border-[#d4a24e] pointer-events-none" />

              {/* Portrait Image Container */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[#141414] border border-white/10">
                <img
                  src={PHOTOGRAPHER_INFO.portraitUrl}
                  alt={PHOTOGRAPHER_INFO.name}
                  className="w-full h-full object-cover object-center grayscale contrast-115 group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                
                {/* Overlay Name on Image */}
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <div>
                    <p className="font-serif text-3xl font-normal text-[#f5f5f0]">{PHOTOGRAPHER_INFO.name}</p>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-[#d4a24e] font-sans font-semibold mt-0.5">
                      Principal Photographer
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-sm glass-card border border-white/20 flex items-center justify-center text-xs text-[#f5f5f0] font-serif">
                    AV
                  </div>
                </div>
              </div>

              {/* Subtle Studio Location Chip */}
              <div className="mt-4 flex items-center justify-between text-[11px] text-[#f5f5f0]/50 tracking-[0.2em] font-sans uppercase px-1">
                <span>Paris & Zurich</span>
                <span>Est. 2014</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio Narrative & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#f5f5f0] leading-tight mb-8 font-light tracking-tight">
                "Light is not merely a tool for illumination, but the silent language that gives voice to memory."
              </h2>

              <div className="space-y-6 text-[#f5f5f0]/80 font-sans text-base md:text-lg leading-relaxed font-light mb-10">
                {PHOTOGRAPHER_INFO.bio.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Artistic Core Pillars with glass cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 pb-10">
                <div className="glass-card p-5 rounded-sm space-y-2 border border-white/10 hover:border-[#d4a24e]/50 transition-colors">
                  <div className="flex items-center gap-2 text-[#d4a24e] text-xs uppercase tracking-[0.2em] font-sans font-semibold">
                    <Eye className="w-4 h-4" />
                    <span>Unstaged</span>
                  </div>
                  <p className="text-xs text-[#f5f5f0]/60 leading-relaxed">
                    Prioritizing unforced human expressions and documentary nuance.
                  </p>
                </div>

                <div className="glass-card p-5 rounded-sm space-y-2 border border-white/10 hover:border-[#d4a24e]/50 transition-colors">
                  <div className="flex items-center gap-2 text-[#d4a24e] text-xs uppercase tracking-[0.2em] font-sans font-semibold">
                    <Compass className="w-4 h-4" />
                    <span>Atmosphere</span>
                  </div>
                  <p className="text-xs text-[#f5f5f0]/60 leading-relaxed">
                    Deep chiaroscuro shadows and gentle directional highlights.
                  </p>
                </div>

                <div className="glass-card p-5 rounded-sm space-y-2 border border-white/10 hover:border-[#d4a24e]/50 transition-colors">
                  <div className="flex items-center gap-2 text-[#d4a24e] text-xs uppercase tracking-[0.2em] font-sans font-semibold">
                    <Award className="w-4 h-4" />
                    <span>Medium Format</span>
                  </div>
                  <p className="text-xs text-[#f5f5f0]/60 leading-relaxed">
                    100MP Hasselblad systems capturing micro-textures.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Highlights with Animated Count-Up */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
              {PHOTOGRAPHER_INFO.stats.map((stat, idx) => (
                <div key={idx} className="glass-card p-4 rounded-sm flex flex-col space-y-1">
                  <AnimatedStatNumber target={stat.value} suffix={stat.suffix} />
                  <span className="text-[10px] text-[#f5f5f0]/60 uppercase tracking-[0.2em] font-sans font-medium">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Selected Publications Marquee / Bar */}
            <div className="mt-12 pt-6 border-t border-white/5">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4a24e] font-sans font-bold block mb-3">
                Featured Editorial In:
              </span>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#f5f5f0]/50 font-serif italic">
                {PHOTOGRAPHER_INFO.publications.map((pub, idx) => (
                  <span key={idx} className="hover:text-[#d4a24e] transition-colors">
                    {pub}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
