import { Shield, Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer id="footer" className="bg-[#070b14] text-secondary-text py-16 border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-baseline mb-12">
          
          {/* Brand Info */}
          <div className="md:col-span-7 space-y-4">
            <div className="flex items-center">
              <img
                src="https://media.discordapp.net/attachments/1488771063377825813/1508606305559122032/logoTGUSA2.png?ex=6a16269b&is=6a14d51b&hm=3bb43ca794c14dfd2f45b15740728841f9e44da77502d817022d3b1b56e12802&=&format=webp&quality=lossless"
                className="w-[160px] h-auto object-contain"
                referrerPolicy="no-referrer"
                alt="THEGRAYUSA LLC Logo"
              />
            </div>
            <p className="font-serif italic text-lg sm:text-xl text-white font-light leading-relaxed">
              "Built on legacy. Driven by family. Made for the future."
            </p>
            <p className="text-xs text-secondary-text font-sans leading-relaxed max-w-lg font-light">
              TheGrayUSA LLC is a multi-generational family office and corporate holding entity. Grounded in Forsyth County, NC, we manage strategic interest channels centered on capital preservation, structural business development, and regional enterprise resilience.
            </p>
          </div>

          {/* Location Focus & Legal */}
          <div className="md:col-span-5 space-y-4 md:text-right">
            <div>
              <span className="inline-block text-[9px] font-mono uppercase tracking-[0.18em] border border-white/15 text-main-accent px-3 py-1.5 rounded-none bg-white/5">
                Lewisville, North Carolina
              </span>
            </div>
            <p className="text-xs text-secondary-text font-sans leading-relaxed font-light">
              Serving Lewisville, Winston-Salem, and the surrounding NC Piedmont region.
            </p>
          </div>

        </div>

        {/* Separator */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light">
          <p className="font-sans">
            &copy; {currentYear} <span className="text-white hover:text-main-accent transition-colors">TheGrayUSA LLC</span>. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 text-secondary-accent font-mono tracking-wider uppercase text-[10px]">
            <span>Dylan Gray, Managing Member</span>
            <span>&bull;</span>
            <span className="flex items-center space-x-1">
              <Sparkles className="w-3 h-3 text-main-accent animate-pulse" />
              <span>NC Family Empire</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
