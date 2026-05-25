import { motion } from 'motion/react';
import { Mail, Award, Calendar, BookOpen } from 'lucide-react';
import { FOUNDER_INFO } from '../types';

export default function Founder() {
  return (
    <section id="founder" className="py-24 sm:py-32 bg-primary-navy text-primary-text relative overflow-hidden border-b border-white/10">
      {/* Visual background gradient elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-main-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Founder Image Card Column */}
          <div className="lg:col-span-5" id="founder-card-col">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative rounded-none overflow-hidden border border-white/10 bg-white/5 max-w-sm mx-auto group"
            >
              {/* Image with referrerPolicy */}
              <img
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800&h=1000"
                alt="Dylan Gray - Founder & Managing Member"
                referrerPolicy="no-referrer"
                className="w-full object-cover aspect-[3/4] grayscale group-hover:grayscale-0 transition-all duration-700 ease-in-out"
              />
              {/* Editorial Caption overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-[#0B1220] via-[#0B1220]/90 to-transparent pt-12 text-primary-text">
                <span className="text-[9px] uppercase tracking-[0.2em] text-main-accent font-mono font-bold block mb-1">
                  Managing Member & Founder
                </span>
                <h3 className="font-serif italic text-2xl tracking-normal text-white">
                  Dylan Gray
                </h3>
                <p className="text-[10px] text-secondary-text font-mono tracking-widest uppercase mt-1">
                  Lewisville, NC & Forsyth County
                </p>
              </div>
            </motion.div>

            {/* Credential items below image */}
            <div className="max-w-sm mx-auto mt-6 grid grid-cols-2 gap-4 text-center">
              <div className="bg-white/5 p-4 rounded-none border border-white/10">
                <Award className="w-4 h-4 text-main-accent mx-auto mb-2" />
                <span className="block text-xs font-display font-bold text-white uppercase tracking-wider">
                  100% Family Owned
                </span>
                <span className="block text-[9px] text-secondary-text font-mono tracking-wider mt-1 uppercase">
                  No External Funds
                </span>
              </div>
              <div className="bg-white/5 p-4 rounded-none border border-white/10">
                <Calendar className="w-4 h-4 text-main-accent mx-auto mb-2" />
                <span className="block text-xs font-display font-bold text-white uppercase tracking-wider">
                  Multi-State Heritage
                </span>
                <span className="block text-[9px] text-secondary-text font-mono tracking-wider mt-1 uppercase">
                  NC Deep Roots
                </span>
              </div>
            </div>
          </div>

          {/* Copy Description Column */}
          <div className="lg:col-span-7 space-y-8" id="founder-details-col">
            <div className="space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] font-bold text-main-accent inline-block">
                FOUNDER & MANAGING MEMBER
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif text-white italic font-normal tracking-tight">
                Dylan Gray
              </h2>
              <div className="h-0.5 w-16 bg-main-accent" />
            </div>

            <div className="space-y-6 text-secondary-text font-sans text-sm sm:text-base leading-relaxed font-light">
              {FOUNDER_INFO.bioParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Strategic Anchors list */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-main-accent flex items-center mb-4">
                <BookOpen className="w-3.5 h-3.5 mr-2" />
                <span>Dylan's Executive Commitment</span>
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-secondary-text font-mono tracking-wide uppercase">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-main-accent rounded-none shrink-0" />
                  <span>Strict risk mitigation strategies</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-main-accent rounded-none shrink-0" />
                  <span>Direct founder involvement in assets</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-main-accent rounded-none shrink-0" />
                  <span>Zero aggregate debt policies</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-main-accent rounded-none shrink-0" />
                  <span>Legacy value for our operating local entities</span>
                </li>
              </ul>
            </div>

            {/* Direct Connect Link */}
            <div className="pt-4 flex items-center space-x-4">
              <a
                href="#contact"
                className="inline-flex items-center space-x-2 bg-highlight-cta hover:bg-highlight-cta/95 text-primary-text px-8 py-3.5 rounded-none text-xs font-bold uppercase tracking-widest transition-all duration-300"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Request Dynamic Consultation</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
