'use client';

import React, { useState } from 'react';
import { Player } from '@remotion/player';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import {
  CAREER_CHAPTER_DURATION,
  CareerJourneyComposition,
} from './remotion/CareerJourneyComposition';

const Experience: React.FC = () => {
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<'work' | 'edu' | 'reel'>('work');
  const currentLang: 'id' | 'en' = language === 'id' ? 'id' : 'en';

  return (
    <section id="experience" className="py-20 sm:py-28 relative overflow-hidden px-5 sm:px-8 lg:px-12">
      <div className="w-full max-w-[1440px] mx-auto relative z-10">

        {/* LUSION-STYLE EDITORIAL HEADER */}
        <div className="mb-16 pb-8 border-b border-gray-500/15">
          <span className="block text-[11px] font-mono uppercase tracking-[0.2em] opacity-55 mb-3">
            {language === 'id'
              ? '04 // KRONOLOGI PROFESIONAL · 2021 — 2026'
              : '04 // PROFESSIONAL CHRONOLOGY · 2021 — 2026'}
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] text-text leading-[1.02]">
              {t('exp_section_title_1')}{' '}
              <span className="gradient-text">{t('exp_section_title_2')}</span>
            </h2>
            <p className="max-w-md text-xs sm:text-sm leading-relaxed opacity-65 md:text-right">
              {t('exp_section_description')}
            </p>
          </div>
        </div>

        {/* RESPONSIVE TAB TOGGLE NAVIGATION (No clipping on 390px mobile) */}
        <div className="flex justify-center mb-14 w-full">
          <div className="tab-toggle-group p-1.5 rounded-2xl flex flex-col sm:flex-row gap-1.5 w-full max-w-2xl">
            <button
              onClick={() => setActiveTab('work')}
              className={`tab-toggle-btn flex-1 justify-center cursor-pointer transition-all duration-300 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'work' ? 'tab-active bg-[#111318] text-white shadow-md' : 'opacity-70 hover:opacity-100'
              }`}
              aria-label="View Work Experience"
            >
              <i className="fas fa-briefcase text-[11px]"></i>
              <span>{t('tab_work')}</span>
            </button>
            <button
              onClick={() => setActiveTab('edu')}
              className={`tab-toggle-btn flex-1 justify-center cursor-pointer transition-all duration-300 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'edu' ? 'tab-active bg-[#111318] text-white shadow-md' : 'opacity-70 hover:opacity-100'
              }`}
              aria-label="View Education and Organizations"
            >
              <i className="fas fa-graduation-cap text-[11px]"></i>
              <span>{t('tab_edu')}</span>
            </button>
            <button
              onClick={() => setActiveTab('reel')}
              className={`tab-toggle-btn flex-1 justify-center cursor-pointer transition-all duration-300 px-3 sm:px-5 py-2.5 sm:py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 whitespace-nowrap ${
                activeTab === 'reel' ? 'tab-active bg-[#1e3bff] text-white shadow-md' : 'opacity-70 hover:opacity-100'
              }`}
              aria-label="Watch Remotion Career Reel"
            >
              <i className="fas fa-film text-[11px]"></i>
              <span>{language === 'id' ? 'Video Karir' : 'Career Reel'}</span>
            </button>
          </div>
        </div>

        {/* WORK EXPERIENCE PANEL */}
        {activeTab === 'work' && (
          <div id="panel-work" className="tab-panel max-w-4xl mx-auto">
            <div className="relative pl-6 md:pl-8 timeline">

              {/* Experience New: Software Consultant */}
              <div className="relative mb-14 fade-in visible">
                <div className="timeline-item"></div>
                <div className="card rounded-2xl p-6 md:p-8 ml-6 md:ml-8 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase inline-block mb-1">
                        Software Consultant
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-text tracking-tight">
                        .NET Developer
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-[#5b6172] uppercase tracking-widest bg-[#f2f3fa] px-3 py-1 rounded-full border border-black/8 h-max w-max">
                      {t('expNew_period')}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#1e3bff] mb-4 flex items-center gap-2 flex-wrap">
                    <i className="fas fa-building text-xs"></i> {t('expNew_company')} <span className="text-xs opacity-50 font-normal">| {t('expNew_type')}</span>
                  </h4>
                  <ul className="space-y-2.5 text-[#4b5563] text-sm">
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-blue-400 mt-1 flex-shrink-0"></i>
                      <span>{t('expNew_task1')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-blue-400 mt-1 flex-shrink-0"></i>
                      <span>{t('expNew_task2')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-blue-400 mt-1 flex-shrink-0"></i>
                      <span>{t('expNew_task3')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-blue-400 mt-1 flex-shrink-0"></i>
                      <span>{t('expNew_task4')}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Experience 0: PT GS Battery (Contract) */}
              <div className="relative mb-14 fade-in visible">
                <div className="timeline-item"></div>
                <div className="card rounded-2xl p-6 md:p-8 ml-6 md:ml-8 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase inline-block mb-1">
                        Enterprise App Support
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-text tracking-tight">
                        Application Development Support
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-[#5b6172] uppercase tracking-widest bg-[#f2f3fa] px-3 py-1 rounded-full border border-black/8 h-max w-max">
                      {t('exp0_period')}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#1e3bff] mb-4 flex items-center gap-2 flex-wrap">
                    <i className="fas fa-building text-xs"></i> PT GS Battery Indonesia <span className="text-xs opacity-50 font-normal">| Contract Based</span>
                  </h4>
                  <ul className="space-y-2.5 text-[#4b5563] text-sm">
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-blue-400 mt-1 flex-shrink-0"></i>
                      <span>{t('exp0_task1')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-blue-400 mt-1 flex-shrink-0"></i>
                      <span>{t('exp0_task2')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-blue-400 mt-1 flex-shrink-0"></i>
                      <span>{t('exp0_task3')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-blue-400 mt-1 flex-shrink-0"></i>
                      <span>{t('exp0_task4')}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Experience 1: PT GS Battery (Internship) */}
              <div className="relative mb-14 fade-in visible">
                <div className="timeline-item"></div>
                <div className="card rounded-2xl p-6 md:p-8 ml-6 md:ml-8 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase inline-block mb-1">
                        Fullstack Migration Specialist
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-text tracking-tight">
                        .NET Developer
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-[#5b6172] uppercase tracking-widest bg-[#f2f3fa] px-3 py-1 rounded-full border border-black/8 h-max w-max">
                      {t('exp1_period')}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#1e3bff] mb-4 flex items-center gap-2 flex-wrap">
                    <i className="fas fa-building text-xs"></i> PT GS Battery Indonesia <span className="text-xs opacity-50 font-normal">| Internship Fullstack Developer</span>
                  </h4>
                  <ul className="space-y-2.5 text-[#4b5563] text-sm">
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-purple-400 mt-1 flex-shrink-0"></i>
                      <span>{t('exp1_task1')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-purple-400 mt-1 flex-shrink-0"></i>
                      <span>{t('exp1_task2')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-purple-400 mt-1 flex-shrink-0"></i>
                      <span>{t('exp1_task3')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-purple-400 mt-1 flex-shrink-0"></i>
                      <span>{t('exp1_task4')}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Experience 2: AHM */}
              <div className="relative mb-14 fade-in visible">
                <div className="timeline-item"></div>
                <div className="card rounded-2xl p-6 md:p-8 ml-6 md:ml-8 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase inline-block mb-1">
                        Legacy Application Migration
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-text tracking-tight">
                        {t('exp2_title')}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-[#5b6172] uppercase tracking-widest bg-[#f2f3fa] px-3 py-1 rounded-full border border-black/8 h-max w-max">
                      {t('exp2_period')}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#1e3bff] mb-4 flex items-center gap-2 flex-wrap">
                    <i className="fas fa-building text-xs"></i> Astra Honda Motor <span className="text-xs opacity-50 font-normal">| Project Based</span>
                  </h4>
                  <p className="text-[#4b5563] text-sm leading-relaxed mb-4">
                    {t('exp2_role')}
                  </p>
                  <ul className="space-y-2.5 text-[#4b5563] text-sm">
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-emerald-400 mt-1 flex-shrink-0"></i>
                      <span>{t('exp2_task1')}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Experience 3: Telkom Akses */}
              <div className="relative fade-in visible">
                <div className="timeline-item"></div>
                <div className="card rounded-2xl p-6 md:p-8 ml-6 md:ml-8 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase inline-block mb-1">
                        Infrastructure & Network Mapping
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-text tracking-tight">
                        {t('exp3_title')}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-[#5b6172] uppercase tracking-widest bg-[#f2f3fa] px-3 py-1 rounded-full border border-black/8 h-max w-max">
                      {t('exp3_period')}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#1e3bff] mb-4 flex items-center gap-2 flex-wrap">
                    <i className="fas fa-building text-xs"></i> PT Telkom Akses Indonesia <span className="text-xs opacity-50 font-normal">| Infrastructure Division</span>
                  </h4>
                  <p className="text-[#4b5563] text-sm leading-relaxed mb-4">
                    {t('exp3_role')}
                  </p>
                  <ul className="space-y-2.5 text-[#4b5563] text-sm">
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-amber-400 mt-1 flex-shrink-0"></i>
                      <span>{t('exp3_task1')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-amber-400 mt-1 flex-shrink-0"></i>
                      <span>{t('exp3_task2')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-code-branch text-xs text-amber-400 mt-1 flex-shrink-0"></i>
                      <span>{t('exp3_task3')}</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* EDUCATION & ORGANIZATIONS PANEL */}
        {activeTab === 'edu' && (
          <div id="panel-edu" className="tab-panel max-w-4xl mx-auto">
            <div className="relative pl-6 md:pl-8 timeline">

              {/* Education 0: Universitas Nusa Mandiri (Ongoing S1) */}
              <div className="relative mb-14 fade-in visible">
                <div className="timeline-item"></div>
                <div className="card rounded-2xl p-6 md:p-8 ml-6 md:ml-8 transition-all border border-[#1e3bff]/20">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#1e3bff] mb-1">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        {t('edu0_badge')}
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-text tracking-tight">
                        {t('edu0_title')}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-[#1e3bff] uppercase tracking-widest bg-[#1e3bff]/10 px-3 py-1 rounded-full border border-[#1e3bff]/20 h-max w-max">
                      {t('edu0_period')}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#1e3bff] mb-2 flex items-center gap-2 flex-wrap">
                    <i className="fas fa-university text-xs"></i> {t('edu0_campus')}
                  </h4>
                  <p className="text-[#4b5563] text-sm leading-relaxed">
                    {t('edu0_desc')}
                  </p>
                </div>
              </div>

              {/* Education 1 */}
              <div className="relative mb-14 fade-in visible">
                <div className="timeline-item"></div>
                <div className="card rounded-2xl p-6 md:p-8 ml-6 md:ml-8 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase inline-block mb-1 text-[#5b6172]">
                        {language === 'id' ? 'Pendidikan Tinggi' : 'Higher Education'}
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-text tracking-tight">
                        {t('edu1_title')}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-[#5b6172] uppercase tracking-widest bg-[#f2f3fa] px-3 py-1 rounded-full border border-black/8 h-max w-max">
                      {t('edu1_period')}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#1e3bff] mb-2 flex items-center gap-2 flex-wrap">
                    <i className="fas fa-university text-xs"></i> Astratech – Bekasi, West Java
                  </h4>
                  <p className="text-[#4b5563] text-sm leading-relaxed mb-5">
                    {t('edu1_desc')}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-500 border-opacity-10">
                    <span className="proj-pill text-[11px]"><i className="fas fa-certificate text-cyan-400"></i> {t('edu1_cert1')}</span>
                    <span className="proj-pill text-[11px]"><i className="fas fa-certificate text-cyan-400"></i> {t('edu1_cert2')}</span>
                    <span className="proj-pill text-[11px]"><i className="fas fa-certificate text-cyan-400"></i> {t('edu1_cert3')}</span>
                  </div>
                </div>
              </div>

              {/* Org 1 */}
              <div className="relative mb-14 fade-in visible">
                <div className="timeline-item"></div>
                <div className="card rounded-2xl p-6 md:p-8 ml-6 md:ml-8 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase inline-block mb-1">
                        Media & Publication
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-text tracking-tight">
                        {t('org1_title')}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-[#5b6172] uppercase tracking-widest bg-[#f2f3fa] px-3 py-1 rounded-full border border-black/8 h-max w-max">
                      {t('org1_period')}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#1e3bff] mb-4 flex items-center gap-2 flex-wrap">
                    <i className="fas fa-users text-xs"></i> {t('org1_role')}
                  </h4>
                  <ul className="space-y-2.5 text-[#4b5563] text-sm">
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-arrow-right text-[10px] text-pink-400 mt-1.5 flex-shrink-0"></i>
                      <span>{t('org1_task1')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-arrow-right text-[10px] text-pink-400 mt-1.5 flex-shrink-0"></i>
                      <span>{t('org1_task2')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-arrow-right text-[10px] text-pink-400 mt-1.5 flex-shrink-0"></i>
                      <span>{t('org1_task3')}</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Org 2 */}
              <div className="relative fade-in visible">
                <div className="timeline-item"></div>
                <div className="card rounded-2xl p-6 md:p-8 ml-6 md:ml-8 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase inline-block mb-1">
                        Community Service
                      </span>
                      <h3 className="text-xl md:text-2xl font-black text-text tracking-tight">
                        {t('org2_title')}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-[#5b6172] uppercase tracking-widest bg-[#f2f3fa] px-3 py-1 rounded-full border border-black/8 h-max w-max">
                      {t('org2_period')}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#1e3bff] mb-4 flex items-center gap-2 flex-wrap">
                    <i className="fas fa-users text-xs"></i> {t('org2_role')}
                  </h4>
                  <ul className="space-y-2.5 text-[#4b5563] text-sm">
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-arrow-right text-[10px] text-green-400 mt-1.5 flex-shrink-0"></i>
                      <span>{t('org2_task1')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-arrow-right text-[10px] text-green-400 mt-1.5 flex-shrink-0"></i>
                      <span>{t('org2_task2')}</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <i className="fas fa-arrow-right text-[10px] text-green-400 mt-1.5 flex-shrink-0"></i>
                      <span>{t('org2_task3')}</span>
                    </li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* REMOTION CAREER REEL PANEL */}
        {activeTab === 'reel' && (
          <div id="panel-reel" className="tab-panel max-w-4xl mx-auto">
            <div className="card rounded-2xl overflow-hidden border border-cyan-500/20 shadow-2xl">
              <div className="flex items-center justify-between px-5 py-3 border-b border-gray-500/15">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-xs font-mono font-bold uppercase tracking-widest opacity-80">
                    CAREER TIMELINE STORY
                  </span>
                </div>
                <span className="text-[11px] font-mono opacity-60">
                  2021 → 2026
                </span>
              </div>
              <Player
                key={`career-reel-${theme}-${language}`}
                component={CareerJourneyComposition}
                inputProps={{
                  theme: theme || 'dark',
                  language: currentLang,
                }}
                durationInFrames={CAREER_CHAPTER_DURATION * 4}
                fps={30}
                compositionWidth={1280}
                compositionHeight={720}
                autoPlay
                loop
                controls
                initiallyMuted
                acknowledgeRemotionLicense
                style={{
                  width: '100%',
                  aspectRatio: '16 / 9',
                }}
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Experience;
