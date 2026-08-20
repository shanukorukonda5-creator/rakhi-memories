import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function MemoryCounter() {
  const { config } = useLanguage();

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative bg-burgundy-950/80 border-y border-gold-500/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {config.stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="space-y-2 glass-card rounded-2xl p-6 border border-rose-900/40 hover:border-gold-500/40"
            >
              <div className="font-serif text-4xl sm:text-5xl font-extrabold text-gold-gradient tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-rose-200 uppercase tracking-widest flex items-center justify-center gap-1">
                <span>{stat.label}</span>
                {index === 3 && <Heart className="w-4 h-4 fill-rose-500 text-rose-500 inline ml-1" />}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
