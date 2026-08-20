import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, ArrowRight, Globe, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function IntroScreen({ onEnter }) {
  const [step, setStep] = useState(0);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const { language, setLanguage, config } = useLanguage();

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 1200);
    const timer2 = setTimeout(() => setStep(2), 3200);
    const timer3 = setTimeout(() => setStep(3), 5200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const handleOpenLanguageSelection = () => {
    setShowLanguageModal(true);
  };

  const handleSelectLanguageAndProceed = (selectedLang) => {
    setLanguage(selectedLang);
    setShowLanguageModal(false);
    onEnter();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1 } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-darkBg px-6 text-center overflow-hidden select-none"
    >
      {/* Background Floating Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gold-400 animate-float-particle"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 8 + 6}s`,
              animationDelay: `${Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Skip Button */}
      <button
        onClick={handleOpenLanguageSelection}
        className="absolute top-6 right-6 text-xs text-rose-300/70 hover:text-rose-300 px-3.5 py-1.5 rounded-full border border-rose-500/20 glass-pill transition flex items-center gap-1.5"
      >
        <Globe className="w-3.5 h-3.5 text-gold-400" />
        <span>{config.intro.skipText} ✕</span>
      </button>

      <div className="max-w-xl space-y-8 z-10">
        {/* Step 1: Special Sister Greeting */}
        <AnimatePresence mode="wait">
          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="flex items-center justify-center gap-2 text-rose-400 font-medium text-lg md:text-xl tracking-wide uppercase"
            >
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-pulse" />
              <span>{config.intro.title}</span>
              <Heart className="w-5 h-5 fill-rose-500 text-rose-500 animate-pulse" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Step 2: Subtitle Line 1 */}
        {step >= 2 && (
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream leading-tight"
          >
            "{config.intro.subtitles[0]}"
          </motion.h1>
        )}

        {/* Step 3: Subtitle Line 2 & Glowing Button */}
        {step >= 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-8"
          >
            <p className="text-lg sm:text-xl text-rose-200/90 font-light italic">
              "{config.intro.subtitles[1]}"
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleOpenLanguageSelection}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-rose-600 via-burgundy-600 to-rose-600 text-white font-medium text-lg shadow-lg shadow-rose-950/60 border border-gold-500/30 glow-gold transition duration-300 cursor-pointer"
            >
              <span>{config.intro.buttonText}</span>
              <ArrowRight className="w-5 h-5 text-gold-400 animate-pulse" />
            </motion.button>
          </motion.div>
        )}
      </div>

      <div className="absolute bottom-8 text-xs text-rose-300/40 tracking-widest uppercase">
        A Special Gift for {config.sisterName}
      </div>

      {/* LANGUAGE SELECTION MODAL */}
      <AnimatePresence>
        {showLanguageModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 px-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-card rounded-3xl p-8 max-w-md w-full border-2 border-gold-400/60 shadow-2xl space-y-6 text-center bg-burgundy-950/95"
            >
              <div className="w-14 h-14 mx-auto rounded-full bg-rose-900/60 border border-gold-400/50 flex items-center justify-center text-gold-300 shadow-lg">
                <Globe className="w-7 h-7 text-gold-400 animate-spin-slow" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-cream">
                  Choose Language / భాషను ఎంచుకోండి 🌸
                </h3>
                <p className="text-xs sm:text-sm text-rose-200/80">
                  Select your preferred language to experience our special Raksha Bandhan story.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                {/* English Option */}
                <button
                  onClick={() => handleSelectLanguageAndProceed('en')}
                  className={`w-full p-4 rounded-2xl border flex items-center justify-between transition duration-300 cursor-pointer ${
                    language === 'en'
                      ? 'bg-rose-600/90 border-gold-400 text-white shadow-lg glow-gold'
                      : 'glass-card border-rose-500/30 text-cream hover:border-gold-400/60 hover:bg-rose-900/40'
                  }`}
                >
                  <div className="flex items-center gap-3 text-left">
                    <span className="text-2xl">🇬🇧</span>
                    <div>
                      <div className="font-bold text-base">English</div>
                      <div className="text-xs text-rose-100/70">Original English Experience</div>
                    </div>
                  </div>
                  {language === 'en' && <Check className="w-5 h-5 text-gold-300 font-bold" />}
                </button>

                {/* Telugu Option */}
                <button
                  onClick={() => handleSelectLanguageAndProceed('te')}
                  className={`w-full p-4 rounded-2xl border flex items-center justify-between transition duration-300 cursor-pointer ${
                    language === 'te'
                      ? 'bg-rose-600/90 border-gold-400 text-white shadow-lg glow-gold'
                      : 'glass-card border-rose-500/30 text-cream hover:border-gold-400/60 hover:bg-rose-900/40'
                  }`}
                >
                  <div className="flex items-center gap-3 text-left">
                    <span className="text-2xl">🇮🇳</span>
                    <div>
                      <div className="font-bold text-base">తెలుగు (Telugu)</div>
                      <div className="text-xs text-rose-100/70">మన మధుర జ్ఞాపకాల కథను తెలుగులో చదవండి</div>
                    </div>
                  </div>
                  {language === 'te' && <Check className="w-5 h-5 text-gold-300 font-bold" />}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
