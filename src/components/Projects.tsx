'use client';

import React, { useEffect, useState } from 'react';
import { useLanguage, TranslationKeys } from '../context/LanguageContext';
import Image from 'next/image';
import { ProjectShowreelModal } from './remotion/ProjectShowreelModal';

interface Project {
  id: number;
  image: string;
  tag: string;
  titleKey?: TranslationKeys;
  titleText?: string;
  descKey: TranslationKeys;
  techs: Array<{ name: string; icon: string; colorClass: string }>;
  githubUrl?: string;
  isPrivate?: boolean;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    image: '/assets/img/portfolio/Picture1.png',
    tag: 'IoT Integration',
    titleText: 'Student Journey',
    descKey: 'project1_description',
    techs: [
      { name: 'Laravel', icon: 'fab fa-laravel', colorClass: 'text-red-500' },
      { name: 'ASP.NET', icon: 'fab fa-microsoft', colorClass: 'text-blue-500' },
      { name: 'MySQL', icon: 'fas fa-database', colorClass: 'text-amber-500' },
      { name: 'RFID', icon: 'fas fa-id-card', colorClass: 'text-violet-500' },
    ],
    githubUrl: 'https://github.com/naufalfadh/Student-Journey',
  },
  {
    id: 2,
    image: '/assets/img/portfolio/portfolio-4.jpg',
    tag: 'Manufacturing',
    titleKey: 'project2_title',
    descKey: 'project2_description',
    techs: [
      { name: 'React.js', icon: 'fab fa-react', colorClass: 'text-cyan-500' },
      { name: 'Spring', icon: 'fas fa-leaf', colorClass: 'text-emerald-500' },
      { name: 'SSMS', icon: 'fas fa-server', colorClass: 'text-blue-500' },
      {
        name: 'Android Native',
        icon: 'fab fa-android',
        colorClass: 'text-emerald-600',
      },
    ],
    githubUrl: 'https://github.com/naufalfadh/PROJEK-MII',
  },
  {
    id: 3,
    image: '/assets/img/portfolio/astrahealth.png',
    tag: 'Enterprise App',
    titleText: 'AstraHealth',
    descKey: 'project3_description',
    techs: [
      { name: 'ASP.NET', icon: 'fab fa-microsoft', colorClass: 'text-blue-500' },
      { name: 'SSMS', icon: 'fas fa-server', colorClass: 'text-blue-600' },
    ],
    githubUrl: 'https://github.com/naufalfadh/AstraHealth',
  },
  {
    id: 4,
    image: '/assets/img/portfolio/DigitalisasiIT.png',
    tag: 'Internal Tools',
    titleText: 'Digitalisasi IT',
    descKey: 'project4_description',
    techs: [
      { name: 'ASP.NET', icon: 'fab fa-microsoft', colorClass: 'text-blue-500' },
      { name: 'SSMS', icon: 'fas fa-server', colorClass: 'text-blue-600' },
    ],
    isPrivate: true,
  },
];

