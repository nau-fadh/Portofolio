'use client';

import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import IDCard from './IDCard';
import ThreeHeroScene from './ThreeHeroScene';

const MARQUEE_ITEMS = [
  'FULLSTACK .NET SPECIALIST',
  'THREE.JS WEBGL 3D',
  'REMOTION MOTION ENGINE',
  'ENTERPRISE API ARCHITECTURE',
  'ASP.NET CORE & SQL SERVER',
  'REACT 19 & NEXT.JS 16',
  'AWWWARDS EDITORIAL SYSTEM',
];

const Hero: React.FC = () => {
  const { language, t } = useLanguage();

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
        top: contactSection.offsetTop - 78,
        behavior: 'smooth',
      });
    }
  };

  const handleProjectsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      window.scrollTo({
        top: projectsSection.offsetTop - 40,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-between relative overflow-hidden bg-opacity-30 border-b border-gray-500/15"
    >
      {/* Interactive Three.js 3D WebGL Gyroscopic Sculpture */}
      <ThreeHeroScene />

      {/* Awwwards Vertical SOTD Ribbon (Desktop Right Edge) */}
      <div className="hidden xl:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col items-center">
        <a
          href="#projects"
          onClick={handleProjectsClick}
          className="group flex flex-col items-center justify-between py-4 px-2.5 bg-card-bg/90 backdrop-blur-xl border-l border-y border-gray-500/20 rounded-l-xl shadow-xl hover:border-primary/50 transition-all"
          title="Awwwards Editorial Showcase"
        >
          <span className="font-black text-xs tracking-tighter text-text group-hover:text-primary transition-colors">
            W.
          </span>
          <span
            className="my-4 text-[9px] font-mono font-bold uppercase tracking-[0.22em] text-gray-400 group-hover:text-text transition-colors"
            style={{ writingMode: 'vertical-rl' }}
          >
            SOTD SHOWCASE &apos;26
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        </a>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex-grow flex flex-col justify-between pt-8 pb-24 md:pb-28">
        {/* TOP ROW: Awwwards Editorial Metadata & Score Bar */}
        <div className="flex flex-wrap justify-between items-center gap-4 w-full pb-4 border-b border-gray-500/15 text-[11px] font-mono uppercase tracking-widest">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/10 border border-primary/30 text-primary font-bold">
              <span className="font-black">W.</span>
              <span>{'NOMINEE // 2026'}</span>
            </span>
            <span className="hidden sm:inline opacity-60 font-semibold">
              01 / {t('hero_top_left')}
            </span>
          </div>

          {/* Center Live Status */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-card-bg/70 border border-gray-500/15 text-[10px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="w-2 h-2 rounded-full bg-emerald-400 -ml-4" />
            <span className="opacity-80">
              {language === 'id'
                ? 'TERSEDIA UNTUK PROJEK & KOLABORASI ENTERPRISE'
                : 'AVAILABLE FOR ENTERPRISE & FULLSTACK ROLES'}
            </span>
          </div>

          {/* Right Awwwards Evaluation Scores */}
          <div className="flex items-center gap-3 opacity-80">
            <span className="hidden md:inline">
              DEV <strong className="text-primary">9.5</strong>
            </span>
            <span className="hidden md:inline opacity-30">/</span>
            <span className="hidden sm:inline">
              MOTION <strong className="text-primary">9.4</strong>
            </span>
            <span className="hidden sm:inline opacity-30">/</span>
            <span className="px-2 py-0.5 rounded bg-card-bg border border-gray-500/20 font-bold">
              2026
            </span>
          </div>
        </div>

        {/* MIDDLE ROW: Three.js 3D Backdrop + Big Editorial Typography + Physics ID Card */}
        <div className="relative w-full flex justify-center items-center my-auto flex-grow h-[430px] md:h-[520px]">
          {/* Giant Background Text */}
          <h1 className="giant-bg-text select-none">
            {language === 'id' ? 'PORTOFOLIO' : 'PORTFOLIO'}
          </h1>

          {/* Left Editorial Tech Spec Callout (Desktop) */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-2 max-w-[210px] p-3.5 rounded-xl bg-card-bg/60 backdrop-blur-md border border-gray-500/15 text-[10px] font-mono">
            <span className="text-primary font-bold tracking-widest uppercase">
              {'// CREATIVE ENGINE'}
            </span>
            <p className="text-gray-400 leading-relaxed">
              {language === 'id'
                ? 'Dirender secara real-time dengan Three.js WebGL & komposisi video Remotion 30fps.'
                : 'Real-time Three.js WebGL gyroscopic lattice paired with 30fps Remotion video reels.'}
            </p>
            <div className="flex items-center gap-2 pt-1 text-[9px] text-text font-bold">
              <span className="px-1.5 py-0.5 rounded bg-primary/15 text-primary">
                WEBGL 2.0
              </span>
              <span className="px-1.5 py-0.5 rounded bg-secondary/15 text-primary">
                REMOTION 4
              </span>
            </div>
          </div>

          {/* Interactive Physics ID Card */}
          <IDCard />

          {/* Right Editorial Score Card Callout (Desktop) */}
          <div className="absolute right-0 bottom-10 hidden lg:flex flex-col gap-2 w-[210px] p-3.5 rounded-xl bg-card-bg/60 backdrop-blur-md border border-gray-500/15 text-[10px] font-mono">
            <div className="flex items-center justify-between border-b border-gray-500/15 pb-1.5">
              <span className="text-gray-400">AWWWARDS METRIC</span>
              <span className="text-primary font-bold">9.35 / 10</span>
            </div>
            <div className="space-y-1.5 pt-0.5">
              <div className="flex justify-between">
                <span className="opacity-70">ARCHITECTURE</span>
                <span className="font-bold text-text">9.5</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">INTERACTIVITY</span>
                <span className="font-bold text-text">9.4</span>
              </div>
              <div className="flex justify-between">
                <span className="opacity-70">PERFORMANCE</span>
                <span className="font-bold text-text">9.2</span>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM ROW: Editorial Split Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end w-full pt-6 border-t border-gray-500/15">
          {/* Left Column (6 cols): Editorial Statement & CTAs */}
          <div className="md:col-span-6 space-y-4 max-w-lg">
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-primary">
              <span>{'// SYNOPSIS'}</span>
              <span className="w-8 h-[1px] bg-primary/40" />
            </div>
            <p className="text-xs md:text-sm leading-relaxed opacity-75">
              {t('hero_description')}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                onClick={handleContactClick}
                className="cta-primary py-2.5 px-5 text-xs rounded-xl cursor-pointer inline-flex items-center gap-2"
              >
                <span>{t('hero_contact')}</span>
                <i className="fas fa-arrow-up-right-from-square text-[10px]" />
              </a>
              <button
                onClick={handleDownloadResume}
                className="cta-ghost py-2.5 px-4 text-xs rounded-xl cursor-pointer"
              >
                <i className="fas fa-download mr-1.5" />
                {language === 'id' ? 'Unduh CV' : 'Resume'}
              </button>
              <a
                href="#projects"
                onClick={handleProjectsClick}
                className="py-2.5 px-4 text-xs rounded-xl border border-primary/30 bg-primary/5 hover:bg-primary/15 text-primary font-bold transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                <i className="fas fa-film text-[10px]" />
                <span>{language === 'id' ? 'Karya & Remotion' : 'Works & Remotion'}</span>
              </a>
            </div>
          </div>

          {/* Right Column (6 cols): Name & Role Display */}
          <div className="md:col-span-6 text-left md:text-right space-y-1.5">
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-card-bg border border-gray-500/20 text-[10px] font-mono uppercase tracking-widest text-gray-400">
              <span>JAKARTA / BEKASI, ID</span>
              <span>•</span>
              <span>UTC+7</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-text">
              Naufal Fadhlurrohman
            </h2>
            <p className="gradient-text font-bold text-xs sm:text-sm md:text-base tracking-wider uppercase font-mono">
              Fullstack Developer / API Engineer / .NET Specialist
            </p>
          </div>
        </div>
      </div>

      {/* Awwwards Kinetic Marquee Ticker Strip */}
      <div className="relative z-10 w-full border-t border-gray-500/15 bg-card-bg/50 backdrop-blur-md py-2.5 overflow-hidden select-none">
        <div className="awwwards-marquee-track flex items-center whitespace-nowrap gap-8 text-[11px] font-mono font-bold tracking-[0.2em] uppercase opacity-75">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-primary">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
