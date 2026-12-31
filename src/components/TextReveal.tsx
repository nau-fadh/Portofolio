'use client';

import React, { useEffect, useState } from 'react';

const WORDS = ['SOLUTIONS.', 'ENTERPRISE.', 'INNOVATION.', 'SYSTEMS.', 'SCALABILITY.'];

const TextReveal: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % WORDS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      aria-label="Engineering Statement"
      className="py-16 sm:py-24 px-5 sm:px-8 lg:px-12 bg-[#eaedf8] border-y border-black/5 overflow-hidden"
    >
      <div className="w-full max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-center gap-3 md:gap-8">
        <div className="md:w-1/2 text-center md:text-right">
          <h2 className="text-5xl sm:text-6xl md:text-8xl font-black text-[#111318] tracking-[-0.04em] select-none uppercase leading-none">
            I CODE
          </h2>
        </div>

        <div className="md:w-1/2 text-center md:text-left relative h-16 sm:h-20 md:h-24 flex items-center justify-center md:justify-start overflow-hidden w-full">
          {WORDS.map((word, index) => {
            const isActive = index === activeIndex;
            return (
              <span
                key={word}
                className={`absolute font-black text-4xl sm:text-5xl md:text-7xl tracking-[-0.03em] uppercase gradient-text leading-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8 pointer-events-none'
                }`}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TextReveal;
