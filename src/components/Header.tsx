'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offsetTop = (targetElement as HTMLElement).offsetTop - 72;
      window.scrollTo({ top: Math.max(0, offsetTop), behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  const handleDownloadCV = () => {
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
    setMenuOpen(false);
  };

  const navItems = [
    { href: '#home', label: t('nav_home'), index: '01' },
    { href: '#skills', label: t('nav_skills'), index: '02' },
    { href: '#projects', label: t('nav_projects'), index: '03' },
    { href: '#experience', label: t('nav_experience'), index: '04' },
    { href: '#contact', label: t('nav_contact'), index: '05' },
  ];

  const isLight = theme === 'light';

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 pointer-events-none ${
        scrolled
          ? isLight
            ? 'py-3 bg-[#f2f3fa]/80 backdrop-blur-md border-b border-black/5'
            : 'py-3 bg-[#0b0d14]/75 backdrop-blur-md border-b border-white/10'
          : 'py-5 sm:py-6'
      }`}
    >
      <div className="w-full px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Left: Minimalist Lusion-style Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="pointer-events-auto inline-flex items-center gap-2.5 group"
          aria-label="Naufal Fadhlurrohman Home"
        >
          <span
            className={`text-sm sm:text-base font-black tracking-[0.22em] uppercase transition-colors ${
              isLight ? 'text-[#111318]' : 'text-white'
            } group-hover:text-[#1e3bff]`}
          >
            NAUFAL
          </span>
          <span className="hidden md:inline-block w-1.5 h-1.5 rounded-full bg-[#1e3bff] group-hover:scale-125 transition-transform" />
        </a>

        {/* Right: Minimal Pill Control Cluster (Lusion Signature) */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5">
          {/* Theme Switcher Circular Pill */}
          <button
            type="button"
            onClick={toggleTheme}
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all cursor-pointer border text-xs ${
              isLight
                ? 'bg-[#e6e8f4]/90 hover:bg-white text-[#111318] border-black/8 shadow-sm'
                : 'bg-white/10 hover:bg-white/20 text-white border-white/15'
            } backdrop-blur-md`}
            title={
              theme === 'light'
                ? 'Switch to Dark Mode'
                : theme === 'dark'
                ? 'Switch to Ocean Mode'
                : 'Switch to White Editorial Mode'
            }
            aria-label="Toggle Theme"
          >
            <i
              className={`fas ${
                theme === 'light'
                  ? 'fa-moon text-[#1e3bff]'
                  : theme === 'dark'
                  ? 'fa-water text-cyan-400'
                  : 'fa-sun text-amber-300'
              }`}
            />
          </button>

          {/* Language Switcher Pill */}
          <div
            className={`hidden sm:flex items-center p-1 rounded-full border backdrop-blur-md text-[11px] font-mono font-bold ${
              isLight
                ? 'bg-[#e6e8f4]/90 border-black/8'
                : 'bg-white/10 border-white/15'
            }`}
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1.5 rounded-full transition-all cursor-pointer ${
                language === 'en'
                  ? 'bg-[#111318] text-white shadow-sm'
                  : isLight
                  ? 'text-[#5b6172] hover:text-[#111318]'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('id')}
              className={`px-2.5 py-1.5 rounded-full transition-all cursor-pointer ${
                language === 'id'
                  ? 'bg-[#111318] text-white shadow-sm'
                  : isLight
                  ? 'text-[#5b6172] hover:text-[#111318]'
                  : 'text-gray-300 hover:text-white'
              }`}
            >
              ID
            </button>
          </div>

          {/* Primary Dark CTA Pill ("LET'S TALK •" -> cobalt on hover) */}
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className={`hidden md:inline-flex items-center gap-2.5 h-11 px-5 rounded-full text-[11px] font-mono font-bold tracking-[0.14em] uppercase transition-all duration-300 cursor-pointer group ${
              isLight
                ? 'bg-[#111318] hover:bg-[#1e3bff] text-white shadow-[0_10px_24px_rgba(17,19,24,0.14)] hover:shadow-[0_12px_28px_rgba(30,59,255,0.3)]'
                : 'bg-white hover:bg-[#1e3bff] text-[#111318] hover:text-white'
            }`}
          >
            <span>{language === 'id' ? 'HUBUNGI' : "LET'S TALK"}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-current transition-all group-hover:w-3 group-hover:h-3 group-hover:bg-transparent group-hover:border-r-2 group-hover:border-t-2 group-hover:border-current group-hover:rounded-none group-hover:rotate-45 group-hover:scale-75" />
          </a>

          {/* Menu Pill ("MENU ••" / "CLOSE") */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className={`inline-flex items-center gap-2.5 h-10 sm:h-11 px-4 sm:px-5 rounded-full text-[11px] font-mono font-bold tracking-[0.14em] uppercase transition-all duration-300 cursor-pointer border backdrop-blur-md ${
              menuOpen
                ? 'bg-white text-[#111318] border-black/10 shadow-lg'
                : isLight
                ? 'bg-[#e6e8f4]/90 hover:bg-white text-[#111318] border-black/8 shadow-sm'
                : 'bg-white/10 hover:bg-white/20 text-white border-white/15'
            }`}
            aria-expanded={menuOpen}
            aria-label="Toggle Navigation Menu"
          >
            <span>
              {menuOpen
                ? language === 'id'
                  ? 'TUTUP'
                  : 'CLOSE'
                : 'MENU'}
            </span>
            <span
              className={`flex gap-1 transition-transform duration-300 ${
                menuOpen ? 'rotate-90' : ''
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
            </span>
          </button>
        </div>
      </div>

      {/* Lusion-Style Stacked Floating Menu Cards (Top-Right) */}
      {menuOpen && (
        <>
          {/* Click-outside backdrop */}
          <div
            className="fixed inset-0 bg-black/20 backdrop-blur-[2px] -z-10 pointer-events-auto"
            onClick={() => setMenuOpen(false)}
          />

          <div className="pointer-events-auto fixed top-20 right-5 sm:right-8 lg:right-12 w-[calc(100vw-2.5rem)] max-w-[300px] flex flex-col gap-2.5 z-50">
            {/* Card 1: Main Navigation */}
            <nav
              className={`rounded-2xl p-4 border shadow-2xl flex flex-col gap-1 ${
                isLight
                  ? 'bg-white text-[#111318] border-black/8'
                  : 'bg-[#12151f] text-white border-white/10'
              }`}
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`group flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all ${
                    isLight
                      ? 'hover:bg-[#f2f3fa] hover:text-[#1e3bff]'
                      : 'hover:bg-white/10 hover:text-cyan-400'
                  }`}
                >
                  <span className="text-sm font-bold uppercase tracking-wider">
                    {item.label}
                  </span>
                  <span className="flex items-center gap-2 text-[10px] font-mono opacity-45 group-hover:opacity-100">
                    <span>{item.index}</span>
                    <i className="fas fa-arrow-right text-[9px] -translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all" />
                  </span>
                </a>
              ))}

              {/* Mobile Language Toggle inside Menu Card */}
              <div className="sm:hidden flex items-center justify-between px-3.5 pt-3 mt-1 border-t border-gray-500/15">
                <span className="text-[11px] font-mono uppercase opacity-60">
                  Language
                </span>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${
                      language === 'en'
                        ? 'bg-[#1e3bff] text-white'
                        : 'bg-gray-500/15'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('id')}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold ${
                      language === 'id'
                        ? 'bg-[#1e3bff] text-white'
                        : 'bg-gray-500/15'
                    }`}
                  >
                    ID
                  </button>
                </div>
              </div>
            </nav>

            {/* Card 2: Quick Resume Download */}
            <button
              type="button"
              onClick={handleDownloadCV}
              className={`rounded-2xl px-5 py-4 border shadow-xl flex items-center justify-between transition-all cursor-pointer group ${
                isLight
                  ? 'bg-white hover:bg-[#1e3bff] text-[#111318] hover:text-white border-black/8'
                  : 'bg-[#12151f] hover:bg-[#1e3bff] text-white border-white/10'
              }`}
            >
              <div className="text-left">
                <span className="block text-[10px] font-mono uppercase tracking-widest opacity-60">
                  {language === 'id' ? 'DOKUMEN' : 'CURRICULUM VITAE'}
                </span>
                <span className="text-sm font-bold">
                  {language === 'id' ? 'Unduh CV (PDF)' : 'Download Resume'}
                </span>
              </div>
              <i className="fas fa-arrow-down text-xs group-hover:translate-y-0.5 transition-transform" />
            </button>

            {/* Card 3: High-Contrast Dark Labs/GitHub Card */}
            <a
              href="https://github.com/naufalfadh"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="rounded-2xl px-5 py-4 bg-[#111318] hover:bg-[#1e3bff] text-white border border-white/10 shadow-xl flex items-center justify-between transition-all group"
            >
              <div className="text-left">
                <span className="block text-[10px] font-mono uppercase tracking-widest text-white/55">
                  CODE &amp; LABS
                </span>
                <span className="text-sm font-black tracking-wide">
                  GITHUB ↗
                </span>
              </div>
              <i className="fab fa-github text-xl opacity-85 group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;
