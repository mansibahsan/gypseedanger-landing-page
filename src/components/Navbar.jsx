import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Youtube, ArrowUpRight } from 'lucide-react';
import { CHANNELS } from '@/data/portfolioData';

export default function Navbar({ sections }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, (y / max) * 100) : 0);

      const probe = y + window.innerHeight * 0.38;
      let current = '';
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= probe) current = s.id;
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sections]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#07080B]/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
            : 'bg-gradient-to-b from-[#07080B]/80 via-[#07080B]/30 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-20 flex items-center justify-between gap-6">
          {/* Brand lockup */}
          <a
            href="#hero"
            className="group flex items-center gap-3 shrink-0 focus:outline-none"
            aria-label="Gypsee Danger Home"
          >
            <div className="w-10 h-10 rounded-xl bg-black border border-[#22D3EE]/35 overflow-hidden flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.18)] group-hover:border-[#22D3EE]/70 transition-all duration-300 group-hover:scale-105">
              <img
                src="/logo-mark.png"
                alt="Gypsee Danger emblem"
                className="w-full h-full object-contain p-0.5"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-heading font-bold text-sm sm:text-[15px] tracking-tight text-[#F4F6FA]">
                Gypsee Danger
              </span>
              <span className="font-mono text-[10px] text-[#9BA3B4] tracking-[0.16em] uppercase mt-1 hidden sm:block">
                Gameplay Archive
              </span>
            </div>
          </a>

          {/* Desktop nav pills */}
          <nav
            className="hidden md:flex items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md"
            aria-label="Primary navigation"
          >
            {sections.map((s) => {
              const isActive = activeId === s.id;
              return (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
                    isActive ? 'text-white' : 'text-[#9BA3B4] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/[0.12]"
                    />
                  )}
                  <span className="relative z-10">{s.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + mobile trigger */}
          <div className="flex items-center gap-3">
            <a
              href={CHANNELS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#6D5AE6] to-[#4F46E5] hover:from-[#7C6BF0] hover:to-[#6366F1] text-white text-xs font-semibold transition-all duration-200 shadow-[0_0_24px_rgba(124,107,240,0.35)] hover:shadow-[0_0_32px_rgba(34,211,238,0.4)] ring-1 ring-[#22D3EE]/25"
            >
              <Youtube size={15} />
              <span>Subscribe</span>
              <ArrowUpRight size={13} className="opacity-80" />
            </a>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden w-10 h-10 rounded-xl glass-panel flex items-center justify-center text-[#F4F6FA] hover:border-white/20 transition-colors"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Hairline scroll progress bar */}
        <div className="h-[1px] w-full bg-transparent relative overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#7C6BF0] via-[#22D3EE] to-[#A5B4FC] transition-[width] duration-100 ease-out"
            style={{ width: `${scrollPct}%`, opacity: scrolled ? 1 : 0 }}
          />
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden bg-[#07080B]/95 backdrop-blur-2xl flex flex-col justify-between p-8 pt-28"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {sections.map((s, i) => (
                <motion.a
                  key={s.id}
                  href={`#${s.id}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex items-baseline gap-4 py-3 border-b border-white/[0.06]"
                >
                  <span className="font-mono text-xs text-[#22D3EE]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-heading font-bold text-3xl text-[#F4F6FA] group-hover:text-[#A5B4FC] transition-colors">
                    {s.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <a
              href={CHANNELS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#6D5AE6] to-[#4F46E5] text-white font-semibold text-sm shadow-[0_0_30px_rgba(124,107,240,0.4)] ring-1 ring-[#22D3EE]/30"
            >
              <Youtube size={18} />
              Subscribe on YouTube
              <ArrowUpRight size={15} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
