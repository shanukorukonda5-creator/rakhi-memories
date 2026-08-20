import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, Image as ImageIcon, Filter, Play, Maximize2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function MemoryVault({ onOpenLightbox }) {
  const { config } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Childhood', 'Family', 'Funny', 'Celebrations', 'Recent'];

  const filteredItems = activeFilter === 'All'
    ? config.memoryVault
    : config.memoryVault.filter(item => item.category === activeFilter);

  return (
    <section id="vault" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-darkBg/95">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-rose-300 text-xs uppercase tracking-widest font-semibold">
            <Film className="w-4 h-4 text-gold-400" />
            <span>Digital Memories Book Vault</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream">
            Our Memory Vault 📷🎥
          </h2>
          <p className="text-rose-200/70 text-sm sm:text-base max-w-xl mx-auto">
            Browse through our curated library of photos, clips, and memories.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeFilter === cat
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/40 border border-gold-400/40 scale-105'
                  : 'glass-pill text-cream/70 hover:text-gold-300 hover:bg-rose-900/40 border border-rose-900/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Filterable Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => onOpenLightbox(item)}
                className="group relative glass-card rounded-2xl overflow-hidden cursor-pointer border border-rose-900/40 hover:border-gold-500/50 shadow-lg flex flex-col justify-between"
              >
                {/* Image Viewport Container */}
                <div className="relative h-64 sm:h-72 bg-burgundy-950/90 overflow-hidden flex items-center justify-center p-3">
                  {item.type === 'video' ? (
                    <div className="w-full h-full relative flex items-center justify-center">
                      <video
                        src={item.src}
                        poster={item.poster || '/assets/forever_bond_wedding.png'}
                        muted
                        playsInline
                        preload="metadata"
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition duration-500 rounded-lg"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10">
                        <div className="w-12 h-12 rounded-full bg-rose-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                          <Play className="w-6 h-6 fill-white ml-1" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <img
                        src={item.src}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover filter blur-lg opacity-30 pointer-events-none"
                      />
                      <img
                        src={item.src}
                        alt={item.title}
                        className="relative z-10 max-h-full max-w-full object-contain rounded-lg group-hover:scale-105 transition duration-500 drop-shadow-md"
                        loading="lazy"
                      />
                    </>
                  )}

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-20">
                    <span className="text-[10px] uppercase font-semibold px-2.5 py-1 rounded-full bg-burgundy-950/90 text-gold-300 border border-gold-500/30 shadow-md">
                      {item.category}
                    </span>
                    <div className="p-1.5 rounded-full bg-darkBg/80 text-cream/70 group-hover:text-gold-300 z-20 shadow-md">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </div>

                {/* Dedicated Card Footer Info Box - Guaranteed No Text Overlap */}
                <div className="p-4 bg-burgundy-950/90 border-t border-rose-900/40 space-y-1 z-20">
                  <h3 className="text-sm font-bold text-cream group-hover:text-rose-300 transition line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gold-400/90 font-medium">
                    {item.date}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
