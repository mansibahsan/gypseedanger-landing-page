import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from 'lucide-react';

const AUTO_DELAY = 5500;

export default function GallerySlider({ images }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const count = images.length;

  const next = useCallback(() => {
    setIndex((p) => (p + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setIndex((p) => (p - 1 + count) % count);
  }, [count]);

  // Smooth auto-advance (5.5s, paused on hover or lightbox open)
  useEffect(() => {
    if (count <= 1 || paused || lightboxOpen) return;
    const t = setInterval(next, AUTO_DELAY);
    return () => clearInterval(t);
  }, [count, paused, lightboxOpen, next]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (!lightboxOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [lightboxOpen, next, prev]);

  if (!count) return null;
  const current = images[index];

  return (
    <>
      <div
        className="w-full"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Main cinematic wide stage */}
        <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0F1117] aspect-[16/9] max-h-[640px] w-full group shadow-[0_28px_80px_rgba(0,0,0,0.55)]">
          <AnimatePresence mode="wait">
            <motion.img
              key={current.src}
              src={current.src}
              alt={current.caption || `Screenshot ${index + 1}`}
              initial={{ opacity: 0, scale: 1.0 }}
              animate={{
                opacity: 1,
                scale: paused || lightboxOpen ? 1.02 : 1.07,
              }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                scale: { duration: paused || lightboxOpen ? 0.5 : AUTO_DELAY / 1000 + 0.6, ease: 'linear' },
              }}
              onClick={() => setLightboxOpen(true)}
              className="absolute inset-0 w-full h-full object-cover cursor-zoom-in will-change-transform"
            />
          </AnimatePresence>

          {/* Subtle edge gradients so UI controls always pop */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07080B]/90 via-[#07080B]/35 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#07080B]/55 to-transparent" />

          {/* Top-right controls */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
            <button
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}
              className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/90 hover:text-white hover:bg-black/75 transition-colors"
            >
              {paused ? <Play size={14} className="fill-current ml-0.5" /> : <Pause size={14} />}
            </button>
            <button
              onClick={() => setLightboxOpen(true)}
              aria-label="Open fullscreen"
              className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/90 hover:text-white hover:bg-black/75 transition-colors"
            >
              <Maximize2 size={14} />
            </button>
          </div>

          {/* Left / Right arrows */}
          <button
            onClick={prev}
            aria-label="Previous screenshot"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white opacity-75 group-hover:opacity-100 hover:bg-black/80 hover:border-white/30 transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            aria-label="Next screenshot"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white opacity-75 group-hover:opacity-100 hover:bg-black/80 hover:border-white/30 transition-all"
          >
            <ChevronRight size={20} />
          </button>

          {/* Bottom meta bar */}
          <div className="pointer-events-none absolute bottom-4 sm:bottom-5 inset-x-4 sm:inset-x-6 z-10 flex items-end justify-between gap-4">
            <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10">
              <span className="font-mono text-[11px] font-semibold text-[#22D3EE]">
                {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
              <span className="w-px h-3 bg-white/20" />
              <span className="text-xs text-[#E5E9F0] font-medium">
                {current.game || 'In-Game Capture'}
              </span>
            </div>

            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
              Click to expand
            </span>
          </div>

          {/* Smooth progress indicator along bottom edge */}
          {!paused && !lightboxOpen && (
            <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/10 z-20">
              <motion.div
                key={`progress-${index}`}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: AUTO_DELAY / 1000, ease: 'linear' }}
                className="h-full bg-gradient-to-r from-[#7C6BF0] to-[#22D3EE]"
              />
            </div>
          )}
        </div>

        {/* Clean thumbnail strip */}
        <div className="mt-4 grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-2.5">
          {images.map((item, idx) => {
            const isActive = idx === index;
            return (
              <button
                key={item.src}
                onClick={() => setIndex(idx)}
                aria-label={`View screenshot ${idx + 1}`}
                className={`relative aspect-[16/9] rounded-lg overflow-hidden border transition-all duration-200 ${
                  isActive
                    ? 'border-[#22D3EE] ring-2 ring-[#22D3EE]/30 opacity-100 scale-[1.02]'
                    : 'border-white/[0.08] opacity-50 hover:opacity-90 hover:border-white/25'
                }`}
              >
                <img
                  src={item.src}
                  alt={`Thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen view"
              className="absolute top-5 right-5 z-20 w-11 h-11 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 flex items-center justify-center text-white transition-colors"
            >
              <X size={20} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous screenshot"
              className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next screenshot"
              className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight size={22} />
            </button>

            <motion.img
              key={`lb-${current.src}`}
              src={current.src}
              alt={current.caption || `Screenshot ${index + 1}`}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[85vh] rounded-xl object-contain shadow-2xl border border-white/10"
            />

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-black/70 border border-white/10 font-mono text-xs text-[#E5E9F0]">
              {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')} · {current.game}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
