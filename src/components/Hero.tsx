'use client';

import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import ThreeHeroScene from './ThreeHeroScene';

const Hero: React.FC = () => {
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const [scrollDeg, setScrollDeg] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollDeg(window.scrollY * 0.28);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href =
      language === 'id'
        ? '/assets/CV ATS NAUFAL FADHLURROHMAN V.IND.pdf'
        : '/assets/CV ATS NAUFAL FADHLURROHMAN  V.ENG.pdf';
    link.download = `CV_NAUFAL_FADHLURROHMAN_(${
      language === 'id' ? 'Indonesia' : 'English'
    }).pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      window.scrollTo({
        top: contactSection.offsetTop - 72,
        behavior: 'smooth',
      });
    }
  };

  const handleProjectsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      window.scrollTo({
        top: projectsSection.offsetTop - 56,
        behavior: 'smooth',
      });
    }
  };

  const isLight = theme === 'light';

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-between relative pt-28 sm:pt-32 lg:pt-36 pb-10 px-4 sm:px-8 lg:px-12"
    >
      <div className="w-full max-w-[1440px] mx-auto flex flex-col gap-6 sm:gap-8">
        {/* TOP EDITORIAL HEADLINE (Above the framed 3D stage, Lusion signature) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-extrabold tracking-[-0.04em] leading-[1.02] text-text">
              {language === 'id' ? (
                <>
                  Sistem fullstack &amp;{' '}
                  <span className="gradient-text">pengalaman digital</span> yang
                  presisi.
                </>
              ) : (
                <>
                  We engineer <span className="gradient-text">scalable</span>{' '}
                  web &amp; .NET experiences.
                </>
              )}
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-3 lg:max-w-xs lg:text-right">
            <p className="text-xs sm:text-sm leading-relaxed opacity-70">
              {t('hero_description')}
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#contact"
                onClick={handleContactClick}
                className="cta-primary py-2.5 px-5 text-xs rounded-full cursor-pointer inline-flex items-center gap-2"
              >
                <span>{t('hero_contact')}</span>
                <i className="fas fa-arrow-right text-[10px]" />
              </a>
              <button
                type="button"
                onClick={handleDownloadResume}
                className="cta-ghost py-2.5 px-4 text-xs rounded-full cursor-pointer"
              >
                <i className="fas fa-download mr-1" />
                {language === 'id' ? 'Unduh CV' : 'Resume'}
              </button>
            </div>
          </div>
        </div>

        {/* FRAMED DARK 3D STAGE (Lusion's iconic rounded viewport window inside white margin) */}
        <div
          className={`relative w-full h-[460px] sm:h-[520px] lg:h-[560px] rounded-[24px] sm:rounded-[30px] overflow-hidden flex items-center justify-center ${
            isLight
              ? 'bg-[#0b0d14] shadow-[0_30px_80px_rgba(17,19,24,0.16)]'
              : 'bg-[#080a10] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.45)]'
          }`}
        >
          {/* Ambient radial glow inside dark stage */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 24% 68%, rgba(30,59,255,0.22) 0%, transparent 48%), radial-gradient(circle at 78% 30%, rgba(6,182,212,0.14) 0%, transparent 46%)',
            }}
          />

          {/* Three.js Sculptural Floating Shapes */}
          <ThreeHeroScene />

          {/* Oversized Low-Contrast Display Wordmark behind 3D Sculptures */}
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
          >
            <span className="text-[clamp(4.5rem,14vw,11.5rem)] font-black tracking-[-0.05em] uppercase text-white/[0.06] whitespace-nowrap">
              {language === 'id' ? 'PORTOFOLIO' : 'PORTFOLIO'}
            </span>
          </div>

          {/* Center Minimal Typography Anchor (Photo removed so 3D scene shines) */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center pointer-events-none select-none px-4">
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.28em] text-white/55 mb-2">
              {language === 'id'
                ? 'SPESIALIS FULLSTACK & .NET'
                : 'FULLSTACK & .NET SPECIALIST'}
            </span>
            <span className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.03em] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
              Naufal Fadhlurrohman
            </span>
          </div>

          {/* Subtle Bottom Inside Stage Metadata */}
          <div className="absolute bottom-5 left-6 right-6 z-20 flex items-end justify-between pointer-events-none text-white">
            <div className="hidden sm:block">
              <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-white/50">
                {language === 'id' ? 'REKAYASA & DESAIN' : 'ENGINEER & BUILDER'}
              </span>
              <span className="text-sm font-bold tracking-tight">
                Naufal Fadhlurrohman
              </span>
            </div>
            <a
              href="#projects"
              onClick={handleProjectsClick}
              className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#1e3bff] border border-white/15 backdrop-blur-md text-[11px] font-mono font-bold uppercase tracking-widest text-white transition-all cursor-pointer"
            >
              <i className="fas fa-play text-[9px]" />
              <span>{language === 'id' ? 'Lihat Karya' : 'Explore Work'}</span>
            </a>
          </div>
        </div>

        {/* LUSION 4-COLUMN REGISTRATION CROSSHAIR BAR */}
        <div className="w-full flex items-center justify-between pt-2 text-[11px] font-mono uppercase tracking-[0.2em]">
          <span
            className="crosshair-mark"
            style={{ transform: `rotate(${scrollDeg}deg)` }}
          >
            +
          </span>
          <span
            className="crosshair-mark hidden sm:inline-flex"
            style={{ transform: `rotate(${-scrollDeg}deg)` }}
          >
            +
          </span>
          <span className="opacity-55 font-semibold tracking-[0.24em]">
            {language === 'id'
              ? 'GULIR UNTUK MENJELAJAH'
              : 'SCROLL TO EXPLORE'}
          </span>
          <span
            className="crosshair-mark hidden sm:inline-flex"
            style={{ transform: `rotate(${scrollDeg}deg)` }}
          >
            +
          </span>
          <span
            className="crosshair-mark"
            style={{ transform: `rotate(${-scrollDeg}deg)` }}
          >
            +
          </span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
