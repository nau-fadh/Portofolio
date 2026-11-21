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

      <div className="container mx-auto px-6 relative z-10 flex-grow flex flex-col justify-between pt-8 pb-24 md:pb-28">
        {/* TOP ROW: Editorial Metadata Bar */}
        <div className="flex justify-between items-center w-full pb-4 border-b border-gray-500/15 text-[11px] font-mono uppercase tracking-widest">
          <span className="opacity-60 font-semibold">
            01 / {t('hero_top_left')}
          </span>
          <span className="px-2 py-0.5 rounded bg-card-bg border border-gray-500/20 font-bold opacity-80">
            2026
          </span>
        </div>

        {/* MIDDLE ROW: Three.js 3D Backdrop + Big Editorial Typography + Physics ID Card */}
        <div className="relative w-full flex justify-center items-center my-auto flex-grow h-[430px] md:h-[520px]">
          {/* Giant Background Text */}
          <h1 className="giant-bg-text select-none">
            {language === 'id' ? 'PORTOFOLIO' : 'PORTFOLIO'}
          </h1>

          {/* Interactive Physics ID Card */}
          <IDCard />
        </div>

        {/* BOTTOM ROW: Editorial Split Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end w-full pt-6 border-t border-gray-500/15">
          {/* Left Column (6 cols): Editorial Statement & CTAs */}
          <div className="md:col-span-6 space-y-4 max-w-lg">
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
