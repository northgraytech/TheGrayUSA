import { useState, useEffect } from 'react';
import { Menu, X, Shield, PhoneCall } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Legacy', href: '#story' },
    { name: 'Mission', href: '#values' },
    { name: 'Founder', href: '#founder' },
    { name: 'Careers', href: '#careers' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b flex items-center h-[72px] py-0 ${
        scrolled
          ? 'bg-secondary-gunmetal/95 backdrop-blur-md shadow-xl border-white/10'
          : 'bg-primary-navy/40 border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between w-full">
        {/* Brand/Logo Area */}
        <a href="#" className="flex items-center group" id="nav-brand">
          <img
            src="https://media.discordapp.net/attachments/1488771063377825813/1508606305559122032/logoTGUSA2.png?ex=6a16269b&is=6a14d51b&hm=3bb43ca794c14dfd2f45b15740728841f9e44da77502d817022d3b1b56e12802&=&format=webp&quality=lossless"
            className="w-[180px] h-auto max-h-none object-contain"
            referrerPolicy="no-referrer"
            alt="THEGRAYUSA LLC Logo"
          />
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8" id="nav-desktop-menu">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-secondary-text hover:text-primary-text text-xs uppercase tracking-widest font-medium transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="flex items-center space-x-2 bg-highlight-cta hover:bg-highlight-cta/90 text-primary-text px-5 py-2.5 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all duration-300"
          >
            <PhoneCall className="w-3 h-3" />
            <span>Connect</span>
          </a>
        </div>

        {/* Hamburger Trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-secondary-text hover:text-primary-text focus:outline-none transition-colors"
          aria-label="Toggle navigation menu"
          id="nav-menu-toggle"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div
          className="md:hidden absolute top-full left-0 w-full bg-secondary-gunmetal border-b border-white/10 py-6 px-6 shadow-xl animate-fade-in"
          id="nav-mobile-menu"
        >
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-secondary-text hover:text-primary-text text-xs uppercase tracking-widest font-semibold px-2 py-1 transition-colors block border-l-2 border-transparent hover:border-main-accent"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center space-x-2 bg-highlight-cta text-primary-text text-[11px] font-extrabold uppercase tracking-widest text-center py-3 rounded-sm"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Get In Touch</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
