import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Play } from 'lucide-react';

export default function LightboxModal({ item, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!item) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8 backdrop-blur-md"
        onClick={onClose}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-3 rounded-full bg-rose-900/60 border border-gold-500/30 text-gold-300 hover:scale-110 transition z-50"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Content */}
        <div
          className="relative max-w-4xl w-full max-h-[90vh] glass-card rounded-2xl border border-gold-500/40 overflow-hidden shadow-2xl flex flex-col md:flex-row"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Media View */}
          <div className="w-full md:w-2/3 bg-black flex items-center justify-center p-2">
            {item.type === 'video' ? (
              <video
                src={item.src}
                controls
                autoPlay
                playsInline
                className="max-h-[60vh] md:max-h-[80vh] w-auto max-w-full object-contain rounded-lg"
              />
            ) : (
              <img
                src={item.src}
                alt={item.title || 'Memory'}
                className="max-h-[60vh] md:max-h-[80vh] w-auto max-w-full object-contain rounded-lg"
              />
            )}
          </div>

          {/* Details Sidebar */}
          <div className="w-full md:w-1/3 p-6 flex flex-col justify-between space-y-4 bg-burgundy-950/80">
            <div className="space-y-3">
              {item.date && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950 border border-gold-500/30 text-xs text-gold-300 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-rose-400" />
                  <span>{item.date}</span>
                </div>
              )}
              <h3 className="font-serif text-2xl font-bold text-cream">
                {item.title}
              </h3>
              {item.caption && (
                <p className="text-rose-200/90 text-sm italic">
                  "{item.caption}"
                </p>
              )}
              {item.description && (
                <p className="text-cream/80 text-sm leading-relaxed pt-2 border-t border-rose-900/40">
                  {item.description}
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-rose-900/40 text-xs text-rose-300/60 uppercase tracking-widest text-right">
              Raksha Bandhan Memory
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
