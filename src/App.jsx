import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import IntroScreen from './components/IntroScreen';
import Hero from './components/Hero';
import StoryTimeline from './components/StoryTimeline';
import ChildhoodGallery from './components/ChildhoodGallery';
import MemoryCards from './components/MemoryCards';
import FunnyMoments from './components/FunnyMoments';
import ThingsINeverSay from './components/ThingsINeverSay';
import RakshaBandhan from './components/RakshaBandhan';
import MemoryVault from './components/MemoryVault';
import MusicPlayer from './components/MusicPlayer';
import Letter from './components/Letter';
import MemoryCounter from './components/MemoryCounter';
import SurpriseSection from './components/SurpriseSection';
import FinalMessage from './components/FinalMessage';
import LightboxModal from './components/LightboxModal';
import Footer from './components/Footer';

function MainAppContent() {
  const [showIntro, setShowIntro] = useState(true);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  // Read music preference from session storage if available
  useEffect(() => {
    const musicPref = sessionStorage.getItem('bg_music_playing');
    if (musicPref === 'true') {
      setIsPlayingMusic(true);
    }
  }, []);

  const handleEnterStory = () => {
    setShowIntro(false);
  };

  const toggleMusic = () => {
    setIsPlayingMusic(prev => !prev);
  };

  return (
    <div className="relative min-h-screen bg-darkBg text-cream selection:bg-rose-500 selection:text-white font-sans">
      {/* Cinematic Intro Screen */}
      <AnimatePresence>
        {showIntro && <IntroScreen onEnter={handleEnterStory} />}
      </AnimatePresence>

      {/* Main Website Flow */}
      {!showIntro && (
        <>
          <Navbar isPlaying={isPlayingMusic} toggleMusic={toggleMusic} />

          <main className="space-y-0">
            <Hero />
            <StoryTimeline />
            <ChildhoodGallery onOpenLightbox={setLightboxItem} />
            <MemoryCards />
            <FunnyMoments />
            <ThingsINeverSay />
            <RakshaBandhan />
            <MemoryVault onOpenLightbox={setLightboxItem} />
            <Letter />
            <MemoryCounter />
            <SurpriseSection />
            <FinalMessage />
          </main>

          <Footer />

          {/* Floating Audio Player */}
          <MusicPlayer isPlaying={isPlayingMusic} setIsPlaying={setIsPlayingMusic} />

          {/* Lightbox Modal */}
          {lightboxItem && (
            <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
          )}
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainAppContent />
    </LanguageProvider>
  );
}
