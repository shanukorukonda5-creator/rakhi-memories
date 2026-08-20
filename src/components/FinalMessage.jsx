import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FinalMessage() {
  const { config } = useLanguage();
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative bg-darkBg overflow-hidden">
      <div className="max-w-4xl mx-auto space-y-12 text-center">

        {/* Cinematic Framed Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-xl mx-auto"
        >
          <div className="absolute -inset-2 bg-gradient-to-r from-gold-500/40 via-rose-500/40 to-gold-500/40 rounded-3xl blur-md opacity-80 animate-pulse-slow" />
          <div className="relative rounded-2xl overflow-hidden border-2 border-gold-400/50 shadow-2xl glass-card p-3">
            <div className="relative rounded-xl overflow-hidden min-h-[300px] sm:min-h-[380px] bg-burgundy-950/90 flex items-center justify-center p-3">
              <img
                src={config.finalPhoto.image}
                alt=""
                className="absolute inset-0 w-full h-full object-cover filter blur-xl opacity-40 scale-110 pointer-events-none"
              />
              <img
                src={config.finalPhoto.image}
                alt="Final Memory Photo"
                className="relative z-10 max-h-[350px] sm:max-h-[420px] max-w-full object-contain rounded-lg drop-shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-darkBg/60 via-transparent to-transparent pointer-events-none z-15" />
            </div>
          </div>
        </motion.div>

        {/* Text Statements */}
        <div className="space-y-4 max-w-2xl mx-auto">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-cream">
            "{config.finalPhoto.line1}"
          </h3>
          <p className="text-base sm:text-xl text-rose-200/90 font-light italic">
            "{config.finalPhoto.line2}"
          </p>
          <div className="pt-4 flex items-center justify-center gap-2 text-gold-300 font-medium text-lg">
            <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
            <span>{config.finalPhoto.tagline}</span>
            <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
          </div>
        </div>

      </div>
    </section>
  );
}
