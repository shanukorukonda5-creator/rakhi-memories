import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const { config } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = config.hero.slideshow;

  // Auto-play slideshow every 3.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="hero" className="relative min-h-screen pt-24 pb-16 flex flex-col justify-center items-center overflow-hidden">
      {/* Background Soft Glow Radial Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Info Block */}
      <div className="max-w-4xl mx-auto text-center space-y-6 px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Top Floating Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill border border-gold-500/30 text-gold-300 text-xs sm:text-sm font-medium tracking-wide"
        >
          <Sparkles className="w-4 h-4 text-gold-400 animate-spin-slow" />
          <span>A Dedicated Raksha Bandhan Memories Book</span>
          <Heart className="w-4 h-4 text-rose-400 fill-rose-500" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-cream leading-tight"
        >
          <span>{config.hero.title}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-rose-100/80 font-light max-w-2xl mx-auto leading-relaxed"
        >
          {config.hero.subtitle}
        </motion.p>
      </div>

      {/* FULL-WIDTH CINEMATIC SLIDESHOW CAROUSEL */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="w-full relative my-8 group overflow-hidden"
      >
        <div className="relative w-full h-[55vh] sm:h-[65vh] md:h-[75vh] lg:h-[80vh] bg-burgundy-950/90 shadow-2xl overflow-hidden flex items-center justify-center">
          
          {/* Slideshow Image Container */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              className="absolute inset-0 w-full h-full flex items-center justify-center"
            >
              {/* Ambient Backdrop Blurred Copy */}
              <img
                src={slides[currentSlide].src}
                alt=""
                className="absolute inset-0 w-full h-full object-cover filter blur-2xl opacity-40 scale-110 pointer-events-none"
              />

              {/* Main Crisp Foreground Image - 100% Visible */}
              <motion.img
                src={slides[currentSlide].src}
                alt={slides[currentSlide].title}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 max-h-full max-w-full object-contain p-2 sm:p-4 drop-shadow-2xl rounded-xl"
              />
            </motion.div>
          </AnimatePresence>

          {/* Vignette Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-transparent to-darkBg/50 opacity-80 pointer-events-none z-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-darkBg/40 via-transparent to-darkBg/40 pointer-events-none z-15" />

          {/* Left / Right Large Banner Arrows */}
          <button
            onClick={prevSlide}
            aria-label="Previous Slide"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-darkBg/70 text-gold-300 hover:bg-rose-900/90 hover:scale-110 transition backdrop-blur-md border border-gold-500/30 shadow-2xl z-20"
          >
            <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next Slide"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 sm:p-4 rounded-full bg-darkBg/70 text-gold-300 hover:bg-rose-900/90 hover:scale-110 transition backdrop-blur-md border border-gold-500/30 shadow-2xl z-20"
          >
            <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          {/* Banner Title & Pagination Dots */}
          <div className="absolute bottom-6 left-6 right-6 sm:left-12 sm:right-12 flex flex-col sm:flex-row items-center justify-between gap-4 z-20">
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-bold px-3 py-1.5 rounded-full bg-rose-950/90 border border-gold-500/40 text-gold-300 uppercase tracking-widest shadow-lg">
                {slides[currentSlide].title}
              </span>
              <span className="text-xs text-cream/70 font-mono hidden sm:inline">
                {currentSlide + 1} / {slides.length}
              </span>
            </div>

            {/* Pagination Indicators */}
            <div className="flex items-center gap-2 bg-darkBg/60 px-4 py-2 rounded-full border border-rose-500/20 backdrop-blur-sm">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-500 ${
                    currentSlide === i ? 'w-8 bg-gold-400 shadow-glow' : 'w-2.5 bg-cream/40 hover:bg-cream/70'
                  }`}
                />
              ))}
            </div>
          </div>

        </div>
      </motion.div>

      {/* Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="flex flex-col items-center gap-2 z-10"
      >
        <a
          href="#story"
          className="flex flex-col items-center text-xs sm:text-sm font-medium text-rose-300/80 hover:text-gold-300 transition duration-300 gap-1.5 group"
        >
          <span>{config.hero.scrollCue}</span>
          <ChevronDown className="w-5 h-5 text-gold-400 animate-bounce group-hover:text-gold-300" />
        </a>
      </motion.div>
    </section>
  );
}
