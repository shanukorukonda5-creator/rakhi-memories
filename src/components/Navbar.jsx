import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Menu, X, Globe, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar({ isPlaying, toggleMusic }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, toggleLanguage, config } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLabels = config.navbar || {
    home: 'Home',
    story: 'Our Story',
    memories: 'Memories',
    rakhi: 'Raksha Bandhan',
    vault: 'Vault',
    letter: 'Letter'
  };

  const navLinks = [
    { name: navLabels.home || 'Home', href: '#hero' },
    { name: navLabels.story || 'Our Story', href: '#story' },
    { name: navLabels.memories || 'Memories', href: '#gallery' },
    { name: navLabels.rakhi || 'Raksha Bandhan', href: '#rakhi' },
    { name: navLabels.vault || 'Vault', href: '#vault' },
    { name: navLabels.letter || 'Letter', href: '#letter' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled ? 'glass-nav py-3 shadow-lg shadow-black/40' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-rose-900/60 border border-rose-500/30 flex items-center justify-center group-hover:scale-110 transition duration-300">
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
          </div>
          <span className="font-serif text-lg font-bold text-cream group-hover:text-rose-300 transition">
            {config.sisterName} & {config.brotherName}
          </span>
        </a>

        {/* Desktop Links & Controls */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-cream/80 hover:text-gold-300 hover:scale-105 transition-all duration-200"
            >
              {link.name}
            </a>
          ))}

          {/* Language Switcher Toggle */}
          <div className="flex items-center bg-rose-950/80 border border-gold-500/40 rounded-full p-1 shadow-md">
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
                language === 'en'
                  ? 'bg-rose-600 text-white shadow-glow'
                  : 'text-cream/60 hover:text-cream'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('te')}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
                language === 'te'
                  ? 'bg-rose-600 text-white shadow-glow'
                  : 'text-cream/60 hover:text-cream'
              }`}
            >
              తెలుగు
            </button>
          </div>

          {/* Ambient Sound Toggle */}
          <button
            onClick={toggleMusic}
            title="Toggle Ambient Music"
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-900/40 border border-rose-500/30 text-xs text-rose-200 hover:bg-rose-800/60 transition"
          >
            {isPlaying ? (
              <>
                <Volume2 className="w-4 h-4 text-gold-400 animate-pulse" />
                <span>Sound On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-cream/60" />
                <span>Sound Off</span>
              </>
            )}
          </button>
        </nav>

        {/* Mobile Hamburger Controls */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Mobile Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="px-2.5 py-1 rounded-full bg-rose-950/90 border border-gold-500/40 text-xs font-bold text-gold-300"
          >
            {language === 'en' ? 'EN' : 'తెలుగు'}
          </button>

          <button
            onClick={toggleMusic}
            aria-label="Toggle Sound"
            className="p-2 rounded-full bg-rose-900/40 border border-rose-500/30 text-rose-200"
          >
            {isPlaying ? <Volume2 className="w-4 h-4 text-gold-400" /> : <VolumeX className="w-4 h-4 text-cream/60" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open Navigation Menu"
            className="p-2 rounded-lg bg-burgundy-800/80 border border-gold-500/20 text-cream focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-rose-400" /> : <Menu className="w-6 h-6 text-gold-400" />}
          </button>
        </div>
      </div>

      {/* Mobile Animated Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass-nav border-b border-gold-500/20 px-6 py-6 space-y-4"
          >
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-cream/90 hover:text-gold-300 py-1 transition"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
