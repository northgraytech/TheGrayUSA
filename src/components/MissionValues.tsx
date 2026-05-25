import { motion } from 'motion/react';
import { Users, ShieldCheck, Hammer, TrendingUp } from 'lucide-react';
import { BRAND_VALUES } from '../types';

export default function MissionValues() {
  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className={className} />;
      case 'ShieldCheck':
        return <ShieldCheck className={className} />;
      case 'Hammer':
        return <Hammer className={className} />;
      case 'TrendingUp':
        return <TrendingUp className={className} />;
      default:
        return <ShieldCheck className={className} />;
    }
  };

  return (
    <section id="values" className="py-24 sm:py-32 bg-secondary-gunmetal relative overflow-hidden border-b border-white/10">
      {/* Decorative blurred shadow */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-main-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-[10px] font-mono uppercase tracking-[0.25em] font-bold text-main-accent">
            OUR ETHOS & GUIDING STAR
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-medium text-primary-text leading-tight">
            The Pillars of Our Operations
          </h2>
          <div className="h-0.5 w-16 bg-main-accent mx-auto" />
          <p className="text-secondary-text font-sans text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light">
            TheGrayUSA LLC is built on structural alignment. These core pillars govern how we manage partnerships, execute projects, and safeguard our local families.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BRAND_VALUES.map((val, idx) => (
            <motion.div
              key={val.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="bg-white/[0.02] p-8 rounded-none border border-white/10 hover:border-main-accent/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="space-y-6">
                {/* Icon Wrapper */}
                <div className="bg-white/5 w-12 h-12 rounded-none flex items-center justify-center group-hover:bg-main-accent transition-all duration-500">
                  <div className="group-hover:scale-115 transition-all duration-300">
                    {getIcon(val.iconName, "w-6 h-6 text-main-accent group-hover:text-primary-text transition-colors duration-300")}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display font-semibold text-base text-white group-hover:text-main-accent transition-all duration-300 uppercase tracking-widest">
                    {val.title}
                  </h3>
                  <p className="text-secondary-text font-sans text-sm leading-relaxed font-light">
                    {val.description}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-secondary-accent">
                <span>0{idx + 1} / PILLAR</span>
                <span className="w-1 h-1 bg-secondary-accent rounded-full group-hover:bg-main-accent transition-all duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Anchoring statement */}
        <div className="mt-16 text-center">
          <p className="font-serif italic text-gray-400 text-sm max-w-2xl mx-auto tracking-wide">
            "Our team focuses exclusively on durable, institutional-grade asset structures, ensuring that Lewisville and surrounding Forsyth County realize persistent economic expansion secured by premium governance and absolute accountability."
          </p>
        </div>
      </div>
    </section>
  );
}
