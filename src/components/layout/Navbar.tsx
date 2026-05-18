import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Mail, ArrowRight } from 'lucide-react';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => setIsMenuOpen(false), [location]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Booking', href: '/booking' },
  ];

  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) return null; // Admin has its own sidebar

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 w-full z-[1000] transition-all duration-500 px-6 md:px-12 py-6 ${
          isScrolled ? 'bg-luxury-nude/90 backdrop-blur-xl py-4 shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="font-serif text-2xl md:text-3xl tracking-tighter text-luxury-bronze uppercase">
            Artistry by TJ
          </Link>

          <div className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={`text-[10px] uppercase tracking-[0.3em] transition-colors relative group ${
                  location.pathname === link.href ? 'text-luxury-gold' : 'text-luxury-bronze'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 h-[1px] bg-luxury-gold transition-all duration-300 ${
                  location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            ))}
            <Link
              to="/booking"
              className="px-6 py-2 bg-luxury-bronze text-luxury-nude text-[10px] uppercase tracking-widest hover:bg-luxury-gold transition-all"
            >
              Reserve
            </Link>
          </div>

          <button
            onClick={() => setIsMenuOpen(true)}
            className="lg:hidden text-luxury-bronze p-2"
          >
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-[2000] bg-luxury-beige flex flex-col"
          >
            <div className="flex justify-between items-center px-8 py-4 md:px-12 md:py-6 border-b border-luxury-bronze/20">
              <span className="font-serif text-2xl uppercase text-luxury-bronze">Navigation</span>
              <button onClick={() => setIsMenuOpen(false)} className="text-luxury-bronze p-2">
                <X size={32} />
              </button>
            </div>

            <div className="flex-1 h-full flex flex-col overflow-y-auto justify-center px-8 md:px-12 py-6" data-lenis-prevent="true">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`${i<1?'mt-10': 'mt-6'}`}
                >
                  <Link
                    to={link.href}
                    className="font-serif text-7xl md:text-8xl text-luxury-bronze hover:italic hover:pl-4 transition-all flex items-center group"
                  >
                    {link.name}
                    <ArrowRight className="ml-4 opacity-0 group-hover:opacity-100 transition-opacity" size={40} />
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="px-8 py-6 border-t border-luxury-bronze/20 flex justify-between items-end">
              <div className="flex space-x-6">
                <Instagram className="text-luxury-bronze cursor-pointer hover:text-luxury-gold transition-colors" />
                <Mail className="text-luxury-bronze cursor-pointer hover:text-luxury-gold transition-colors" />
              </div>
              <p className="text-[10px] uppercase tracking-widest text-luxury-bronze/40">© 2025 TJ Artistry</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
