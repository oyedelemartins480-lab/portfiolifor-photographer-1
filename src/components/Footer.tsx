import React from 'react';
import { ArrowUp, Instagram, Globe, Sparkles } from 'lucide-react';
import { PHOTOGRAPHER_INFO } from '../data/photographyData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#070707] text-[#f5f5f0] border-t border-white/10 pt-24 pb-12 overflow-hidden">
      {/* Background outline typography watermark */}
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[140px] sm:text-[220px] lg:text-[300px] font-serif font-bold outline-text opacity-10 leading-none select-none pointer-events-none tracking-tighter whitespace-nowrap">
        AURELIA VANCE
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Top Tier: Large Editorial Monogram & Call to Action */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between pb-16 border-b border-white/10 gap-8">
          <div>
            <div className="w-12 h-12 rounded-sm border border-[#d4a24e] flex items-center justify-center font-serif text-sm tracking-widest text-[#d4a24e] mb-6 glass-card">
              {PHOTOGRAPHER_INFO.monogram}
            </div>
            <h3 className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#f5f5f0] tracking-tight uppercase font-normal">
              {PHOTOGRAPHER_INFO.name}
            </h3>
            <p className="text-xs text-[#f5f5f0]/50 font-sans tracking-[0.3em] uppercase mt-2">
              Fine Art & Editorial Photography Atelier
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end space-y-4">
            <span className="text-[10px] font-sans text-[#f5f5f0]/40 uppercase tracking-[0.3em] font-semibold">
              Available Worldwide
            </span>
            <div className="flex items-center gap-6 text-xs uppercase tracking-[0.25em] text-[#f5f5f0]/70 font-sans font-medium">
              <span>Paris</span>
              <span className="text-[#d4a24e]">•</span>
              <span>Zurich</span>
              <span className="text-[#d4a24e]">•</span>
              <span>New York</span>
            </div>
          </div>
        </div>

        {/* Middle Tier: Quick Links & Social Channels */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-12 border-b border-white/5 text-xs font-sans">
          {/* Navigation Column */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4a24e] font-bold block">
              Exploration
            </span>
            <ul className="space-y-2 text-[#f5f5f0]/60">
              <li>
                <a href="#gallery" className="hover:text-[#f5f5f0] transition-colors">
                  Portfolio Gallery
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#f5f5f0] transition-colors">
                  Artist Biography
                </a>
              </li>
              <li>
                <a href="#stories" className="hover:text-[#f5f5f0] transition-colors">
                  Signature Case Studies
                </a>
              </li>
              <li>
                <a href="#investment" className="hover:text-[#f5f5f0] transition-colors">
                  Commissions & Rates
                </a>
              </li>
            </ul>
          </div>

          {/* Specializations */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4a24e] font-bold block">
              Disciplines
            </span>
            <ul className="space-y-2 text-[#f5f5f0]/60">
              <li>Haute Couture Editorial</li>
              <li>Atmospheric Portraiture</li>
              <li>Destination Weddings</li>
              <li>Architectural Narratives</li>
              <li>Fine Art Print Editions</li>
            </ul>
          </div>

          {/* Social Channels */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4a24e] font-bold block">
              Follow Online
            </span>
            <ul className="space-y-2 text-[#f5f5f0]/60">
              <li>
                <a
                  href={PHOTOGRAPHER_INFO.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#d4a24e] transition-colors"
                >
                  Instagram / @aureliavance
                </a>
              </li>
              <li>
                <a
                  href={PHOTOGRAPHER_INFO.socials.behance}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#d4a24e] transition-colors"
                >
                  Behance Portfolio
                </a>
              </li>
              <li>
                <a
                  href={PHOTOGRAPHER_INFO.socials.vsco}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#d4a24e] transition-colors"
                >
                  VSCO Journal
                </a>
              </li>
              <li>
                <a
                  href={PHOTOGRAPHER_INFO.socials.pinterest}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#d4a24e] transition-colors"
                >
                  Visual Moodboards
                </a>
              </li>
            </ul>
          </div>

          {/* Studio Representation */}
          <div className="space-y-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#d4a24e] font-bold block">
              Representation
            </span>
            <p className="text-[#f5f5f0]/60 leading-relaxed font-light">
              Represented in Europe & North America by <span className="text-[#f5f5f0] font-medium">Maison Agence Visuals</span>.
            </p>
            <p className="text-[11px] text-[#f5f5f0]/40">
              Press inquiries: <span className="text-[#d4a24e]">press@aureliavance.com</span>
            </p>
          </div>
        </div>

        {/* Bottom Tier: Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[11px] text-[#f5f5f0]/40 font-sans tracking-wider gap-4">
          <div>
            © {new Date().getFullYear()} {PHOTOGRAPHER_INFO.name} Studios. All rights reserved. All
            photographs protected under international copyright law.
          </div>

          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#f5f5f0]/70 hover:text-[#d4a24e] transition-colors cursor-pointer group uppercase tracking-widest text-[10px] font-bold"
          >
            <span>Back to top</span>
            <div className="p-2 rounded-sm border border-white/10 group-hover:border-[#d4a24e] transition-colors">
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};
