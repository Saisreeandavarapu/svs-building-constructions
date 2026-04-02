import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) setIsOpen(false);
    // Scroll to top on every route change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'ABOUT', path: '/about' },
    { name: 'SERVICES', path: '/services' },
    { name: 'GALLERY', path: '/gallery' },
    { name: 'CONTACT US', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-400 ${
        scrolled
          ? 'bg-white shadow-lg py-3'
          : 'bg-white/95 backdrop-blur-md py-5'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex justify-between items-center gap-4">
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 bg-brand-navy rounded-md flex items-center justify-center shrink-0">
            <svg viewBox="0 0 32 32" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon points="16,3 2,14 30,14" fill="#FACC15" />
              <rect x="4" y="14" width="24" height="15" rx="1" fill="#FACC15" opacity="0.8" />
              <rect x="13" y="19" width="6" height="10" rx="1" fill="#0A192F" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block text-base md:text-lg font-extrabold tracking-wider text-brand-navy leading-none">
              SVS BUILDING
            </span>
            <span className="block text-xs font-semibold tracking-[0.2em] text-brand-gold uppercase">
              Construction
            </span>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex gap-6 lg:gap-8 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`relative font-bold text-sm tracking-widest transition-colors group ${
                location.pathname === link.path
                  ? 'text-brand-gold'
                  : 'text-brand-navy hover:text-brand-gold'
              }`}
            >
              {link.name}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 bg-brand-gold transition-all duration-300 ${
                  location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
          <a
            href="tel:+919100123163"
            className="ml-2 bg-brand-navy text-white px-5 py-2.5 rounded-sm font-bold text-sm hover:bg-brand-gold hover:text-brand-navy transition-all duration-300 shadow-md whitespace-nowrap"
          >
            📞 Call Now
          </a>
          <Link
            to="/contact"
            className="bg-brand-gold text-brand-navy px-5 py-2.5 rounded-sm font-bold text-sm hover:bg-brand-navy hover:text-white transition-all duration-300 shadow-md whitespace-nowrap"
          >
            Start Project
          </Link>
        </nav>

        {/* MOBILE TOGGLE */}
        <button
          className="md:hidden text-brand-navy p-1"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-100 shadow-lg overflow-hidden"
          >
            <nav className="flex flex-col items-center py-6 gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`font-bold tracking-widest text-base ${
                    location.pathname === link.path
                      ? 'text-brand-gold'
                      : 'text-brand-navy'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="tel:+919100123163"
                className="mt-2 bg-brand-navy text-white px-8 py-3 rounded-sm font-bold hover:bg-brand-gold hover:text-brand-navy transition-all w-56 text-center"
              >
                📞 Call Now
              </a>
              <Link
                to="/contact"
                className="bg-brand-gold text-brand-navy px-8 py-3 rounded-sm font-bold hover:bg-brand-navy hover:text-white transition-all w-56 text-center"
              >
                Start Project
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
