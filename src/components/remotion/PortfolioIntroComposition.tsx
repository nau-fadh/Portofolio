'use client';

import React from 'react';
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { IntroTheme } from './remotionTheme';

export type { IntroTheme };

export interface PortfolioIntroProps {
  theme: IntroTheme;
  language: 'id' | 'en';
}

export const PortfolioIntroComposition: React.FC<PortfolioIntroProps> = ({
  language,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Counter goes 0 -> 100 smoothly from frame 0 to frame 78
  const rawProgress = interpolate(frame, [0, 78], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const counterText = String(Math.round(rawProgress)).padStart(3, '0');

  // Bar morph phase at the end (frame 76 -> 104): horizontal bar folds slightly & NF mark locks in
  const morphSpring = spring({
    frame: Math.max(0, frame - 74),
    fps,
    config: { damping: 16, stiffness: 140, mass: 0.85 },
  });

  // Final white wipe reveal out
  const exitProgress = interpolate(
    frame,
    [durationInFrames - 18, durationInFrames],
    [0, 1],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.inOut(Easing.cubic),
    }
  );

  // Subtle cobalt accent glow behind the monogram at 100%
  const glowOpacity = interpolate(frame, [68, 88, 105], [0, 0.75, 0.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const barWidthPercent = interpolate(rawProgress, [0, 100], [4, 100]);
  const barVerticalBend = interpolate(morphSpring, [0, 1], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#000000',
        fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        color: '#ffffff',
        overflow: 'hidden',
      }}
    >
      {/* Subtle Cobalt-Cyan Radial Bloom when reaching 100 */}
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: glowOpacity,
        }}
      >
        <div
          style={{
            width: 520,
            height: 520,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(30,59,255,0.42) 0%, rgba(6,182,212,0.16) 45%, transparent 72%)',
            filter: 'blur(42px)',
          }}
        />
      </AbsoluteFill>

      {/* Top Minimal Metadata */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 56,
          right: 56,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 13,
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          letterSpacing: '0.2em',
          color: 'rgba(255,255,255,0.52)',
          textTransform: 'uppercase',
        }}
      >
        <span>NAUFAL FADHLURROHMAN</span>
        <span>{language === 'id' ? 'EDISI 2026' : 'EDITION 2026'}</span>
      </div>

      {/* Center Thick Lusion-style Progress Bar -> Monogram Lockup */}
      <AbsoluteFill
        style={{
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: 420,
            height: 160,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Horizontal Bar Track */}
          <div
            style={{
              width: 340,
              height: 18,
              backgroundColor: 'rgba(255,255,255,0.12)',
              overflow: 'hidden',
              borderRadius: 2,
              transform: `scaleX(${interpolate(barVerticalBend, [0, 1], [1, 0.28])}) rotate(${interpolate(barVerticalBend, [0, 1], [0, -90])}deg) translateY(${interpolate(barVerticalBend, [0, 1], [0, -56])}px)`,
              opacity: interpolate(barVerticalBend, [0.55, 1], [1, 0]),
            }}
          >
            <div
              style={{
                width: `${barWidthPercent}%`,
                height: '100%',
                background:
                  rawProgress > 82
                    ? 'linear-gradient(90deg, #ffffff 0%, #1e3bff 70%, #06b6d4 100%)'
                    : '#ffffff',
              }}
            />
          </div>

          {/* Morphing NF Mark appearing as bar bends into monogram */}
          <div
            style={{
              position: 'absolute',
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              opacity: interpolate(morphSpring, [0.15, 0.85], [0, 1]),
              transform: `scale(${interpolate(morphSpring, [0, 1], [0.82, 1])}) translateY(${interpolate(morphSpring, [0, 1], [18, 0])}px)`,
            }}
          >
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 16,
                background: 'linear-gradient(135deg, #1e3bff 0%, #06b6d4 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28,
                fontWeight: 900,
                letterSpacing: '-0.05em',
                color: '#ffffff',
                boxShadow: '0 0 42px rgba(30,59,255,0.55)',
              }}
            >
              NF
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              <span
                style={{
                  fontSize: 26,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                  lineHeight: 1,
                }}
              >
                NAUFAL.DEV
              </span>
              <span
                style={{
                  fontSize: 11,
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                  letterSpacing: '0.18em',
                  color: 'rgba(255,255,255,0.55)',
                  textTransform: 'uppercase',
                }}
              >
                {language === 'id' ? 'SIAP DILUNCURKAN' : 'SYSTEM READY'}
              </span>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      {/* Giant Bottom-Left Odometer Counter (Signature Lusion Detail) */}
      <div
        style={{
          position: 'absolute',
          left: 48,
          bottom: 24,
          display: 'flex',
          alignItems: 'baseline',
          gap: 12,
        }}
      >
        <span
          style={{
            fontSize: 124,
            fontWeight: 800,
            lineHeight: 0.9,
            letterSpacing: '-0.06em',
            color: 'rgba(255,255,255,0.18)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {counterText}
        </span>
        <span
          style={{
            fontSize: 13,
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
            letterSpacing: '0.16em',
            color: 'rgba(255,255,255,0.45)',
            textTransform: 'uppercase',
            marginBottom: 18,
          }}
        >
          {rawProgress >= 100
            ? language === 'id'
              ? 'SELESAI'
              : 'LOADED'
            : language === 'id'
            ? 'MEMUAT'
            : 'LOADING'}
        </span>
      </div>

      {/* Bottom-Right Subtle Corner Registration Marks */}
      <div
        style={{
          position: 'absolute',
          right: 56,
          bottom: 44,
          fontSize: 14,
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
          color: 'rgba(255,255,255,0.38)',
          letterSpacing: '0.18em',
        }}
      >
        + &nbsp; FULLSTACK / .NET / 3D
      </div>

      {/* White Curtain Wipe Transition matching Lusion's Black -> White reveal */}
      <AbsoluteFill
        style={{
          backgroundColor: '#f2f3fa',
          transform: `translateY(${interpolate(exitProgress, [0, 1], [100, 0])}%)`,
          pointerEvents: 'none',
        }}
      />
    </AbsoluteFill>
  );
};
