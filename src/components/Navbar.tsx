import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Rinnovo Patente', path: '/rinnovo-patente' },
  { label: 'Contatto', path: '/contatto' },
  { label: 'Orari', path: '/orari' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
        className="fixed top-0 left-0 right-0 z-50 bg-navy"
        style={{
          boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.1)' : 'none',
        }}
      >
        <div className="section-container flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img
              src="/logo-rondinella.png"
              alt="Autoscuola Rondinella"
              className="h-[42px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className="relative text-white text-sm font-medium uppercase tracking-wide hover:opacity-80 transition-opacity duration-300"
                >
                  <span className={isActive ? 'opacity-70' : ''}>{link.label}</span>
                  <span
                    className="absolute left-0 -bottom-1 h-0.5 bg-white transition-all duration-300"
                    style={{ width: isActive ? '100%' : '0%' }}
                  />
                  {!isActive && (
                    <span className="absolute left-0 -bottom-1 h-0.5 bg-white w-0 group-hover:w-full transition-all duration-300" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop Phone */}
          <a
            href="tel:022484025"
            className="hidden lg:inline-flex items-center gap-2 text-white text-sm font-semibold hover:opacity-80 transition-opacity duration-300"
          >
            <Phone size={16} />
            02-2484025
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="fixed inset-0 z-[60] bg-navy lg:hidden"
          >
            <div className="flex justify-end p-4">
              <button
                onClick={() => setMobileOpen(false)}
                className="text-white p-2"
                aria-label="Close menu"
              >
                <X size={28} />
              </button>
            </div>
            <div className="flex flex-col items-center justify-center gap-8 mt-12">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-white text-xl font-medium uppercase tracking-wide transition-opacity duration-300 ${
                      isActive ? 'opacity-70' : 'hover:opacity-80'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <a
                href="tel:022484025"
                className="inline-flex items-center gap-2 text-white text-lg font-semibold mt-4"
              >
                <Phone size={20} />
                02-2484025
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
