import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Maximize2, Calendar } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function ChildhoodGallery({ onOpenLightbox }) {
  const { config } = useLanguage();

  return (
    <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-darkBg">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-pill text-rose-300 text-xs uppercase tracking-widest font-semibold">
            <Camera className="w-4 h-4 text-gold-400" />
            <span>Nostalgic Moments</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-cream">
            Our Childhood 📸
          </h2>
          <p className="text-rose-200/70 text-sm sm:text-base max-w-xl mx-auto">
            Click any picture to open full screen. Back when life was simpler and every day was an adventure.
          </p>
        </div>

        {/* Masonry / Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {config.childhoodMemories.map((photo, index) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onClick={() => onOpenLightbox(photo)}
              className="group relative glass-card rounded-2xl overflow-hidden cursor-pointer border border-rose-900/40 hover:border-gold-500/50 shadow-xl transition-all duration-500 hover:-translate-y-1.5"
            >
              {/* Image Container with Ambient Backdrop - No Image Cutting */}
              <div className="relative min-h-[320px] sm:min-h-[380px] md:min-h-[420px] bg-burgundy-950/90 overflow-hidden flex items-center justify-center p-3">
                {/* Ambient Blurred Backdrop */}
                <img
                  src={photo.src}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover filter blur-xl opacity-40 scale-110 pointer-events-none"
                />

                {/* Main Crisp Full Image - 100% Visible */}
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="relative z-10 max-h-[350px] sm:max-h-[400px] w-auto max-w-full object-contain transform group-hover:scale-105 transition duration-500 ease-out drop-shadow-2xl rounded-lg"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-transparent to-transparent opacity-60 pointer-events-none z-15" />

                {/* Date Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-burgundy-950/90 border border-gold-500/30 text-xs text-gold-300 font-medium z-20 shadow-lg">
                  <Calendar className="w-3.5 h-3.5 text-rose-400" />
                  <span>{photo.date}</span>
                </div>

                {/* Lightbox Expand Icon */}
                <div className="absolute top-4 right-4 p-2 rounded-full bg-darkBg/70 text-cream/70 group-hover:text-gold-300 group-hover:scale-110 transition z-20 shadow-lg">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Photo Caption & Description */}
              <div className="p-6 space-y-2">
                <h3 className="font-serif text-xl font-bold text-cream group-hover:text-rose-300 transition">
                  {photo.title}
                </h3>
                <p className="text-rose-200/90 text-sm italic">
                  "{photo.caption}"
                </p>
                {photo.description && (
                  <p className="text-xs text-cream/70 pt-2 border-t border-rose-900/40 line-clamp-2">
                    {photo.description}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
