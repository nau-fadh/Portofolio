'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import {
  IntroTheme,
  PortfolioIntroComposition,
} from './remotion/PortfolioIntroComposition';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';

const FPS = 30;
const DURATION_IN_FRAMES = 108; // ~3.6s brisk Lusion-style boot

const emptySubscribe = () => () => {};

export const RemotionPreloader: React.FC = () => {
  const { theme } = useTheme();
  const { language } = useLanguage();
  const playerRef = useRef<PlayerRef | null>(null);

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const [isExiting, setIsExiting] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const completedRef = useRef(false);

  const finishPreloader = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setIsExiting(true);

    setTimeout(() => {
      setIsDone(true);
    }, 450);
  }, []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const safetyTimer = setTimeout(() => {
      finishPreloader();
    }, (DURATION_IN_FRAMES / FPS) * 1000 + 700);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        finishPreloader();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(safetyTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [finishPreloader]);

  useEffect(() => {
    if (isExiting) {
      document.body.style.overflow = '';
    }
  }, [isExiting]);

  useEffect(() => {
    if (!isClient) return;
    const player = playerRef.current;
    if (!player) return;

    const onEnded = () => {
      finishPreloader();
    };

    player.addEventListener('ended', onEnded);
    return () => {
      player.removeEventListener('ended', onEnded);
    };
  }, [isClient, finishPreloader]);

  if (isDone) return null;

  const currentTheme: IntroTheme = theme || 'light';
  const currentLang: 'id' | 'en' = language === 'id' ? 'id' : 'en';

  return (
    <div
      aria-label="Portfolio Loading Intro"
      role="status"
      style={{ backgroundColor: '#000000' }}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-500 ease-out ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Full-bleed Remotion Composition */}
      <div className="w-full h-full flex items-center justify-center">
        {isClient && (
          <Player
            ref={playerRef}
            component={PortfolioIntroComposition}
            inputProps={{
              theme: currentTheme,
              language: currentLang,
            }}
            durationInFrames={DURATION_IN_FRAMES}
            fps={FPS}
            compositionWidth={1280}
            compositionHeight={720}
            autoPlay
            loop={false}
            controls={false}
            clickToPlay={false}
            doubleClickToFullscreen={false}
            spaceKeyToPlayOrPause={false}
            moveToBeginningWhenEnded={false}
            initiallyMuted
            acknowledgeRemotionLicense
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              backgroundColor: '#000000',
            }}
          />
        )}
      </div>

      {/* Skip Intro Pill */}
      <button
        type="button"
        onClick={finishPreloader}
        className="fixed bottom-6 right-6 z-20 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] font-mono font-bold tracking-widest uppercase transition-all duration-200 cursor-pointer bg-white/20 hover:bg-[#1e3bff] text-white border border-white/30 backdrop-blur-md shadow-lg"
      >
        <span>{currentLang === 'id' ? 'Lewati' : 'Skip'}</span>
        <i className="fas fa-arrow-right text-[10px]" />
      </button>
    </div>
  );
};

export default RemotionPreloader;
