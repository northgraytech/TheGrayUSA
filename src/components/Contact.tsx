import { useState, FormEvent, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Globe, Send, CheckCircle2, Building } from 'lucide-react';
import { ContactFormState } from '../types';

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please enter your phone number.';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please write a message description.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setSuccess(true);
        setFormData({
          name: '',
          phone: '',
          email: '',
          subject: '',
          message: ''
        });
      }, 1000);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-primary-navy text-primary-text relative overflow-hidden border-b border-white/10">
      {/* Background elegant decoration */}
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[600px] bg-main-accent/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 font-sans">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start font-sans">
          
          {/* Contact Details Left */}
          <div className="lg:col-span-5 space-y-12" id="contact-info-col">
            <div className="space-y-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-main-accent block">
                COMMENCE CORRESPONDENCE
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif text-white leading-tight font-medium">
                Contact the family office
              </h2>
              <div className="h-0.5 w-16 bg-main-accent" />
              <p className="text-secondary-text font-sans text-sm sm:text-base font-light leading-relaxed">
                Connect directly with TheGrayUSA LLC. We welcome strategic investment offerings, local real estate opportunities, or organizational inquiries across Winston-Salem & Forsyth County.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="space-y-4">
              <a
                href="tel:3366864728"
                className="flex items-center space-x-4 p-4 rounded-none bg-white/[0.02] border border-white/10 hover:border-main-accent/40 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="p-2 bg-white/5 text-main-accent rounded-none">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[9px] uppercase font-mono tracking-widest text-secondary-accent">
                    Phone Directory
                  </span>
                  <span className="font-sans font-semibold text-sm text-white uppercase tracking-wider">
                    336.686.4728
                  </span>
                </div>
              </a>

              <a
                href="mailto:hello@thegrayusa.com"
                className="flex items-center space-x-4 p-4 rounded-none bg-white/[0.02] border border-white/10 hover:border-main-accent/40 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="p-2 bg-white/5 text-main-accent rounded-none">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[9px] uppercase font-mono tracking-widest text-secondary-accent">
                    Secure Email Ingress
                  </span>
                  <span className="font-sans font-semibold text-sm text-white hover:text-main-accent transition-colors uppercase tracking-wider">
                    hello@thegrayusa.com
                  </span>
                </div>
              </a>

              <a
                href="https://www.thegrayusa.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-4 rounded-none bg-white/[0.02] border border-white/10 hover:border-main-accent/40 hover:bg-white/[0.04] transition-all duration-300"
              >
                <div className="p-2 bg-white/5 text-main-accent rounded-none">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[9px] uppercase font-mono tracking-widest text-secondary-accent">
                    Corporate Web portal
                  </span>
                  <span className="font-sans font-semibold text-sm text-white hover:text-main-accent transition-colors uppercase tracking-wider">
                    www.thegrayusa.com
                  </span>
                </div>
              </a>
            </div>

            {/* Local presence card */}
            <div className="p-6 rounded-none bg-white/[0.02] border border-white/10 space-y-4">
              <div className="flex items-center space-x-3 text-main-accent">
                <Building className="w-4 h-4" />
                <h4 className="font-display font-semibold text-xs uppercase tracking-widest text-white">
                  Headquarters & Region
                </h4>
              </div>
              <p className="text-secondary-text text-xs font-sans leading-relaxed font-light">
                TheGrayUSA LLC maintains its corporate headquarters in <strong className="text-white">Lewisville, North Carolina</strong>. We actively direct real holdings and administrative channels centered in Forsyth County, prioritizing absolute risk management and aligned partner prosperity.
              </p>
            </div>
          </div>

          {/* Form Right */}
          <div className="lg:col-span-7" id="contact-form-panel">
            <div className="bg-white/[0.02] border border-white/10 p-8 sm:p-10 rounded-none shadow-2xl relative overflow-hidden">
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="py-16 text-center space-y-6"
                  >
                    <div className="w-12 h-12 bg-white/5 text-main-accent rounded-none flex items-center justify-center mx-auto border border-white/15">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-serif italic text-xl text-white">
                        Transmission Complete
                      </h4>
                      <p className="text-secondary-text text-xs sm:text-sm max-w-md mx-auto leading-relaxed font-light">
                        Your message has been packed and securely routed to <strong className="text-white">hello@thegrayusa.com</strong>.
                      </p>
                      <p className="text-secondary-accent text-xs font-mono uppercase tracking-wider">
                        The family office team will review your inquiry immediately and reply to coordinate details.
                      </p>
                    </div>
                    <button
                      onClick={() => setSuccess(false)}
                      className="text-[10px] font-mono font-bold text-main-accent uppercase tracking-widest hover:underline hover:text-white transition-colors"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleSubmit} className="space-y-6">
                    <h3 className="font-serif italic font-medium text-lg text-white mb-6 border-b border-white/15 pb-4">
                      Initiate Safe Direct Message
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label htmlFor="contact-name" className="block text-[10px] font-mono font-bold uppercase tracking-widest text-secondary-text mb-2">
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Samuel Gray"
                          className={`w-full bg-white/5 border rounded-none px-4 py-3 text-sm focus:bg-white/10 focus:outline-none focus:border-main-accent text-white transition-all ${
                            errors.name ? 'border-red-400/50' : 'border-white/10'
                          }`}
                        />
                        {errors.name && <span className="text-xs text-red-400 mt-1 block">{errors.name}</span>}
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="contact-phone" className="block text-[10px] font-mono font-bold uppercase tracking-widest text-secondary-text mb-2">
                          Phone Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="336-555-0199"
                          className={`w-full bg-white/5 border rounded-none px-4 py-3 text-sm focus:bg-white/10 focus:outline-none focus:border-main-accent text-white transition-all ${
                            errors.phone ? 'border-red-400/50' : 'border-white/10'
                          }`}
                        />
                        {errors.phone && <span className="text-xs text-red-400 mt-1 block">{errors.phone}</span>}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="contact-email" className="block text-[10px] font-mono font-bold uppercase tracking-widest text-secondary-text mb-2">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="yourname@domain.com"
                        className={`w-full bg-white/5 border rounded-none px-4 py-3 text-sm focus:bg-white/10 focus:outline-none focus:border-main-accent text-white transition-all ${
                          errors.email ? 'border-red-400/50' : 'border-white/10'
                        }`}
                      />
                      {errors.email && <span className="text-xs text-red-400 mt-1 block">{errors.email}</span>}
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="contact-subject" className="block text-[10px] font-mono font-bold uppercase tracking-widest text-secondary-text mb-2">
                        Subject of Inquiry
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. Real Estate Acquisition Proposal"
                        className="w-full bg-white/5 border border-white/10 focus:bg-white/10 focus:border-main-accent rounded-none px-4 py-3 text-sm focus:outline-none text-white transition-all"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="contact-message" className="block text-[10px] font-mono font-bold uppercase tracking-widest text-secondary-text mb-2">
                        Detailed Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Provide details about your project, partnership interest, or requested advisory..."
                        className={`w-full bg-white/5 border rounded-none px-4 py-3 text-sm focus:bg-white/10 focus:outline-none focus:border-main-accent text-white transition-all resize-none ${
                          errors.message ? 'border-red-400/50' : 'border-white/10'
                        }`}
                      />
                      {errors.message && <span className="text-xs text-red-400 mt-1 block">{errors.message}</span>}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center space-x-2 bg-highlight-cta hover:bg-highlight-cta/90 text-primary-text font-sans font-bold uppercase tracking-widest text-xs py-4 rounded-none transition-all duration-300 disabled:opacity-50 cursor-pointer shadow-lg shadow-highlight-cta/10"
                    >
                      {isSubmitting ? (
                        <span>Transmitting Message...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Transmit Direct Message</span>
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
