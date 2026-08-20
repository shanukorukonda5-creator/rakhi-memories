import React from 'react';
import { motion } from 'framer-motion';
import { Laugh, MessageCircle, HelpCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FunnyMoments() {
  const { config } = useLanguage();

  return (
    <section id="funny" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-darkBg">
      <div className="max-w-5xl mx-auto space-y-12">

        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-gold-300 text-xs uppercase tracking-widest font-semibold">
            <Laugh className="w-4 h-4 text-gold-400" />
            <span>Inside Jokes & Banter</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream">
            {config.funnyMoments.title}
          </h2>
          <p className="text-rose-200/70 text-sm sm:text-base max-w-xl mx-auto">
            {config.funnyMoments.subtitle}
          </p>
        </div>

        {/* Interactive Banter Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {config.funnyMoments.jokes.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass-card rounded-2xl p-6 border border-rose-900/40 hover:border-gold-500/40 shadow-lg space-y-4 relative overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{item.icon}</span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-rose-950 text-rose-300 border border-rose-500/20">
                  Inside Joke #{index + 1}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-start gap-2 text-gold-300 font-medium text-base">
                  <HelpCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <span>"{item.question}"</span>
                </div>
                <div className="flex items-start gap-2 text-rose-100/90 text-sm italic pl-7 border-l-2 border-rose-500/30">
                  <MessageCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                  <span>{item.answer}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
