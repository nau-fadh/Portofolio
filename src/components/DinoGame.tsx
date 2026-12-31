'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

class Cactus {
  x: number;
  width: number;
  height: number;
  y: number;
  color: string;

  constructor(canvasWidth: number, canvasHeight: number) {
    this.x = canvasWidth;
    this.width = Math.random() > 0.6 ? 18 : 10;
    this.height = Math.random() * 15 + 20;
    this.y = canvasHeight - this.height - 6;
    this.color = '#4361ee';
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.width, this.height);
    ctx.fillStyle = '#ff006e';
    ctx.fillRect(this.x + (this.width / 2) - 1, this.y, 2, this.height);
  }

  update(gameSpeed: number) {
    this.x -= gameSpeed;
  }
}

const AVATAR_EMOJIS: Record<string, string> = {
  cat: '🐱',
  robot: '🤖',
  alien: '👾',
};

const DinoGame: React.FC = () => {
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scoreSpanRef = useRef<HTMLSpanElement | null>(null);
  const highscoreSpanRef = useRef<HTMLSpanElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [gameOverState, setGameOverState] = useState<boolean>(false);
  const [highScore, setHighScore] = useState<number>(0);

  // States untuk Leaderboard & Input Nama
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [showNameInput, setShowNameInput] = useState<boolean>(false);
  const [nameInput, setNameInput] = useState<string>('');
  const [submittingScore, setSubmittingScore] = useState<boolean>(false);

  // States untuk Kustomisasi Avatar Dino
  const [avatarType, setAvatarType] = useState<string>('default');
  const [customAvatarBase64, setCustomAvatarBase64] = useState<string | null>(null);

  const isPlayingRef = useRef<boolean>(false);
  const gameSpeedRef = useRef<number>(4.5);
  const scoreRef = useRef<number>(0);
  const obstaclesRef = useRef<Cactus[]>([]);
  const nextObstacleTimerRef = useRef<number>(0);
  const animationIdRef = useRef<number | null>(null);

  // Refs untuk loop animasi game agar tidak stale closure
  const avatarTypeRef = useRef<string>('default');
  const customAvatarImgRef = useRef<HTMLImageElement | null>(null);

  // Dino object inside refs to keep it mutable across frames
  const dinoRef = useRef({
    x: 40,
    y: 116,
    width: 24,
    height: 28,
    vy: 0,
    isJumping: false,
    color: '#4cc9f0',
    draw(ctx: CanvasRenderingContext2D, canvasHeight: number, currentAvatarType: string, customImg: HTMLImageElement | null) {
      if (currentAvatarType === 'custom' && customImg && customImg.complete) {
        // Draw Custom Avatar Image (Circular Mask)
        ctx.save();
        ctx.beginPath();
        // Buat clip lingkaran agar foto rapi bulat
        const radius = Math.min(this.width, this.height) / 2 + 1;
        ctx.arc(this.x + this.width / 2, this.y + this.height / 2, radius, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(customImg, this.x, this.y, this.width, this.height);
        ctx.restore();
      } else if (currentAvatarType !== 'default' && AVATAR_EMOJIS[currentAvatarType]) {
        // Draw Emoji Avatar
        ctx.font = '26px Arial';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(AVATAR_EMOJIS[currentAvatarType], this.x - 2, this.y - 2);
      } else {
        // Draw Default Retro Cyber Dino
        const isLight = document.documentElement.classList.contains('light');
        const activeColor = isLight ? '#0077b6' : this.color;
        ctx.fillStyle = activeColor;
        ctx.fillRect(this.x, this.y, this.width, this.height - 6);
        ctx.fillRect(this.x + 8, this.y - 6, 16, 10); // Head
        ctx.fillStyle = isLight ? '#f9fafb' : '#10111a'; // Eye
        ctx.fillRect(this.x + 18, this.y - 3, 2, 2);
        ctx.fillStyle = activeColor; // Feet
        ctx.fillRect(this.x + 2, this.y + this.height - 6, 5, 6);
        ctx.fillRect(this.x + 14, this.y + this.height - 6, 5, 6);
      }
    },
    jump() {
      if (!this.isJumping) {
        this.vy = -8.5;
        this.isJumping = true;
      }
    },
    update(gravity: number, canvasHeight: number) {
      this.vy += gravity;
      this.y += this.vy;
      if (this.y > canvasHeight - 34) {
        this.y = canvasHeight - 34;
        this.vy = 0;
        this.isJumping = false;
      }
    }
  });

  const gravity = 0.55;

  // Fetch Leaderboard
  const fetchLeaderboard = async () => {
    try {
      const res = await fetch('/api/leaderboard');
      if (res.ok) {
        const data = await res.json();
        if (data && data.leaderboard) {
          setLeaderboard(data.leaderboard);
        }
      }
    } catch (e) {
      console.error('Gagal memuat leaderboard:', e);
    }
  };

  // Submit Score
  const submitScore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;

    setSubmittingScore(true);
    try {
      const res = await fetch('/api/leaderboard', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: nameInput,
          score: scoreRef.current,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data && data.leaderboard) {
          setLeaderboard(data.leaderboard);
        }
      }
    } catch (error) {
      console.error('Gagal mengirim skor:', error);
    } finally {
      setSubmittingScore(false);
      setShowNameInput(false);
      setNameInput('');
      setGameOverState(true);
    }
  };

  // Ubah tipe avatar dino
  const changeAvatar = (type: string) => {
    avatarTypeRef.current = type;
    setAvatarType(type);
    localStorage.setItem('dino-avatar-type', type);
    drawInitialState();
  };

  // Tangani upload foto kustom
  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Batasi ukuran file 1MB agar muat di localStorage
    if (file.size > 1024 * 1024) {
      alert(language === 'id' ? 'Ukuran foto terlalu besar! Maksimal 1MB.' : 'Photo size too large! Max 1MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      if (base64) {
        localStorage.setItem('dino-custom-avatar', base64);
        setCustomAvatarBase64(base64);

        const img = new Image();
        img.onload = () => {
          customAvatarImgRef.current = img;
          changeAvatar('custom');
        };
        img.src = base64;
      }
    };
    reader.readAsDataURL(file);
  };

  // Load highscore, leaderboard, dan avatar pada mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = parseInt(localStorage.getItem('dino-highscore') || '0');
      setHighScore(saved);
      if (highscoreSpanRef.current) {
        highscoreSpanRef.current.textContent = String(saved).padStart(5, '0');
      }

      // Load avatar preferences
      const savedAvatarType = localStorage.getItem('dino-avatar-type') || 'default';
      const savedCustomAvatar = localStorage.getItem('dino-custom-avatar');

      if (savedCustomAvatar) {
        setCustomAvatarBase64(savedCustomAvatar);
        const img = new Image();
        img.onload = () => {
          customAvatarImgRef.current = img;
          // Set type setelah image ter-load sempurna
          avatarTypeRef.current = savedAvatarType;
          setAvatarType(savedAvatarType);
          drawInitialState();
        };
        img.src = savedCustomAvatar;
      } else {
        avatarTypeRef.current = savedAvatarType === 'custom' ? 'default' : savedAvatarType;
        setAvatarType(avatarTypeRef.current);
      }
    }
    fetchLeaderboard();
  }, []);

  const drawInitialState = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw Ground
    const isLight = document.documentElement.classList.contains('light');
    ctx.strokeStyle = isLight ? 'rgba(0, 0, 0, 0.12)' : 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - 6);
    ctx.lineTo(canvas.width, canvas.height - 6);
    ctx.stroke();

    // Reset dino y
    dinoRef.current.y = canvas.height - 34;
    dinoRef.current.draw(ctx, canvas.height, avatarTypeRef.current, customAvatarImgRef.current);
  };

  const startGame = () => {
    setIsPlaying(true);
    setGameOverState(false);
    setShowNameInput(false);
    isPlayingRef.current = true;
    scoreRef.current = 0;
    gameSpeedRef.current = 4.5;
    obstaclesRef.current = [];
    nextObstacleTimerRef.current = 0;

    const canvas = canvasRef.current;
    if (canvas) {
      dinoRef.current.y = canvas.height - 34;
      dinoRef.current.vy = 0;
    }

    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current);
    }
    runGameLoop();
  };

  const gameOver = () => {
    setIsPlaying(false);
    isPlayingRef.current = false;

    if (animationIdRef.current) {
      cancelAnimationFrame(animationIdRef.current);
    }

    const currentScore = scoreRef.current;
    if (currentScore > highScore) {
      setHighScore(currentScore);
      localStorage.setItem('dino-highscore', String(currentScore));
      if (highscoreSpanRef.current) {
        highscoreSpanRef.current.textContent = String(currentScore).padStart(5, '0');
      }
    }

    // Tampilkan modal input nama jika skor di atas 0
    if (currentScore > 0) {
      setShowNameInput(true);
    } else {
      setGameOverState(true);
    }
  };

  const runGameLoop = () => {
    if (!isPlayingRef.current) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Ground Level
    const isLight = document.documentElement.classList.contains('light');
    ctx.strokeStyle = isLight ? 'rgba(0, 0, 0, 0.12)' : 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - 6);
    ctx.lineTo(canvas.width, canvas.height - 6);
    ctx.stroke();

    // Dino Update
    dinoRef.current.update(gravity, canvas.height);
    dinoRef.current.draw(ctx, canvas.height, avatarTypeRef.current, customAvatarImgRef.current);

    // Obstacle Logic
    if (nextObstacleTimerRef.current <= 0) {
      obstaclesRef.current.push(new Cactus(canvas.width, canvas.height));
      nextObstacleTimerRef.current = Math.random() * 45 + 50;
    } else {
      nextObstacleTimerRef.current--;
    }

    const obstacles = obstaclesRef.current;
    const dino = dinoRef.current;

    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      obs.update(gameSpeedRef.current);
      obs.draw(ctx);

      // Hitbox Collision Check (AABB)
      if (
        dino.x < obs.x + obs.width &&
        dino.x + dino.width > obs.x &&
        dino.y < obs.y + obs.height &&
        dino.y + dino.height > obs.y
      ) {
        gameOver();
        return;
      }

      // Remove offscreen
      if (obs.x + obs.width < 0) {
        obstacles.splice(i, 1);
      }
    }

    // Score Progression
    scoreRef.current++;
    if (scoreSpanRef.current) {
      scoreSpanRef.current.textContent = String(scoreRef.current).padStart(5, '0');
    }

    // Speed progression
    if (scoreRef.current % 400 === 0 && gameSpeedRef.current < 10) {
      gameSpeedRef.current += 0.5;
    }

    animationIdRef.current = requestAnimationFrame(runGameLoop);
  };

  const triggerJumpAction = () => {
    // Abaikan klik pemicu lompatan jika sedang input nama
    if (showNameInput) return;

    if (!isPlayingRef.current) {
      startGame();
    } else {
      dinoRef.current.jump();
    }
  };

  useEffect(() => {
    drawInitialState();

    const handleKeyDown = (e: KeyboardEvent) => {
      // Abaikan shortcut keyboard lompatan jika sedang mengisi input nama
      if (showNameInput) return;

      // Abaikan jika user sedang mengetik di input, textarea, atau select
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable) return;

      if (e.code === 'Space') {
        e.preventDefault();
        triggerJumpAction();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
    };
  }, [highScore, showNameInput, theme]);

  const handleStageMouseDown = () => {
    triggerJumpAction();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    triggerJumpAction();
  };

  const handleMobileButtonClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    triggerJumpAction();
  };

  return (
    <section id="arcade-game" className="py-20 sm:py-24 relative overflow-hidden bg-bg border-t border-black/5 px-5 sm:px-8 lg:px-12">
      <div className="w-full max-w-[1440px] mx-auto relative z-10">

        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="block text-[11px] font-mono uppercase tracking-[0.2em] opacity-55 mb-3">
            {language === 'id' ? '06 // ISTIRAHAT SEJENAK' : '06 // TAKE A BREAK'}
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-[-0.03em] text-text">
            {t('arcade_title_1')} <span className="gradient-text">{t('arcade_title_2')}</span>
          </h2>
          <p className="text-[#5b6172] text-xs md:text-sm mt-3">
            <span className="hidden sm:inline">
              {language === 'id' ? (
                <>
                  Tekan <kbd className="px-2 py-0.5 bg-white rounded text-xs border border-black/15 text-[#111318] font-mono shadow-sm">SPACE</kbd> atau klik area game untuk melompat!
                </>
              ) : (
                <>
                  Press <kbd className="px-2 py-0.5 bg-white rounded text-xs border border-black/15 text-[#111318] font-mono shadow-sm">SPACE</kbd> or click the stage to jump!
                </>
              )}
            </span>
            <span className="sm:hidden">
              {language === 'id' ? 'Ketuk tombol di bawah untuk mulai & melompat!' : 'Tap the button below to play & jump!'}
            </span>
          </p>
        </div>

        {/* Arcade Machine Wrapper (Clean White Editorial Card) */}
        <div className="max-w-5xl mx-auto bg-white rounded-[24px] border border-black/8 p-4 sm:p-6 shadow-[0_20px_50px_rgba(17,19,24,0.06)]">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            
            {/* COLUMN 1: Dino Canvas Game (7 Cols) */}
            <div className="md:col-span-7 flex flex-col justify-between">
              
              {/* Console Top Info Bar */}
              <div className="flex justify-between items-center mb-4 font-mono text-xs border-b border-white/5 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                  <span className="font-bold uppercase text-gray-300">
                    SCORE: <span ref={scoreSpanRef} className="text-cyan-400 font-black">00000</span>
                  </span>
                </div>
                <div className="text-gray-500 font-bold uppercase">
                  HI-SCORE: <span ref={highscoreSpanRef} className="text-purple-400">00000</span>
                </div>
              </div>

              {/* Main Canvas Stage */}
              <div
                onClick={handleStageMouseDown}
                onTouchStart={handleTouchStart}
                className="relative w-full bg-[#0d1117] rounded-xl border border-gray-800 overflow-hidden select-none touch-none h-[180px] cursor-pointer"
                id="game-stage"
              >
                <canvas ref={canvasRef} width="600" height="150" className="w-full h-full block" />

                {/* Modal Input Nama (New Record) */}
                {showNameInput && (
                  <div className="absolute inset-0 bg-black bg-opacity-80 flex flex-col items-center justify-center text-center p-4 z-30 cursor-default" onClick={(e) => e.stopPropagation()} onTouchStart={(e) => e.stopPropagation()}>
                    <div className="text-lg md:text-xl text-yellow-400 font-black mb-1 animate-pulse tracking-wide font-mono">
                      <i className="fas fa-star"></i> NEW RECORD! <i className="fas fa-star"></i>
                    </div>
                    <p className="text-[10px] text-gray-400 font-mono mb-3">
                      Your score: <span className="text-cyan-400 font-bold">{scoreRef.current}</span>. Enter your name to save:
                    </p>
                    <form onSubmit={submitScore} className="flex flex-col items-center gap-3">
                      <input
                        type="text"
                        maxLength={15}
                        value={nameInput}
                        onChange={(e) => setNameInput(e.target.value)}
                        placeholder="Enter your name"
                        required
                        disabled={submittingScore}
                        className="bg-gray-900 border border-cyan-500/30 text-white font-mono text-center text-sm rounded-xl px-4 py-2 w-56 focus:outline-none focus:border-cyan-400"
                        autoFocus
                      />
                      <button
                        type="submit"
                        disabled={submittingScore || nameInput.trim().length === 0}
                        className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-gray-950 font-bold rounded-xl text-[10px] uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer"
                      >
                        {submittingScore ? 'Saving...' : 'Submit Score'}
                      </button>
                    </form>
                  </div>
                )}

                {/* Start / Game Over Overlay Menu */}
                {(!isPlaying && !showNameInput || gameOverState) && (
                  <div id="game-overlay" className="absolute inset-0 bg-[#f2f3fa]/92 backdrop-blur-sm flex flex-col items-center justify-center text-center p-4 transition-opacity duration-300">
                    <div id="overlay-icon" className="text-3xl text-[#1e3bff] mb-2 animate-bounce">
                      <i className="fas fa-gamepad"></i>
                    </div>
                    <h3 id="overlay-title" className="text-sm sm:text-base font-black text-[#111318] uppercase tracking-wider font-mono">
                      {gameOverState
                        ? 'GAME OVER'
                        : language === 'id' ? 'TEKAN SPACE UNTUK MULAI' : 'PRESS SPACE TO PLAY'}
                    </h3>
                    <p id="overlay-desc" className="text-[11px] text-[#5b6172] font-mono mt-1">
                      {gameOverState
                        ? language === 'id' ? 'Tekan SPACE atau ketuk untuk ulang' : 'Press SPACE or TAP to retry'
                        : language === 'id' ? 'atau klik di dalam kotak ini' : 'or click inside this box'}
                    </p>
                  </div>
                )}
              </div>

              {/* AVATAR & CUSTOM PHOTO SELECTOR */}
              <div className="mt-4 p-3.5 bg-[#f2f3fa] rounded-xl border border-black/8 font-mono text-[10px] text-[#5b6172]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="font-bold uppercase tracking-wider text-[#1e3bff]">
                    <i className="fas fa-user-astronaut mr-1"></i> {language === 'id' ? 'Kustomisasi Avatar:' : 'Customize Avatar:'}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => changeAvatar('default')}
                      className={`px-3 py-1.5 rounded-lg border font-bold transition-all cursor-pointer ${avatarType === 'default' ? 'bg-[#111318] text-white border-[#111318]' : 'bg-white text-[#5b6172] border-black/10 hover:text-[#111318]'}`}
                    >
                      🦖 Classic
                    </button>
                    <button
                      onClick={() => changeAvatar('cat')}
                      className={`px-3 py-1.5 rounded-lg border font-bold transition-all cursor-pointer ${avatarType === 'cat' ? 'bg-[#111318] text-white border-[#111318]' : 'bg-white text-[#5b6172] border-black/10 hover:text-[#111318]'}`}
                    >
                      🐱 Cat
                    </button>
                    <button
                      onClick={() => changeAvatar('robot')}
                      className={`px-3 py-1.5 rounded-lg border font-bold transition-all cursor-pointer ${avatarType === 'robot' ? 'bg-[#111318] text-white border-[#111318]' : 'bg-white text-[#5b6172] border-black/10 hover:text-[#111318]'}`}
                    >
                      🤖 Robot
                    </button>
                    <button
                      onClick={() => changeAvatar('alien')}
                      className={`px-3 py-1.5 rounded-lg border font-bold transition-all cursor-pointer ${avatarType === 'alien' ? 'bg-[#111318] text-white border-[#111318]' : 'bg-white text-[#5b6172] border-black/10 hover:text-[#111318]'}`}
                    >
                      👾 Alien
                    </button>

                    {/* Tombol Upload / Custom Foto */}
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleAvatarUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    <button
                      onClick={() => fileInputRef.current?.click()}
                      className={`px-3 py-1.5 rounded-lg border font-bold transition-all cursor-pointer flex items-center gap-1.5 ${avatarType === 'custom' ? 'bg-[#1e3bff] text-white border-[#1e3bff]' : 'bg-white text-[#5b6172] border-black/10 hover:text-[#111318]'}`}
                    >
                      {customAvatarBase64 ? (
                        <div className="flex items-center gap-1.5">
                          <img
                            src={customAvatarBase64}
                            alt="Custom Preview"
                            className="w-3.5 h-3.5 rounded-full border border-white/50 object-cover"
                          />
                          <span>{language === 'id' ? 'Foto Anda' : 'Your Photo'}</span>
                        </div>
                      ) : (
                        <>
                          <i className="fas fa-upload text-[9px]"></i>
                          <span>{language === 'id' ? 'Unggah Foto' : 'Upload Photo'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Mobile Controls Helper */}
              {!isPlaying && !showNameInput && (
                <div className="sm:hidden mt-4">
                  <button
                    onClick={handleMobileButtonClick}
                    className="w-full py-3 bg-[#111318] hover:bg-[#1e3bff] text-white rounded-full font-bold font-mono active:scale-95 transition-all text-xs shadow-md"
                  >
                    <i className="fas fa-arrow-up mr-1.5"></i>
                    {language === 'id' ? 'KETUK UNTUK MULAI' : 'TAP TO PLAY'}
                  </button>
                </div>
              )}
              {isPlaying && !showNameInput && (
                <div className="sm:hidden mt-4">
                  <button
                    onClick={handleMobileButtonClick}
                    className="w-full py-3 bg-[#1e3bff] text-white rounded-full font-bold font-mono active:scale-95 transition-all text-xs shadow-md"
                  >
                    <i className="fas fa-arrow-up mr-1.5"></i>
                    {language === 'id' ? 'KETUK UNTUK LOMPAT' : 'TAP TO JUMP'}
                  </button>
                </div>
              )}

            </div>

            {/* COLUMN 2: Leaderboard Panel (5 Cols - plenty of room so names never truncate) */}
            <div className="md:col-span-5 flex flex-col bg-[#f2f3fa] rounded-2xl border border-black/8 p-4 sm:p-5 font-mono text-xs text-[#111318] min-h-[180px] md:min-h-0 justify-between mt-4 md:mt-0">
              <div>
                <div className="flex items-center justify-between border-b border-black/10 pb-2.5 mb-3">
                  <span className="text-[#1e3bff] font-bold uppercase tracking-wider text-[10px] md:text-xs">
                    <i className="fas fa-trophy mr-1.5 text-amber-500"></i>
                    {language === 'id' ? 'PERINGKAT TERATAS' : 'TOP RACERS'}
                  </span>
                  <span className="text-[#5b6172] font-bold text-[9px] md:text-[10px]">
                    {language === 'id' ? 'SEPANJANG WAKTU' : 'ALL TIME'}
                  </span>
                </div>
                
                <div className="space-y-2">
                  {leaderboard.length === 0 ? (
                    <div className="text-[#5b6172] text-center py-8">
                      {language === 'id' ? 'Memuat skor...' : 'Loading records...'}
                    </div>
                  ) : (
                    leaderboard.filter((entry) => entry && entry.name && typeof entry.score === 'number').map((entry, idx) => (
                      <div key={idx} className="flex justify-between items-center py-1.5 border-b border-black/5 last:border-b-0 font-mono gap-3">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`w-4 text-center font-black shrink-0 ${idx === 0 ? 'text-amber-500' : idx === 1 ? 'text-slate-500' : idx === 2 ? 'text-orange-600' : 'text-slate-400'}`}>
                            {idx + 1}
                          </span>
                          <span className="font-bold text-[#111318] truncate" title={entry.name}>{entry.name}</span>
                        </div>
                        <div className="flex items-center gap-2.5 shrink-0 ml-auto">
                          <span className="text-[#1e3bff] font-bold font-mono">{String(entry.score).padStart(5, '0')}</span>
                          <span className="text-[9px] text-[#5b6172] whitespace-nowrap">{entry.date}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="text-[9px] text-[#5b6172] text-center pt-2.5 mt-2 border-t border-black/8 font-mono uppercase">
                {language === 'id' ? 'Stasiun Arkade Offline v2.1' : 'Offline Arcade Station v2.1'}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default DinoGame;
