import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Music, Disc } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function MusicPlayer({ isPlaying, setIsPlaying }) {
  const { config } = useLanguage();
  const [volume, setVolume] = useState(0.5);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);
  const audioCtxRef = useRef(null);
  const synthIntervalRef = useRef(null);

  // Initialize audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Web Audio Soft Ambient Synthesizer Fallback if audio URL fails or is used
  const startSynthMelody = () => {
    try {
      if (!audioCtxRef.current) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        audioCtxRef.current = new AudioContext();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      const notes = [261.63, 329.63, 392.00, 523.25, 440.00, 349.23]; // C, E, G, C5, A, F
      let noteIndex = 0;

      synthIntervalRef.current = setInterval(() => {
        if (!audioCtxRef.current) return;
        const osc = audioCtxRef.current.createOscillator();
        const gain = audioCtxRef.current.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(notes[noteIndex % notes.length], audioCtxRef.current.currentTime);
        
        gain.gain.setValueAtTime(0, audioCtxRef.current.currentTime);
        gain.gain.linearRampToValueAtTime(0.08 * volume, audioCtxRef.current.currentTime + 0.5);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtxRef.current.currentTime + 3.0);

        osc.connect(gain);
        gain.connect(audioCtxRef.current.destination);

        osc.start();
        osc.stop(audioCtxRef.current.currentTime + 3.2);

        noteIndex++;
      }, 2500);
    } catch (e) {
      console.log('Web Audio synth ambient active');
    }
  };

  const stopSynthMelody = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      if (audioRef.current) audioRef.current.pause();
      stopSynthMelody();
      setIsPlaying(false);
      sessionStorage.setItem('bg_music_playing', 'false');
    } else {
      if (audioRef.current) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
          sessionStorage.setItem('bg_music_playing', 'true');
        }).catch(() => {
          // Fallback to web audio synth ambient
          startSynthMelody();
          setIsPlaying(true);
          sessionStorage.setItem('bg_music_playing', 'true');
        });
      } else {
        startSynthMelody();
        setIsPlaying(true);
        sessionStorage.setItem('bg_music_playing', 'true');
      }
    }
  };

  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (audioRef.current) audioRef.current.volume = newVol;
    if (newVol === 0) setIsMuted(true);
    else setIsMuted(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <audio
        ref={audioRef}
        src={config.music.src}
        loop
        preload="auto"
        onError={() => {
          console.log('Audio file fallback enabled');
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="glass-card rounded-full p-2.5 sm:px-4 sm:py-2.5 flex items-center gap-3 border border-gold-500/30 shadow-2xl glow-gold"
      >
        {/* Spinning Vinyl Icon */}
        <div className={`w-8 h-8 rounded-full bg-burgundy-900 border border-gold-400 flex items-center justify-center ${isPlaying ? 'animate-spin' : ''}`}>
          <Disc className="w-5 h-5 text-gold-400" />
        </div>

        {/* Info Text on Desktop */}
        <div className="hidden sm:block text-left max-w-[140px] truncate">
          <p className="text-[11px] font-bold text-cream truncate">
            {config.music.title}
          </p>
          <p className="text-[9px] text-rose-300/80 uppercase tracking-widest">
            A little soundtrack 🎵
          </p>
        </div>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause Music" : "Play Music"}
          className="p-2 rounded-full bg-rose-600 hover:bg-rose-500 text-white transition shadow-md"
        >
          {isPlaying ? <Pause className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-white ml-0.5" />}
        </button>

        {/* Volume Slider */}
        <div className="hidden md:flex items-center gap-1.5 pl-2 border-l border-rose-900/50">
          <button
            onClick={() => {
              if (isMuted) {
                setIsMuted(false);
                setVolume(0.5);
                if (audioRef.current) audioRef.current.volume = 0.5;
              } else {
                setIsMuted(true);
                setVolume(0);
                if (audioRef.current) audioRef.current.volume = 0;
              }
            }}
            className="text-rose-300 hover:text-gold-300"
          >
            {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={handleVolumeChange}
            className="w-16 h-1 bg-burgundy-900 rounded-lg appearance-none cursor-pointer accent-gold-400"
          />
        </div>
      </motion.div>
    </div>
  );
}
