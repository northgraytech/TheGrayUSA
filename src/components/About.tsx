import { motion } from 'motion/react';
import { Compass, Anchor, MapPin, Landmark } from 'lucide-react';

export default function About() {
  const steps = [
    {
      year: '1600s',
      title: 'Northumberland, England',
      description: 'The deep ancestral origins of the Gray legacy began with hard work, faith, and local craftsmanship in northern England.',
      icon: Compass
    },
    {
      year: 'Migration',
      title: 'Ireland Crossing',
      description: 'Tempered by journeys and resilience through Ireland, building industrial resolve and strong familial networks.',
      icon: Anchor
    },
    {
      year: 'Planting',
      title: 'Forsyth County, NC',
      description: 'Establishing enduring foundations in Lewisville and Winston-Salem, North Carolina, developing high-caliber enterprises.',
      icon: MapPin
    }
  ];

  return (
    <section id="story" className="py-24 sm:py-32 bg-primary-navy text-primary-text relative overflow-hidden border-b border-white/10">
      {/* Subtle details */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-main-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Main Copy Area */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] font-bold text-main-accent inline-block">
                ESTABLISHED ROOTS
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif text-primary-text leading-tight font-medium">
                A Family Legacy <br />
                <span className="text-main-accent italic font-light">Built Across Centuries</span>
              </h2>
              <div className="h-0.5 w-16 bg-main-accent" />
            </div>

            <p className="text-primary-text font-sans text-base sm:text-lg leading-relaxed font-light">
              TheGrayUSA LLC is a multi-generational investment and corporate holding company representing the culmination of a storied historical journey. Our lineage traces back through the industrial and coastal landscapes of <span className="font-semibold text-primary-text">Northumberland, England in the 17th century</span>, progressing through Ireland before establishing permanent, deep-seated roots in the industrial heartlands of <span className="font-semibold text-primary-text">North Carolina</span>.
            </p>

            <p className="text-secondary-text font-sans text-sm sm:text-base leading-relaxed font-light text-[#B8C2CC]">
              Today, our coordinates are anchored in the Winston-Salem, Lewisville, and greater Forsyth County market. We are committed to fostering a resilient enterprise ecosystem grounded in the core pillars of North Carolina business acumen, active community leadership, and strategic cross-generational alliance. We manage capital and real-use holdings with elite diligence, honoring heritage through structural corporate execution.
            </p>

            <div className="p-6 bg-white/5 border-l-2 border-main-accent rounded-none">
              <h3 className="font-display font-bold text-primary-text text-xs uppercase tracking-widest mb-2">
                Our Founding Mandate
              </h3>
              <p className="text-[#B8C2CC] font-serif italic text-sm leading-relaxed">
                "We do not inherit our legacy from our ancestors; we borrow it from our children. Every enterprise we acquire, nurture, or fund is steward-driven, prioritizing structural growth and community stability above all else."
              </p>
            </div>
          </div>

          {/* Legacy Timeline Cards */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white/5 border border-white/10 text-primary-text p-8 rounded-none relative overflow-hidden group">
              <div className="absolute bottom-[-15px] right-[-15px] text-white/5 font-display font-bold text-9xl select-none group-hover:scale-105 transition-transform duration-500">
                NC
              </div>
              <Landmark className="w-6 h-6 text-main-accent mb-6" />
              <h3 className="font-display font-medium text-xs uppercase tracking-widest text-main-accent mb-2">Our Operating Territory</h3>
              <p className="text-secondary-text text-sm leading-relaxed font-light">
                Headquartered in Lewisville, NC, strategically positioned within the Piedmont Triad. This center of operations enables our firm to actively source, underwrite, and manage high-caliber assets across Forsyth County, driving regional value and corporate excellence.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="font-display font-bold text-[10px] uppercase tracking-widest text-secondary-accent pl-1">
                The Heritage Path
              </h4>
              <div className="space-y-3">
                {steps.map((step, idx) => {
                  const IconComponent = step.icon;
                  return (
                    <motion.div
                      key={step.title}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.15, duration: 0.6 }}
                      className="flex items-start space-x-4 p-5 bg-white/[0.02] border border-white/5 hover:border-white/10 rounded-none transition-all duration-300"
                    >
                      <div className="p-2 bg-white/5 rounded-none text-main-accent">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-baseline space-x-2">
                          <span className="font-mono text-[10px] font-bold text-main-accent uppercase tracking-wider">
                            {step.year}
                          </span>
                          <h5 className="font-display font-semibold text-sm text-primary-text">
                            {step.title}
                          </h5>
                        </div>
                        <p className="text-secondary-text text-xs mt-1 leading-relaxed font-light">
                          {step.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
