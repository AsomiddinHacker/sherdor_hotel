'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Star, Phone } from 'lucide-react';
import Link from 'next/link';
import { contactPhoneHref } from '@/lib/contact';

const navLinks = [
  { href: '#about', label: 'Biz haqimizda' },
  { href: '#rooms', label: 'Xonalar' },
  { href: '#amenities', label: 'Xizmatlar' },
  { href: '#booking', label: 'Band qilish' },
  { href: '#contact', label: 'Aloqa' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMobileOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveLink(href);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-midnight/80 backdrop-blur-xl border-b border-gold/10 shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            
            {/* Logo */}
            <motion.a
              href="#"
              className="flex items-center gap-2.5 group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center shadow-[0_0_15px_rgba(250,204,21,0.4)]">
                  <Star className="w-4 h-4 text-midnight fill-midnight" />
                </div>
                <div className="absolute -inset-1 bg-gold/20 rounded-xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="flex flex-col leading-none">
                <span
                  className="text-lg font-bold tracking-wider text-gold shimmer-text"
                  style={{ fontFamily: 'Cinzel, serif' }}
                >
                  SHERDOR
                </span>
                <span className="text-[9px] tracking-[0.3em] text-silk uppercase mt-0.5">
                  HOTEL & SPA
                </span>
              </div>
            </motion.a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.3 }}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 rounded-lg group ${
                    activeLink === link.href
                      ? 'text-gold'
                      : 'text-slate-300 hover:text-gold'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  <span className="absolute inset-0 bg-gold/0 group-hover:bg-gold/5 rounded-lg transition-colors duration-200" />
                  {activeLink === link.href && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold rounded-full"
                    />
                  )}
                </motion.a>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={contactPhoneHref}
                className="flex items-center gap-2 px-3 py-2 text-sm text-silk hover:text-gold transition-colors duration-200"
              >
                <Phone className="w-4 h-4" />
                <span className="text-xs font-medium tracking-wide">Qo'ng'iroq</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg glass"
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.95 }}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="w-5 h-5 text-gold" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="w-5 h-5 text-gold" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-midnight/80 backdrop-blur-sm z-40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 bottom-0 w-72 z-50 bg-midnight-50/95 backdrop-blur-xl border-l border-gold/10 shadow-[-20px_0_50px_rgba(0,0,0,0.5)]"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gold/10">
                  <span
                    className="text-lg font-bold text-gold"
                    style={{ fontFamily: 'Cinzel, serif' }}
                  >
                    SHERDOR
                  </span>
                  <button onClick={() => setMobileOpen(false)} className="p-2">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>

                {/* Links */}
                <nav className="flex flex-col gap-1 p-4 flex-1">
                  {navLinks.map((link, i) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ x: 30, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.07 }}
                      onClick={() => handleNavClick(link.href)}
                      className="flex items-center gap-3 px-4 py-3.5 text-sm font-medium text-slate-300 hover:text-gold rounded-xl hover:bg-gold/5 transition-all duration-200 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold/30 group-hover:bg-gold transition-colors" />
                      {link.label}
                    </motion.a>
                  ))}
                </nav>

                {/* Footer Actions */}
                <div className="p-4 border-t border-gold/10 space-y-3">
                  <a
                    href={contactPhoneHref}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-gold/20 text-sm text-silk hover:text-gold hover:border-gold/40 transition-all duration-200"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Qo'ng'iroq qiling</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
