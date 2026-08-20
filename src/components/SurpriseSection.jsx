import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart, Sparkles, X, Headphones, PackageCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';

export default function SurpriseSection() {
  const { config } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);

  const openSurprise = () => {
    setIsOpen(true);
    setStep(0);

    // Sequence of animation steps
    setTimeout(() => setStep(1), 1000);
    setTimeout(() => setStep(2), 2600);
    setTimeout(() => setStep(3), 4200);
    setTimeout(() => setStep(4), 5800);
    setTimeout(() => {
      setStep(5);
      // Fireworks confetti
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#D4AF37', '#9E2A4B', '#FFFDF9', '#F4C2C2']
      });
    }, 7400);
    setTimeout(() => {
      setStep(6); // Step 6 reveals the Earbuds Gift Display!
      confetti({
        particleCount: 60,
        angle: 90,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#D4AF37', '#F3E5AB']
      });
    }, 9200);
  };

  const closeSurprise = () => {
    setIsOpen(false);
    setStep(0);
  };

  return (
    <section id="surprise" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-darkBg text-center">
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-gold-300 text-xs uppercase tracking-widest font-semibold">
            <Gift className="w-4 h-4 text-gold-400" />
            <span>The Grand Finale & Gift</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream">
            Ready for a Surprise? ✨
          </h2>
          <p className="text-rose-200/70 text-sm sm:text-base">
            Click below to unlock one last special message and your Raksha Bandhan gift.
          </p>
        </div>

        {/* Large Glowing Surprise Button */}
        <div>
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            onClick={openSurprise}
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-rose-600 via-gold-500 to-rose-600 text-burgundy-950 font-bold text-xl shadow-2xl border-2 border-gold-300 glow-gold transition duration-300 cursor-pointer"
          >
            <span>{config.surprise.buttonText}</span>
            <Gift className="w-6 h-6 text-burgundy-950 animate-bounce" />
          </motion.button>
        </div>
      </div>

      {/* Fullscreen Surprise Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 px-6 text-center overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={closeSurprise}
              className="fixed top-6 right-6 p-3 rounded-full bg-rose-900/80 border border-gold-500/30 text-gold-300 hover:scale-110 transition z-50 shadow-lg"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Floating Hearts Background */}
            <div className="fixed inset-0 pointer-events-none opacity-50">
              {[...Array(25)].map((_, i) => (
                <div
                  key={i}
                  className="absolute text-rose-500 animate-float-particle"
                  style={{
                    fontSize: `${Math.random() * 24 + 14}px`,
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDuration: `${Math.random() * 6 + 6}s`
                  }}
                >
                  ❤️
                </div>
              ))}
            </div>

            {/* Step-by-Step Message Reveal & Final Gift Card */}
            <div className="max-w-2xl mx-auto space-y-8 z-10 py-16 my-auto">
              {step >= 1 && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-serif text-xl sm:text-2xl text-rose-200"
                >
                  "{config.surprise.messages[0]}"
                </motion.p>
              )}

              {step >= 2 && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-serif text-xl sm:text-2xl text-rose-100"
                >
                  "{config.surprise.messages[1]}"
                </motion.p>
              )}

              {step >= 3 && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-serif text-2xl sm:text-3xl font-bold text-gold-300"
                >
                  "{config.surprise.messages[2]}"
                </motion.p>
              )}

              {step >= 4 && (
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-serif text-2xl sm:text-3xl font-bold text-rose-400"
                >
                  "{config.surprise.messages[3]}"
                </motion.p>
              )}

              {step >= 5 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="pt-4 space-y-2"
                >
                  <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-gold-gradient">
                    {config.surprise.finalGreeting}
                  </h2>
                </motion.div>
              )}

              {/* Step 6: EARBUDS GIFT REVEAL */}
              {step >= 6 && (
                <motion.div
                  initial={{ opacity: 0, y: 40, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
                  className="glass-card rounded-3xl p-6 sm:p-8 border-2 border-gold-400/80 shadow-2xl glow-gold max-w-md mx-auto space-y-6 bg-burgundy-950/90 relative"
                >
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-rose-900/80 border border-gold-400 text-gold-300 text-xs font-bold uppercase tracking-wider">
                    <PackageCheck className="w-4 h-4 text-gold-400" />
                    <span>Your Rakhi Gift Is Unlocked!</span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cream">
                    {config.surprise.gift.title}
                  </h3>

                  {/* Earbuds Gift Photo Container */}
                  <div className="relative rounded-2xl overflow-hidden border-2 border-gold-400/50 p-3 bg-darkBg shadow-xl">
                    <img
                      src={config.surprise.gift.image}
                      alt="Earbuds Gift for Sister"
                      className="w-full h-auto object-contain rounded-xl max-h-64 mx-auto transform hover:scale-105 transition duration-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <p className="text-gold-300 font-bold text-base">
                      {config.surprise.gift.subtitle}
                    </p>
                    <p className="text-rose-100/90 text-sm italic leading-relaxed">
                      "{config.surprise.gift.description}"
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-1.5 pt-2 text-xs text-gold-400 font-medium">
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
                    <span>Made With Love For {config.sisterName}</span>
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
                  </div>
                </motion.div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
