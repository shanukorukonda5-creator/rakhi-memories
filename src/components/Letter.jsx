import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Heart, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Letter() {
  const { config } = useLanguage();
  return (
    <section id="letter" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-darkBg">
      <div className="max-w-4xl mx-auto space-y-12">

        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-rose-300 text-xs uppercase tracking-widest font-semibold">
            <Mail className="w-4 h-4 text-gold-400" />
            <span>Handwritten Expressions</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream">
            {config.letter.title}
          </h2>
          <p className="text-rose-200/70 text-sm sm:text-base max-w-xl mx-auto">
            A heartfelt letter written just for you.
          </p>
        </div>

        {/* Physical Paper Card Envelope Effect */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative max-w-2xl mx-auto"
        >
          {/* Subtle Outer Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-gold-500/30 via-rose-500/30 to-gold-500/30 rounded-3xl blur-lg opacity-70" />

          {/* Paper Letter Card */}
          <div className="glass-card rounded-3xl p-8 sm:p-14 border border-gold-500/30 shadow-2xl space-y-8 bg-burgundy-950/90 relative overflow-hidden">
            
            {/* Top Stamp / Heart Seal */}
            <div className="font-serif text-xl sm:text-2xl text-gold-300 font-bold">
              {config.letter.salutation}
            </div>

            {/* Letter Body Paragraphs */}
            <div className="space-y-6 text-cream/90 text-base sm:text-lg leading-relaxed font-serif font-light">
              {config.letter.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Signature Block */}
            <div className="pt-6 border-t border-rose-900/50 flex flex-col items-end space-y-1">
              <span className="text-rose-200/80 text-sm italic font-serif">
                {config.letter.closing}
              </span>
              <span className="font-serif text-xl font-bold text-gold-300">
                {config.letter.signature}
              </span>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