const Projects: React.FC = () => {
  const { language, t } = useLanguage();
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [showreelIndex, setShowreelIndex] = useState<number | null>(null);
  const [scrollAngle, setScrollAngle] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollAngle(window.scrollY * 0.25);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openShowreel = (projectIdx: number | null) => {
    setShowreelIndex(projectIdx);
    setShowreelOpen(true);
  };

  return (
    <section
      id="projects"
      className="py-20 sm:py-28 relative overflow-hidden px-5 sm:px-8 lg:px-12"
    >
      <div className="w-full max-w-[1440px] mx-auto">
        {/* SIGNATURE LUSION SHOWREEL BLOCK: "PLAY [▶] REEL" framed by rotating '+' crosshairs */}
        <div className="mb-24 sm:mb-32">
          <div className="flex justify-between items-center mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={`top-${i}`}
                className="crosshair-mark"
                style={{
                  transform: `rotate(${scrollAngle * (i % 2 === 0 ? 1 : -1)}deg)`,
                }}
              >
                +
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openShowreel(null)}
            className="group relative w-full h-[260px] sm:h-[360px] lg:h-[420px] rounded-[24px] sm:rounded-[32px] overflow-hidden bg-[#0c0e14] flex items-center justify-center cursor-pointer shadow-[0_28px_70px_rgba(17,19,24,0.14)]"
            aria-label="Play Remotion Project Showreel"
          >
            {/* Ambient Cobalt & Cyan Motion Glow */}
            <div
              className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
              style={{
                background:
                  'radial-gradient(circle at 30% 50%, rgba(30,59,255,0.45) 0%, transparent 50%), radial-gradient(circle at 72% 45%, rgba(6,182,212,0.32) 0%, transparent 48%), linear-gradient(135deg, #0b0d14 0%, #14192b 100%)',
              }}
            />

            {/* Giant Background Subtle Preview Collage */}
            <div className="relative z-10 flex items-center justify-center gap-4 sm:gap-8 text-white px-4">
              <span className="text-4xl sm:text-6xl md:text-8xl font-black tracking-[-0.04em] uppercase transition-transform duration-500 group-hover:-translate-x-2">
                PLAY
              </span>
              <span className="w-16 h-12 sm:w-24 sm:h-16 md:w-28 md:h-[72px] rounded-full bg-white text-[#111318] group-hover:bg-[#1e3bff] group-hover:text-white flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110">
                <i className="fas fa-play text-base sm:text-xl md:text-2xl ml-1" />
              </span>
              <span className="text-4xl sm:text-6xl md:text-8xl font-black tracking-[-0.04em] uppercase transition-transform duration-500 group-hover:translate-x-2">
                REEL
              </span>
            </div>

            <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.2em] text-white/60">
              <span>REMOTION 4.0 // 18S SHOWREEL</span>
              <span>
                {language === 'id' ? 'KLIK UNTUK MEMUTAR' : 'CLICK TO LAUNCH'}
              </span>
            </div>
          </button>

          <div className="flex justify-between items-center mt-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <span
                key={`bot-${i}`}
                className="crosshair-mark"
                style={{
                  transform: `rotate(${-scrollAngle * (i % 2 === 0 ? 1 : -1)}deg)`,
                }}
              >
                +
              </span>
            ))}
          </div>
        </div>

        {/* LUSION ASYMMETRIC SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20 pb-8 border-b border-gray-500/15">
          <div>
            <span className="block text-[11px] font-mono uppercase tracking-[0.2em] opacity-55 mb-2">
              {language === 'id' ? '03 // KARYA PILIHAN' : '03 // SELECTED WORK'}
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] text-text leading-[1.02]">
              {t('projects_title_1')}{' '}
              <span className="gradient-text">{t('projects_title_2')}</span>
            </h2>
          </div>

          <p className="max-w-sm text-xs sm:text-sm uppercase tracking-[0.06em] leading-relaxed opacity-65 md:text-right font-mono">
            {t('projects_description')}
          </p>
        </div>

        {/* LUSION CARDLESS 2-COLUMN PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-14 sm:gap-y-18">
          {PROJECTS.map((proj, projIdx) => {
            const title = proj.titleKey ? t(proj.titleKey) : proj.titleText;
            const disciplineLine = [
              proj.tag,
              ...proj.techs.map((item) => item.name),
            ]
              .join(' • ')
              .toUpperCase();

            return (
              <article key={proj.id} className="group flex flex-col gap-4">
                {/* Borderless Rounded Media Preview */}
                <button
                  type="button"
                  onClick={() => openShowreel(projIdx)}
                  className="relative w-full aspect-[16/10] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#0c0e14] cursor-pointer block text-left"
                  aria-label={`Play Remotion demo for ${title}`}
                >
                  <Image
                    src={proj.image}
                    alt={title || 'Project'}
                    fill
                    className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
                    unoptimized
                  />
                  {/* Subtle Hover Motion Pill */}
                  <div className="absolute inset-0 bg-[#0b0d14]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#111318] text-[11px] font-mono font-bold uppercase tracking-widest shadow-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <i className="fas fa-play text-[9px] text-[#1e3bff]" />
                      <span>
                        {language === 'id'
                          ? 'Putar Demo Remotion'
                          : 'Play Motion Demo'}
                      </span>
                    </span>
                  </div>
                </button>

                {/* Discipline Tags Row (Direct below image, Lusion style) */}
                <div className="flex flex-col gap-1.5 pt-1">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] opacity-55 leading-snug">
                    {disciplineLine}
                  </span>

                  {/* Title with Arrow Slide-In on Hover */}
                  <div className="flex items-start justify-between gap-4">
                    <h3
                      onClick={() => openShowreel(projIdx)}
                      className="text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold tracking-[-0.025em] text-text flex items-center gap-2 cursor-pointer transition-colors group-hover:text-primary"
                    >
                      <span className="inline-block w-0 overflow-hidden opacity-0 group-hover:w-6 group-hover:opacity-100 transition-all duration-300 ease-out text-primary">
                        →
                      </span>
                      <span>{title}</span>
                    </h3>

                    {proj.isPrivate ? (
                      <span className="text-[11px] font-mono opacity-50 whitespace-nowrap pt-1.5">
                        <i className="fas fa-lock text-[9px] mr-1" />
                        Internal
                      </span>
                    ) : (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] font-mono font-bold uppercase tracking-wider opacity-65 hover:opacity-100 hover:text-primary whitespace-nowrap pt-1.5 transition-all"
                      >
                        {t('view_code')} ↗
                      </a>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm opacity-65 leading-relaxed max-w-xl">
                    {t(proj.descKey)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Centered Electric Cobalt Pill CTA */}
        <div className="flex justify-center mt-16 sm:mt-20">
          <a
            href="https://github.com/naufalfadh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#1e3bff] hover:bg-[#111318] text-white text-xs font-mono font-bold uppercase tracking-[0.16em] transition-all duration-300 shadow-[0_14px_34px_rgba(30,59,255,0.28)] hover:shadow-[0_14px_34px_rgba(17,19,24,0.2)]"
          >
            <i className="fab fa-github text-sm" />
            <span>
              {language === 'id'
                ? 'Lihat Semua Projek'
                : 'See All Projects'}
            </span>
            <span>→</span>
          </a>
        </div>
      </div>

      {/* Remotion Interactive Showreel Modal */}
      <ProjectShowreelModal
        isOpen={showreelOpen}
        selectedIndex={showreelIndex}
        onSelectIndex={(idx) => setShowreelIndex(idx)}
        onClose={() => setShowreelOpen(false)}
      />
    </section>
  );
};

export default Projects;
