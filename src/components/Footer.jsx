import React from 'react';
import { Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { config } = useLanguage();

  return (
    <footer className="py-8 px-4 text-center border-t border-rose-900/40 bg-burgundy-950/90 text-xs text-rose-200/70 space-y-2">
      <div className="flex items-center justify-center gap-1.5 font-medium text-cream/90">
        <span>{config.footer.text}</span>
        <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500 animate-pulse" />
      </div>
      <p className="text-[11px] text-rose-300/60 uppercase tracking-widest font-mono">
        {config.footer.subtext}
      </p>
    </footer>
  );
}
