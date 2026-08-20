import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';

export default function RakshaBandhan() {
  const { config } = useLanguage();
  const [rakhiTied, setRakhiTied] = useState(false);

  const handleTieRakhi = () => {
    setRakhiTied(true);

    // Trigger Heart & Sparkle Particle Confetti Explosion
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 7,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#D4AF37', '#9E2A4B', '#FFFDF9', '#F4C2C2']
      });
      confetti({
        particleCount: 7,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#D4AF37', '#9E2A4B', '#FFFDF9', '#F4C2C2']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <section id="rakhi" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-darkBg overflow-hidden">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-12 text-center relative z-10">

        {/* Section Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-gold-300 text-xs uppercase tracking-widest font-semibold border border-gold-500/30">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>Festival of Sacred Protection</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream">
            {config.rakshaBandhan.title}
          </h2>
        </div>

        {/* Rakhi Card Box */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold-500/30 shadow-2xl space-y-8 max-w-2xl mx-auto">
          
          {/* Animated Golden Framed Photo Box - Guaranteed No Cutting */}
          <div className="relative w-56 sm:w-64 h-72 sm:h-80 mx-auto flex items-center justify-center my-4">
            <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r from-gold-500/40 via-rose-500/40 to-gold-500/40 blur-xl ${rakhiTied ? 'animate-ping opacity-75' : 'animate-pulse-slow'}`} />
            
            <motion.div
              animate={{ rotate: [0, 2, -2, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="relative w-full h-full rounded-3xl border-4 border-gold-400/80 p-2.5 shadow-2xl overflow-hidden glass-card flex items-center justify-center bg-burgundy-950/90"
            >
              {/* Blurred Ambient Backdrop */}
              <img
                src={config.rakshaBandhan.rakhiImage || '/assets/rakhi_celebration.png'}
                alt=""
                className="absolute inset-0 w-full h-full object-cover filter blur-xl opacity-40 scale-110 pointer-events-none"
              />

              {/* Full Un-cropped Foreground Image */}
              <img
                src={config.rakshaBandhan.rakhiImage || '/assets/rakhi_celebration.png'}
                alt="Rakhi Celebration"
                className="relative z-10 max-h-full max-w-full object-contain rounded-2xl drop-shadow-2xl"
              />
            </motion.div>
          </div>

          {/* Quotes */}
          <div className="space-y-3">
            <p className="text-lg sm:text-xl font-serif text-cream italic">
              "{config.rakshaBandhan.quoteLine1}"
            </p>
            <p className="text-sm sm:text-base text-rose-200/90 font-light">
              "{config.rakshaBandhan.quoteLine2}"
            </p>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-gold-300 pt-2">
              {config.rakshaBandhan.mainGreeting}
            </h3>
          </div>

          {/* Tie Rakhi Interactive Action */}
          <div>
            {!rakhiTied ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleTieRakhi}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-gold-500 via-rose-600 to-gold-500 text-burgundy-900 font-bold text-lg shadow-xl border border-gold-300 glow-gold transition duration-300 cursor-pointer"
              >
                <span>{config.rakshaBandhan.buttonText}</span>
                <Sparkles className="w-5 h-5 text-burgundy-900" />
              </motion.button>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-2xl bg-rose-950/80 border border-gold-400 space-y-3"
              >
                <div className="flex items-center justify-center gap-2 text-gold-300 font-bold text-base">
                  <CheckCircle2 className="w-5 h-5 text-gold-400" />
                  <span>Rakhi Successfully Tied! 🪢✨</span>
                </div>
                <p className="text-cream text-base font-serif italic">
                  "{config.rakshaBandhan.revealedMessage}"
                </p>
              </motion.div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
