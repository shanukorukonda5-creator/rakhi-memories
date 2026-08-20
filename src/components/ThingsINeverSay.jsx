import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ThingsINeverSay() {
  const { config } = useLanguage();

  return (
    <section className="py-28 px-4 sm:px-6 lg:px-8 relative bg-gradient-to-b from-darkBg via-burgundy-950/60 to-darkBg overflow-hidden">
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-12 relative z-10 text-center">

        {/* Section Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-rose-300 text-xs uppercase tracking-widest font-semibold border border-rose-500/20">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500 animate-pulse" />
            <span>From The Heart</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream">
            Things I Don't Say Often… ❤️
          </h2>
          <p className="text-rose-200/70 text-sm sm:text-base max-w-xl mx-auto">
            Behind every argument and joke lies a truth I rarely express out loud.
          </p>
        </div>

        {/* Emotional Sequential Text Reveal Container */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-gold-500/25 shadow-2xl space-y-8 relative max-w-3xl mx-auto text-left sm:text-center">
          <Quote className="w-10 h-10 text-gold-400/20 absolute top-6 left-6" />
          
          <div className="space-y-6 pt-4">
            {config.thingsINeverSay.map((line, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, delay: idx * 0.25 }}
                className={`font-serif text-lg sm:text-2xl md:text-3xl leading-snug ${
                  idx === config.thingsINeverSay.length - 1
                    ? 'text-gold-300 font-bold text-xl sm:text-3xl pt-4 border-t border-rose-900/60 text-rose-gradient'
                    : 'text-cream/90 font-medium'
                }`}
              >
                "{line}"
              </motion.p>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 pt-6 text-xs text-rose-300/50 uppercase tracking-widest">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>With Unlimited Love Always</span>
            <Sparkles className="w-4 h-4 text-gold-400" />
          </div>
        </div>
      </div>
    </section>
  );
}
