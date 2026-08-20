import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function MemoryCards() {
  const { config } = useLanguage();

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative bg-darkBg/90">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-rose-300 text-xs uppercase tracking-widest font-semibold">
            <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
            <span>Unforgettable Highlights</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream">
            Little Moments, Big Memories 💕
          </h2>
          <p className="text-rose-200/70 text-sm sm:text-base max-w-xl mx-auto">
            The special highlights that shaped our childhood and defined our friendship.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.memoryCards.map((card, index) => (
            <motion.div
              key={card.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between border border-rose-900/40 hover:border-gold-500/50 shadow-lg group transition duration-300"
            >
              <div className="space-y-4">
                {/* Category Pill */}
                <div className="inline-block px-3 py-1 rounded-full bg-burgundy-900/80 border border-gold-500/30 text-gold-300 text-xs font-semibold">
                  {card.category}
                </div>

                {/* Card Image Thumbnail - No Image Cutting */}
                <div className="rounded-xl overflow-hidden h-52 sm:h-60 border border-rose-500/20 relative bg-burgundy-950/90 flex items-center justify-center p-2">
                  <img
                    src={card.image}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover filter blur-lg opacity-30 pointer-events-none"
                  />
                  <img
                    src={card.image}
                    alt={card.title}
                    className="relative z-10 max-h-full max-w-full object-contain rounded-lg group-hover:scale-105 transition duration-500 drop-shadow-md"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-darkBg/60 to-transparent pointer-events-none z-15" />
                </div>

                {/* Title & Story */}
                <h3 className="font-serif text-xl font-bold text-cream group-hover:text-rose-300 transition">
                  {card.title}
                </h3>
                <p className="text-rose-100/80 text-sm leading-relaxed">
                  "{card.story}"
                </p>
              </div>

              {/* Bottom Decorative Line */}
              <div className="pt-4 mt-4 border-t border-rose-900/40 flex items-center justify-between text-xs text-rose-300/60">
                <span>Special Memory #{index + 1}</span>
                <Sparkles className="w-3.5 h-3.5 text-gold-400 opacity-0 group-hover:opacity-100 transition" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
