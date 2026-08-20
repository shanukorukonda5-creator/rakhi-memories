import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ChevronDown, Calendar, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function StoryTimeline() {
  const { config } = useLanguage();
  const [expandedIndex, setExpandedIndex] = useState(0);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section id="story" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-darkBg/80">
      <div className="max-w-5xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-rose-300 text-xs uppercase tracking-widest font-semibold">
            <BookOpen className="w-4 h-4 text-gold-400" />
            <span>Timeline of Love & Fights</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream">
            Our Story 🫶
          </h2>
          <p className="text-rose-200/70 text-sm sm:text-base max-w-xl mx-auto">
            Click on any chapter to unfold the memories from our journey together.
          </p>
        </div>

        {/* Timeline Cards Container */}
        <div className="relative border-l-2 border-rose-900/60 ml-4 sm:ml-32 md:ml-40 space-y-10">
          {config.storyTimeline.map((item, idx) => {
            const isExpanded = expandedIndex === idx;

            return (
              <motion.div
                key={item.chapter}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative pl-6 sm:pl-10"
              >
                {/* Timeline Dot Indicator */}
                <div
                  onClick={() => toggleExpand(idx)}
                  className={`absolute -left-[17px] top-4 w-8 h-8 rounded-full border-2 cursor-pointer flex items-center justify-center transition-all duration-300 ${
                    isExpanded
                      ? 'bg-rose-600 border-gold-400 shadow-lg shadow-rose-600/50 scale-110'
                      : 'bg-burgundy-900 border-rose-500/50 hover:border-gold-400'
                  }`}
                >
                  <span className="text-xs text-white font-bold">{idx + 1}</span>
                </div>

                {/* Date Label on Desktop */}
                <div className="hidden sm:block absolute -left-36 md:-left-44 top-4 text-right w-28 md:w-36">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-burgundy-900/90 text-rose-300 border border-rose-500/20">
                    {item.period}
                  </span>
                </div>

                {/* Chapter Card */}
                <div
                  className={`glass-card rounded-2xl p-6 sm:p-8 cursor-pointer transition-all duration-300 border ${
                    isExpanded ? 'border-gold-500/50 shadow-xl' : 'border-rose-900/40 hover:border-rose-500/30'
                  }`}
                  onClick={() => toggleExpand(idx)}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                          {item.chapter}
                        </span>
                        <span className="sm:hidden text-xs text-rose-300 bg-burgundy-900 px-2 py-0.5 rounded border border-rose-500/20">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-cream mt-1">
                        {item.title}
                      </h3>
                      <p className="text-rose-100/80 text-sm sm:text-base mt-2">
                        {item.shortDesc}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-gold-400 text-xs font-medium self-end sm:self-center">
                      <span>{isExpanded ? 'Read Less' : 'Read Full Story'}</span>
                      <ChevronDown
                        className={`w-4 h-4 transform transition-transform duration-300 ${
                          isExpanded ? 'rotate-180 text-rose-400' : ''
                        }`}
                      />
                    </div>
                  </div>

                  {/* Expandable Story Detail */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4 }}
                        className="pt-6 mt-6 border-t border-rose-900/50 grid grid-cols-1 md:grid-cols-5 gap-6 items-center"
                      >
                        <div className="md:col-span-3 space-y-3">
                          <p className="text-cream/90 text-sm sm:text-base leading-relaxed italic">
                            "{item.fullStory}"
                          </p>
                          <div className="inline-block px-3 py-1 rounded bg-rose-950/60 border border-gold-500/20 text-xs text-gold-300">
                            Tag: {item.tag}
                          </div>
                        </div>

                        <div className="md:col-span-2 rounded-xl overflow-hidden border border-gold-500/30 shadow-md bg-burgundy-950/90 relative flex items-center justify-center p-2 min-h-[180px]">
                          <img
                            src={item.image}
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover filter blur-lg opacity-30 pointer-events-none"
                          />
                          <img
                            src={item.image}
                            alt={item.title}
                            className="relative z-10 max-h-48 max-w-full object-contain rounded-lg drop-shadow-md hover:scale-105 transition duration-500"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
