import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Landmark } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[90vh] bg-primary-navy text-primary-text flex items-center justify-center overflow-hidden pt-24 pb-16 border-b border-white/10"
    >
      {/* Decorative Elegant Background Gradients */}
      <div className="absolute inset-0 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-main-accent/15 via-transparent to-transparent opacity-60 pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-main-accent/5 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Dynamic Grid Background Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 text-center z-10 space-y-8">
        {/* Superior Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-none mb-4"
        >
          <Landmark className="w-3.5 h-3.5 text-main-accent" />
          <span className="text-[10px] uppercase tracking-widest font-semibold text-secondary-text">
            North Carolina Generational Holding Portfolio
          </span>
        </motion.div>

        {/* Company Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tighter leading-none mb-4 text-primary-text uppercase"
        >
          THE <span className="text-main-accent font-light">GRAY</span> USA
        </motion.h1>

        {/* Brand Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-medium text-2xl sm:text-3xl text-primary-text italic max-w-3xl mx-auto border-y border-white/10 py-5 px-4 font-serif"
        >
          "Built on legacy. Driven by family. Made for the future."
        </motion.p>

        {/* Short Framing Copy */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-secondary-text text-xs sm:text-sm uppercase tracking-wider max-w-3xl mx-auto mb-10 font-sans leading-relaxed text-center font-light text-[#B8C2CC]"
        >
          Rooted in integrity, disciplined capital management, and multi-generational wisdom. Headquartered in Lewisville, NC, we steward investments across the Piedmont Triad with an uncompromising vision for perpetual enterprise value.
        </motion.p>

        {/* Hero CTA Action Buttons - SHARP EDITORIAL BOUNDS */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          <a
            href="#story"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-main-accent hover:bg-main-accent/90 text-primary-text px-10 py-4 rounded-none font-sans font-semibold uppercase text-xs tracking-widest transition-all duration-300 shadow-lg shadow-main-accent/15"
            id="hero-cta-story"
          >
            <span>Our Story</span>
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="w-full sm:w-auto flex items-center justify-center bg-highlight-cta hover:bg-highlight-cta/90 text-primary-text px-10 py-4 rounded-none font-sans font-semibold uppercase text-xs tracking-widest transition-all duration-300"
            id="hero-cta-contact"
          >
            <span>Contact Us</span>
          </a>
        </motion.div>

        {/* Subtle bottom highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-white/10 max-w-3xl mx-auto text-[9px] font-mono uppercase tracking-[0.25em] text-secondary-text"
        >
          <div className="flex items-center justify-center space-x-2">
            <ShieldCheck className="w-3.5 h-3.5 text-main-accent" />
            <span>ESTABLISHED VALUE</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <ShieldCheck className="w-3.5 h-3.5 text-main-accent" />
            <span>FORSYTH COUNTY, NC</span>
          </div>
          <div className="hidden md:flex items-center justify-center space-x-2 col-span-1">
            <ShieldCheck className="w-3.5 h-3.5 text-main-accent" />
            <span>ENGLAND & IRELAND LEGACY</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
