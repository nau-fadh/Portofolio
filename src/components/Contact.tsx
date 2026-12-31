'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

const Contact: React.FC = () => {
  const { language, t } = useLanguage();
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Terjadi kesalahan saat mengirim pesan.');
      }

      setSuccess(
        language === 'id'
          ? 'Pesan Anda berhasil dikirim! Terima kasih.'
          : 'Your message has been sent successfully! Thank you.'
      );
      setName('');
      setEmail('');
      setMessage('');
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Gagal mengirim pesan. Silakan coba lagi nanti.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <section
        id="contact"
        className="py-20 sm:py-28 relative overflow-hidden px-5 sm:px-8 lg:px-12"
      >
        <div className="w-full max-w-[1440px] mx-auto space-y-12">
          {/* LUSION-STYLE DARK CLOSING STATEMENT CARD */}
          <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden bg-[#0c0e14] text-white px-6 sm:px-12 lg:px-16 py-16 sm:py-24 shadow-[0_32px_80px_rgba(17,19,24,0.16)]">
            {/* Ambient Cobalt & Violet Glow */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 18% 20%, rgba(30,59,255,0.34) 0%, transparent 45%), radial-gradient(circle at 82% 80%, rgba(6,182,212,0.22) 0%, transparent 48%), radial-gradient(circle at 50% 50%, rgba(124,58,237,0.12) 0%, transparent 55%)',
              }}
            />

            {/* Corner Crosshairs */}
            <span className="absolute top-6 left-7 font-mono text-sm text-white/35">+</span>
            <span className="absolute top-6 right-7 font-mono text-sm text-white/35">+</span>
            <span className="absolute bottom-6 left-7 font-mono text-sm text-white/35">+</span>
            <span className="absolute bottom-6 right-7 font-mono text-sm text-white/35">+</span>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Big Closing Headline */}
              <div className="lg:col-span-6 space-y-6">
                <span className="block text-[11px] font-mono uppercase tracking-[0.22em] text-cyan-300">
                  {language === 'id'
                    ? 'PUNYA IDE BESAR YANG SIAP DIWUJUDKAN?'
                    : 'IS YOUR BIG IDEA READY TO GO LIVE?'}
                </span>
                <h3 className="text-4xl sm:text-6xl font-extrabold tracking-[-0.04em] leading-[1.0] text-white">
                  {t('contact_title_main')}
                  <span className="text-[#4f6bff]">.</span>
                </h3>
                <p className="text-sm sm:text-base text-white/65 leading-relaxed max-w-md">
                  {language === 'id'
                    ? 'Kirimkan pesan langsung ke kotak masuk saya atau hubungi lewat kanal sosial di bawah untuk diskusi projek, kolaborasi, atau peluang kerja.'
                    : 'Send a direct message to my inbox or reach out via the channels below for enterprise systems, collaborations, or fullstack roles.'}
                </p>

                {/* Social Pill Row */}
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <a
                    href="https://www.linkedin.com/in/naufal-fadhlurrohman21/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#1e3bff] border border-white/10 text-xs font-mono font-bold text-white transition-all"
                  >
                    <i className="fab fa-linkedin-in text-[11px]" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="https://github.com/naufalfadh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#1e3bff] border border-white/10 text-xs font-mono font-bold text-white transition-all"
                  >
                    <i className="fab fa-github text-[11px]" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://wa.me/6282121686379/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-emerald-500 border border-white/10 text-xs font-mono font-bold text-white transition-all"
                  >
                    <i className="fab fa-whatsapp text-[11px]" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href="mailto:fadlurahman03@gmail.com"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-[#1e3bff] border border-white/10 text-xs font-mono font-bold text-white transition-all"
                  >
                    <i className="fas fa-envelope text-[11px]" />
                    <span>Email</span>
                  </a>
                </div>
              </div>

              {/* Right Crisp White Message Card */}
              <div className="lg:col-span-6">
                <form
                  onSubmit={handleSubmit}
                  className="bg-white text-[#111318] rounded-[24px] p-6 sm:p-8 space-y-4 shadow-2xl"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="form-name"
                        className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#5b6172] mb-1.5"
                      >
                        {language === 'id' ? 'Nama Lengkap' : 'Full Name'}
                      </label>
                      <input
                        id="form-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={
                          language === 'id'
                            ? 'Masukkan nama Anda'
                            : 'Enter your name'
                        }
                        required
                        className="w-full bg-[#f2f3fa] border border-transparent focus:border-[#1e3bff] focus:bg-white rounded-xl px-4 py-3 text-sm text-[#111318] placeholder:text-[#7c8396] focus:outline-none transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="form-email"
                        className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#5b6172] mb-1.5"
                      >
                        {language === 'id' ? 'Alamat Email' : 'Email Address'}
                      </label>
                      <input
                        id="form-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={
                          language === 'id'
                            ? 'Masukkan email Anda'
                            : 'Enter your email'
                        }
                        required
                        className="w-full bg-[#f2f3fa] border border-transparent focus:border-[#1e3bff] focus:bg-white rounded-xl px-4 py-3 text-sm text-[#111318] placeholder:text-[#7c8396] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="form-message"
                      className="block text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#5b6172] mb-1.5"
                    >
                      {language === 'id' ? 'Pesan Anda' : 'Your Message'}
                    </label>
                    <textarea
                      id="form-message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={
                        language === 'id'
                          ? 'Ceritakan kebutuhan atau projek Anda...'
                          : 'Tell me about your project or role...'
                      }
                      rows={4}
                      required
                      className="w-full bg-[#f2f3fa] border border-transparent focus:border-[#1e3bff] focus:bg-white rounded-xl px-4 py-3 text-sm text-[#111318] placeholder:text-[#7c8396] focus:outline-none transition-all resize-none"
                    />
                  </div>

                  {success && (
                    <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-xl text-xs font-mono">
                      <i className="fas fa-check-circle mr-2" /> {success}
                    </div>
                  )}

                  {error && (
                    <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-mono">
                      <i className="fas fa-times-circle mr-2" /> {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-full bg-[#111318] hover:bg-[#1e3bff] text-white font-mono font-bold text-xs uppercase tracking-[0.16em] transition-all duration-300 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                  >
                    {loading ? (
                      <>
                        <i className="fas fa-spinner animate-spin" />
                        <span>
                          {language === 'id' ? 'Mengirim...' : 'Sending...'}
                        </span>
                      </>
                    ) : (
                      <>
                        <span>
                          {language === 'id' ? 'Kirim Pesan' : 'Send Message'}
                        </span>
                        <span>→</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLEAN EDITORIAL FOOTER */}
      <footer className="py-10 px-5 sm:px-8 lg:px-12 border-t border-gray-500/15 bg-bg">
        <div className="w-full max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-xs font-mono opacity-65">
            <span className="font-black tracking-[0.2em] uppercase opacity-100 text-text">
              NAUFAL
            </span>
            <span>{t('footer_copyright')} All Rights Reserved.</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono opacity-65">
            <span>Jakarta / Bekasi, ID</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-[#111318] hover:bg-[#1e3bff] text-white flex items-center justify-center transition-all cursor-pointer shadow-md"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <i className="fas fa-arrow-up text-xs" />
            </button>
          </div>
        </div>

        {/* Floating Back to Top */}
        <button
          id="back-to-top"
          onClick={scrollToTop}
          className={`${
            showBackToTop
              ? 'visible opacity-100 translate-y-0 scale-100 pointer-events-auto'
              : 'pointer-events-none opacity-0 translate-y-4 scale-75'
          }`}
          title="Back to Top"
          aria-label="Back to Top"
        >
          <i className="fas fa-chevron-up" />
        </button>
      </footer>
    </>
  );
};

export default Contact;
