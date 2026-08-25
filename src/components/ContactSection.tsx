import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  MapPin,
  Clock,
  Phone,
  Send,
  CheckCircle2,
  Copy,
  Check,
  Instagram,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { PHOTOGRAPHER_INFO } from '../data/photographyData';
import { ContactFormData } from '../types';

interface ContactSectionProps {
  initialService?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialService = '' }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    service: initialService || 'Editorial & Brand Narrative',
    date: '',
    budget: '€3,000 – €6,000',
    message: '',
  });

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync if initialService changes
  React.useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PHOTOGRAPHER_INFO.socials.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate clean dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 900);
  };

  return (
    <section id="contact" className="relative py-28 md:py-36 bg-[#0a0a0a] text-[#f5f5f0] overflow-hidden">
      {/* Background outline typography watermark */}
      <div className="absolute top-10 right-0 text-[130px] sm:text-[200px] lg:text-[260px] font-serif font-bold outline-text opacity-10 leading-none select-none pointer-events-none tracking-tighter">
        INQUIRE
      </div>

      {/* Ambient background glow */}
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-[#d4a24e]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Category Header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#d4a24e] font-sans font-bold">
            06 / Inquiries & Bookings
          </span>
          <div className="h-px w-20 bg-[#d4a24e]/60" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Studio Information */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div>
              <h2 className="font-serif text-5xl sm:text-6xl text-[#f5f5f0] font-normal leading-tight mb-6 tracking-tight">
                Let's Frame Something Timeless.
              </h2>
              <p className="text-xs sm:text-sm text-[#f5f5f0]/70 font-sans leading-relaxed mb-8 font-light">
                Currently accepting selected commercial campaigns, destination weddings, and portrait
                commissions worldwide for the 2026/2027 season.
              </p>

              {/* Direct Quick Contact Buttons */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                {/* Email Copy Card */}
                <div className="p-4 rounded-sm glass-card border border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-sm bg-[#d4a24e]/10 text-[#d4a24e] flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-[#f5f5f0]/40 font-sans font-semibold">
                        Studio Email
                      </p>
                      <p className="text-xs font-sans text-[#f5f5f0] font-medium">
                        {PHOTOGRAPHER_INFO.socials.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="px-3.5 py-1.5 rounded-sm border border-white/15 hover:border-[#d4a24e] hover:text-[#d4a24e] text-xs font-sans text-[#f5f5f0]/70 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#d4a24e]" />
                        <span className="text-[#d4a24e] font-bold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Studio Location Card */}
                <div className="p-4 rounded-sm glass-card border border-white/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-[#d4a24e]/10 text-[#d4a24e] flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[#f5f5f0]/40 font-sans font-semibold">
                      Primary Atelier
                    </p>
                    <p className="text-xs font-sans text-[#f5f5f0]/80">
                      {PHOTOGRAPHER_INFO.socials.address}
                    </p>
                  </div>
                </div>

                {/* Studio Hours & Response Rate */}
                <div className="p-4 rounded-sm glass-card border border-white/10 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-sm bg-[#d4a24e]/10 text-[#d4a24e] flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-[#f5f5f0]/40 font-sans font-semibold">
                      Studio Response Time
                    </p>
                    <p className="text-xs font-sans text-[#f5f5f0]/80">
                      Within 24-48 business hours (CET)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Instagram Link */}
            <div className="pt-6 border-t border-white/10">
              <a
                href={PHOTOGRAPHER_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#d4a24e] hover:text-[#e5b35f] font-sans font-bold group"
              >
                <Instagram className="w-4 h-4" />
                <span>Follow Behind-The-Scenes @aureliavance</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact & Commission Form */}
          <div className="lg:col-span-7">
            <div className="glass-card border border-white/10 rounded-sm p-8 sm:p-12 relative shadow-2xl">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-16 space-y-6"
                  >
                    <div className="w-16 h-16 rounded-sm bg-[#d4a24e]/20 text-[#d4a24e] flex items-center justify-center mx-auto border border-[#d4a24e]">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="font-serif text-4xl text-[#f5f5f0] font-normal">
                      Inquiry Received
                    </h3>
                    <p className="text-xs sm:text-sm text-[#f5f5f0]/70 font-sans max-w-md mx-auto leading-relaxed font-light">
                      Thank you for reaching out, {formData.name || 'friend'}. Aurelia and our studio
                      coordinator will review your vision and reply with availability and creative
                      recommendations shortly.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          service: 'Editorial & Brand Narrative',
                          date: '',
                          budget: '€3,000 – €6,000',
                          message: '',
                        });
                      }}
                      className="px-6 py-2.5 rounded-sm border border-[#d4a24e] text-xs uppercase tracking-widest font-sans font-bold text-[#f5f5f0] hover:bg-[#d4a24e] hover:text-[#0a0a0a] transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name Field */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.25em] text-[#f5f5f0]/70 font-sans font-semibold block">
                          Your Name / Organization <span className="text-[#d4a24e]">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Elena Rostova"
                          className="w-full bg-[#0a0a0a] border border-white/15 focus:border-[#d4a24e] focus:ring-1 focus:ring-[#d4a24e] rounded-sm px-4 py-3 text-xs text-[#f5f5f0] font-sans placeholder-white/20 outline-none transition-colors"
                        />
                      </div>

                      {/* Email Field */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.25em] text-[#f5f5f0]/70 font-sans font-semibold block">
                          Email Address <span className="text-[#d4a24e]">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="elena@example.com"
                          className="w-full bg-[#0a0a0a] border border-white/15 focus:border-[#d4a24e] focus:ring-1 focus:ring-[#d4a24e] rounded-sm px-4 py-3 text-xs text-[#f5f5f0] font-sans placeholder-white/20 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Commission Type */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.25em] text-[#f5f5f0]/70 font-sans font-semibold block">
                          Commission Focus
                        </label>
                        <select
                          value={formData.service}
                          onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                          className="w-full bg-[#0a0a0a] border border-white/15 focus:border-[#d4a24e] focus:ring-1 focus:ring-[#d4a24e] rounded-sm px-4 py-3 text-xs text-[#f5f5f0] font-sans outline-none transition-colors cursor-pointer"
                        >
                          <option value="Editorial & Brand Narrative">Editorial & Brand Narrative</option>
                          <option value="The Wedding Chronicle">The Wedding Chronicle</option>
                          <option value="Signature Portraiture">Signature Portraiture</option>
                          <option value="Architectural & Space Commission">Architectural & Space Commission</option>
                          <option value="Fine Art Print Collection">Fine Art Print Collection</option>
                          <option value="Bespoke Creative Direction">Bespoke Creative Direction</option>
                        </select>
                      </div>

                      {/* Estimated Timeline / Date */}
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.25em] text-[#f5f5f0]/70 font-sans font-semibold block">
                          Target Date or Season
                        </label>
                        <input
                          type="text"
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          placeholder="e.g. October 2026, Paris"
                          className="w-full bg-[#0a0a0a] border border-white/15 focus:border-[#d4a24e] focus:ring-1 focus:ring-[#d4a24e] rounded-sm px-4 py-3 text-xs text-[#f5f5f0] font-sans placeholder-white/20 outline-none transition-colors"
                        />
                      </div>
                    </div>

                    {/* Estimated Budget Range */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.25em] text-[#f5f5f0]/70 font-sans font-semibold block">
                        Estimated Production / Commission Budget
                      </label>
                      <div className="grid grid-cols-3 gap-2 sm:gap-3">
                        {['€1,500 – €3,500', '€3,500 – €7,000', '€7,000+ Bespoke'].map((tier) => (
                          <button
                            type="button"
                            key={tier}
                            onClick={() => setFormData({ ...formData, budget: tier })}
                            className={`py-2.5 px-2 text-center rounded-sm text-[11px] font-sans transition-all cursor-pointer ${
                              formData.budget === tier
                                ? 'bg-[#d4a24e] text-[#0a0a0a] font-bold'
                                : 'bg-[#0a0a0a] border border-white/10 text-[#f5f5f0]/60 hover:text-white'
                            }`}
                          >
                            {tier}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Vision Message */}
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.25em] text-[#f5f5f0]/70 font-sans font-semibold block">
                        Creative Vision & Details <span className="text-[#d4a24e]">*</span>
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about the project, desired aesthetic, mood, location, and references..."
                        className="w-full bg-[#0a0a0a] border border-white/15 focus:border-[#d4a24e] focus:ring-1 focus:ring-[#d4a24e] rounded-sm px-4 py-3 text-xs text-[#f5f5f0] font-sans placeholder-white/20 outline-none transition-colors resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 rounded-sm bg-[#d4a24e] hover:bg-[#e5b35f] text-[#0a0a0a] font-sans text-xs uppercase tracking-[0.25em] font-bold transition-all duration-300 shadow-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Submit Commission Request</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
