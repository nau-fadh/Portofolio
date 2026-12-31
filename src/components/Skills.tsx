'use client';

import React, { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface BentoCardProps {
  className?: string;
  indexLabel?: string;
  icon: string;
  tag: string;
  subTag: string;
  children: React.ReactNode;
}

const BentoCard: React.FC<BentoCardProps> = ({
  className = '',
  indexLabel,
  icon,
  tag,
  subTag,
  children,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    glow.style.left = `${x}px`;
    glow.style.top = `${y}px`;
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className={`bento-card spotlight-card pills-visible ${className}`}
    >
      <div className="flex items-start justify-between gap-3 w-full">
        <div className="bento-icon-row">
          <div className="bento-icon">
            <i className={icon}></i>
          </div>
          <div>
            <span className="bento-tag block text-text font-bold">{tag}</span>
            <span className="text-xs opacity-50 uppercase tracking-wider font-bold text-gray-400">
              {subTag}
            </span>
          </div>
        </div>
        {indexLabel && (
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 whitespace-nowrap shrink-0">
            {indexLabel}
          </span>
        )}
      </div>
      <div className="bento-pills">{children}</div>
      <div ref={glowRef} className="bento-glow"></div>
    </div>
  );
};

const Skills: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <section id="skills" className="py-20 sm:py-28 relative overflow-hidden px-5 sm:px-8 lg:px-12">
      <div className="w-full max-w-[1440px] mx-auto relative z-10">
        {/* Lusion-style Asymmetric Statement Header */}
        <div className="mb-16 sm:mb-20 pb-8 border-b border-gray-500/15">
          <span className="block text-[11px] font-mono uppercase tracking-[0.2em] opacity-55 mb-3">
            {language === 'id' ? '02 // KAPABILITAS & TEKNOLOGI' : '02 // CAPABILITIES & STACK'}
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-[-0.04em] text-text leading-[1.02]">
              {t('skills_title_1')}{' '}
              <span className="gradient-text">{t('skills_title_2')}</span>
            </h2>
            <p className="max-w-md text-xs sm:text-sm leading-relaxed opacity-65 md:text-right">
              {t('skills_description')}
            </p>
          </div>
        </div>

        <div className="skills-bento items-stretch">

          {/* 1. Client Side */}
          <BentoCard
            indexLabel="SPEC 01"
            icon="fas fa-laptop-code"
            tag={language === 'id' ? 'Sisi Klien' : 'Client Side'}
            subTag={language === 'id' ? 'Pengembangan Frontend' : 'Frontend Development'}
            className="bento-md"
          >
            <span className="bpill" style={{ '--d': '0.05s' } as React.CSSProperties}><i className="fab fa-react mr-1.5"></i> React</span>
            <span className="bpill" style={{ '--d': '0.05s' } as React.CSSProperties}><i className="fas fa-table mr-1.5"></i> Kendo UI</span>
            <span className="bpill" style={{ '--d': '0.1s' } as React.CSSProperties}><i className="fab fa-js-square mr-1.5"></i> Next.js</span>
            <span className="bpill" style={{ '--d': '0.15s' } as React.CSSProperties}><i className="fab fa-html5 mr-1.5"></i> HTML/CSS</span>
            <span className="bpill" style={{ '--d': '0.2s' } as React.CSSProperties}><i className="fab fa-js mr-1.5"></i> JavaScript</span>
            <span className="bpill" style={{ '--d': '0.25s' } as React.CSSProperties}><i className="fas fa-layer-group mr-1.5"></i> DevExpress</span>
            <span className="bpill" style={{ '--d': '0.3s' } as React.CSSProperties}><i className="fas fa-wind mr-1.5"></i> Tailwind CSS</span>
          </BentoCard>

          {/* 2. Server Side */}
          <BentoCard
            indexLabel="SPEC 02"
            icon="fas fa-cubes"
            tag={language === 'id' ? 'Sisi Server' : 'Server Side'}
            subTag={language === 'id' ? 'Arsitektur Backend' : 'Backend Architecture'}
            className="bento-md"
          >
            <span className="bpill" style={{ '--d': '0.05s' } as React.CSSProperties}><i className="fab fa-microsoft mr-1.5"></i> ASP.NET Core</span>
            <span className="bpill" style={{ '--d': '0.1s' } as React.CSSProperties}><i className="fab fa-node-js mr-1.5"></i> Node.js</span>
            <span className="bpill" style={{ '--d': '0.15s' } as React.CSSProperties}><i className="fas fa-leaf mr-1.5"></i> Spring Boot</span>
            <span className="bpill" style={{ '--d': '0.2s' } as React.CSSProperties}><i className="fab fa-laravel mr-1.5"></i> Laravel</span>
            <span className="bpill" style={{ '--d': '0.05s' } as React.CSSProperties}><i className="fas fa-fire mr-1.5"></i> CodeIgniter</span>
            <span className="bpill" style={{ '--d': '0.25s' } as React.CSSProperties}><i className="fas fa-shield-alt mr-1.5"></i> RESTful API</span>
          </BentoCard>

          {/* 3. Data Storage */}
          <BentoCard
            indexLabel="SPEC 03"
            icon="fas fa-database"
            tag={language === 'id' ? 'Penyimpanan Data' : 'Data Storage'}
            subTag={language === 'id' ? 'Basis Data' : 'Databases'}
            className="bento-md"
          >
            <span className="bpill" style={{ '--d': '0.05s' } as React.CSSProperties}><i className="fas fa-server mr-1.5"></i> SSMS</span>
            <span className="bpill" style={{ '--d': '0.1s' } as React.CSSProperties}><i className="fas fa-database mr-1.5"></i> PostgreSQL</span>
            <span className="bpill" style={{ '--d': '0.15s' } as React.CSSProperties}><i className="fas fa-database mr-1.5"></i> MySQL</span>
            <span className="bpill" style={{ '--d': '0.2s' } as React.CSSProperties}><i className="fas fa-hdd mr-1.5"></i> Oracle</span>
          </BentoCard>

          {/* 4. Languages */}
          <BentoCard
            indexLabel="SPEC 04"
            icon="fas fa-terminal"
            tag={t('skills_programming')}
            subTag={language === 'id' ? 'Sintaks & Bahasa' : 'Syntax'}
            className="bento-md"
          >
            <span className="bpill" style={{ '--d': '0.05s' } as React.CSSProperties}><i className="fas fa-hashtag mr-1.5"></i> C#</span>
            <span className="bpill" style={{ '--d': '0.1s' } as React.CSSProperties}><i className="fab fa-java mr-1.5"></i> Java</span>
            <span className="bpill" style={{ '--d': '0.15s' } as React.CSSProperties}><i className="fab fa-php mr-1.5"></i> PHP</span>
            <span className="bpill" style={{ '--d': '0.15s' } as React.CSSProperties}><i className="fab fa-python mr-1.5"></i> Python</span>
            <span className="bpill" style={{ '--d': '0.2s' } as React.CSSProperties}><i className="fab fa-js mr-1.5"></i> JavaScript</span>
            <span className="bpill" style={{ '--d': '0.25s' } as React.CSSProperties}><i className="fas fa-code mr-1.5"></i> VB.NET</span>
          </BentoCard>

          {/* 5. DevOps & Tools */}
          <BentoCard
            indexLabel="SPEC 05"
            icon="fas fa-tools"
            tag={t('skills_others')}
            subTag={language === 'id' ? 'Alur Kerja & Alat' : 'Environment & Workflow'}
            className="bento-lg md:col-span-6 lg:col-span-6 w-full"
          >
            <span className="bpill" style={{ '--d': '0.05s' } as React.CSSProperties}><i className="fab fa-docker mr-1.5"></i> Docker</span>
            <span className="bpill" style={{ '--d': '0.1s' } as React.CSSProperties}><i className="fab fa-git-alt mr-1.5"></i> Git & GitHub</span>
            <span className="bpill" style={{ '--d': '0.05s' } as React.CSSProperties}><i className="fab fa-microsoft mr-1.5"></i> Azure DevOps</span>
            <span className="bpill" style={{ '--d': '0.15s' } as React.CSSProperties}><i className="fab fa-figma mr-1.5"></i> Figma</span>
            <span className="bpill" style={{ '--d': '0.2s' } as React.CSSProperties}><i className="fas fa-network-wired mr-1.5"></i> RFID System Integration</span>
            <span className="bpill" style={{ '--d': '0.25s' } as React.CSSProperties}><i className="fas fa-project-diagram mr-1.5"></i> UML & Database Design</span>
          </BentoCard>

        </div>
      </div>
    </section>
  );
};

export default Skills;
