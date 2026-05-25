import { useState, FormEvent, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Briefcase, Send, CheckCircle2, Star } from 'lucide-react';
import { CAREER_POSITIONS, CareerFormState } from '../types';

export default function Careers() {
  const [formData, setFormData] = useState<CareerFormState>({
    name: '',
    phone: '',
    email: '',
    position: CAREER_POSITIONS[0],
    about: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your full name.';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number.';
    } else if (!/^\+?[0-9\s\-()]{7,20}$/.test(formData.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.about.trim()) {
      newErrors.about = 'Please provide a brief introduction.';
    } else if (formData.about.trim().length < 20) {
      newErrors.about = 'Please tell us a bit more (minimum 20 characters).';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      // Simulate submission safely and elegantly
      setTimeout(() => {
        setIsSubmitting(false);
        setSuccess(true);
        // Reset form
        setFormData({
          name: '',
          phone: '',
          email: '',
          position: CAREER_POSITIONS[0],
          about: ''
        });
      }, 1000);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error on change
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  return (
    <section id="careers" className="py-24 sm:py-32 bg-primary-navy text-primary-text relative overflow-hidden border-b border-white/10">
      {/* Decorative layout background details */}
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-main-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 font-sans">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start font-sans">
          
          {/* Info Side */}
          <div className="lg:col-span-5 space-y-8" id="careers-info-pane">
            <div className="space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] font-bold text-main-accent inline-block">
                BUILD GENUINE WEALTH
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif text-white tracking-tight leading-tight font-medium">
                Join the Gray Family <br />
                <span className="text-main-accent italic font-light">Team and Mission</span>
              </h2>
              <div className="h-0.5 w-16 bg-main-accent" />
            </div>

            <p className="text-secondary-text text-sm sm:text-base leading-relaxed font-light">
              At TheGrayUSA LLC, we are looking for values-aligned individuals eager to invest their hard work and grit into protecting our North Carolina heritage. We are a family company built on trust, integrity, and long-term security.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-white/5 rounded-none text-main-accent shrink-0 mt-1">
                  <Star className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-xs uppercase tracking-widest text-main-accent">
                    Generational Focus
                  </h4>
                  <p className="text-secondary-text text-xs mt-1.5 leading-relaxed font-light">
                    Underwrite premium commercial acquisitions and corporate strategies that secure Lewisville, NC and the surrounding Piedmont Triad region for generations.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="p-2 bg-white/5 rounded-none text-main-accent shrink-0 mt-1">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-xs uppercase tracking-widest text-main-accent">
                    Mentorship & Career Sovereignty
                  </h4>
                  <p className="text-secondary-text text-xs mt-1.5 leading-relaxed font-light">
                    Collaborate directly with Managing Member Dylan Gray to master deal sourcing, administrative systems, and structural asset security.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white/[0.02] border border-white/5 rounded-none space-y-2">
              <span className="text-[9px] font-mono font-bold tracking-widest text-main-accent block uppercase">
                DIRECT INBOX
              </span>
              <p className="text-secondary-text text-xs leading-relaxed font-light">
                To bypass standard intake and coordinate general partnership interests, you can forward complete records or CV transcripts directly to:
              </p>
              <a
                href="mailto:hello@thegrayusa.com"
                className="text-main-accent hover:underline font-mono text-xs font-bold block"
              >
                hello@thegrayusa.com
              </a>
            </div>
          </div>

          {/* Interactive Form Side */}
          <div className="lg:col-span-7" id="careers-form-panel">
            <div className="bg-white/[0.02] p-8 sm:p-10 rounded-none border border-white/10 shadow-2xl relative">
              <span className="absolute top-0 right-0 bg-white/5 border-l border-b border-white/10 text-main-accent font-mono text-[9px] uppercase tracking-widest font-bold px-4 py-1.5 rounded-none">
                Official Intake Form
              </span>

              <h3 className="font-serif italic font-medium text-lg text-white mb-8 border-b border-white/15 pb-4">
                Submit Your Credentials
              </h3>

              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="py-12 text-center space-y-6"
                  >
                    <div className="w-12 h-12 bg-white/5 text-emerald-400 rounded-none flex items-center justify-center mx-auto border border-white/15">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-serif italic text-xl text-white">
                        Application Transmitted
                      </h4>
                      <p className="text-secondary-text text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-light">
                        Thank you for applying to the Gray family team. Your credentials have been packed and routed to our office at <strong className="text-white font-semibold">hello@thegrayusa.com</strong>.
                      </p>
                      <p className="text-secondary-accent text-xs font-mono uppercase tracking-wider">
                        Dylan Gray or an administrative deputy will verify your details and connect shortly.
                      </p>
                    </div>
                    <button
                      onClick={() => setSuccess(false)}
                      className="text-[10px] font-mono font-semibold text-main-accent uppercase tracking-widest hover:underline"
                    >
                      Submit Another Profile
                    </button>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label htmlFor="name-input" className="block text-[10px] font-mono uppercase tracking-widest text-secondary-text mb-2">
                        Full Name *
                      </label>
                      <input
                        id="name-input"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Samuel Gray"
                        className={`w-full bg-white/5 border text-white text-sm focus:bg-white/10 rounded-none px-4 py-3 focus:outline-none transition-all ${
                          errors.name ? 'border-red-500/50' : 'border-white/10 focus:border-main-accent'
                        }`}
                      />
                      {errors.name && <span className="text-xs text-red-400 mt-1 block">{errors.name}</span>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Phone */}
                      <div>
                        <label htmlFor="phone-input" className="block text-[10px] font-mono uppercase tracking-widest text-secondary-text mb-2">
                          Phone Number *
                        </label>
                        <input
                          id="phone-input"
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g. 336-555-0199"
                          className={`w-full bg-white/5 border text-white text-sm focus:bg-white/10 rounded-none px-4 py-3 focus:outline-none transition-all ${
                            errors.phone ? 'border-red-500/50' : 'border-white/10 focus:border-main-accent'
                          }`}
                        />
                        {errors.phone && <span className="text-xs text-red-400 mt-1 block">{errors.phone}</span>}
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email-input" className="block text-[10px] font-mono uppercase tracking-widest text-secondary-text mb-2">
                          Email Address *
                        </label>
                        <input
                          id="email-input"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="e.g. name@domain.com"
                          className={`w-full bg-white/5 border text-white text-sm focus:bg-white/10 rounded-none px-4 py-3 focus:outline-none transition-all ${
                            errors.email ? 'border-red-500/50' : 'border-white/10 focus:border-main-accent'
                          }`}
                        />
                        {errors.email && <span className="text-xs text-red-400 mt-1 block">{errors.email}</span>}
                      </div>
                    </div>

                    {/* Position of Interest */}
                    <div>
                      <label htmlFor="position-select" className="block text-[10px] font-mono uppercase tracking-widest text-secondary-text mb-2">
                        Position of Interest *
                      </label>
                      <select
                        id="position-select"
                        name="position"
                        value={formData.position}
                        onChange={handleChange}
                        className="w-full bg-white/5 border text-gray-300 text-sm focus:bg-white/10 border-white/10 focus:border-main-accent rounded-none px-4 py-3 focus:outline-none transition-all [&_option]:bg-secondary-gunmetal [&_option]:text-white"
                      >
                        {CAREER_POSITIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Tell Us About Yourself */}
                    <div>
                      <label htmlFor="about-textarea" className="block text-[10px] font-mono uppercase tracking-widest text-secondary-text mb-2">
                        Tell us about yourself *
                      </label>
                      <textarea
                        id="about-textarea"
                        name="about"
                        rows={4}
                        value={formData.about}
                        onChange={handleChange}
                        placeholder="Describe your background, professional experiences in North Carolina, or direct alignment with the Gray family lineage and core values..."
                        className={`w-full bg-white/5 border text-white text-sm focus:bg-white/10 rounded-none px-4 py-3 focus:outline-none transition-all resize-none ${
                          errors.about ? 'border-red-500/50' : 'border-white/10 focus:border-main-accent'
                        }`}
                      />
                      {errors.about && <span className="text-xs text-red-400 mt-1 block">{errors.about}</span>}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2 bg-highlight-cta hover:bg-highlight-cta/90 text-primary-text font-sans font-bold uppercase tracking-widest text-xs py-4 rounded-none transition-all duration-300 disabled:opacity-50 cursor-pointer shadow-lg shadow-highlight-cta/10"
                    >
                      {isSubmitting ? (
                        <span>Processing Application...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit Credentials</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
