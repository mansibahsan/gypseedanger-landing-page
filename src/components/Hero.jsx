import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Play, Images, Youtube, Facebook, Instagram, ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';
import VideoModal from '@/components/VideoModal';
import { AmbientParticles, CINEMA_EASE, TiltCard } from '@/components/motion/MotionPrimitives';
import { HERO_BACKDROP, SERIES, CHANNELS } from '@/data/portfolioData';

const SPOTLIGHT_INTERVAL = 4500;

export default function Hero() {
  const sectionRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [modalSeries, setModalSeries] = useState(null);
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const activeSeries = SERIES[slideIdx];

  // Scroll-linked cinematic depth parallax
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  useEffect(() => {
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * -18;
      const y = (e.clientY / window.innerHeight - 0.5) * -14;
      setOffset({ x, y });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    if (paused || modalSeries) return;
    const t = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SERIES.length);
    }, SPOTLIGHT_INTERVAL);
    return () => clearInterval(t);
  }, [paused, modalSeries]);

  const prevSlide = (e) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev - 1 + SERIES.length) % SERIES.length);
  };

  const nextSlide = (e) => {
    e.stopPropagation();
    setSlideIdx((prev) => (prev + 1) % SERIES.length);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#07080B] flex items-end lg:items-center pt-24 pb-16 lg:pb-20"
    >
      {/* Cinematic full-bleed backdrop with scroll + mouse parallax */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="w-full h-full transition-transform duration-500 ease-out"
          style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0)` }}
        >
          <img
            src={HERO_BACKDROP}
            alt="Cinematic gaming worlds backdrop"
            className="w-full h-full object-cover object-center opacity-75"
          />
        </div>
      </motion.div>

      {/* Layered atmospheric scrims */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#07080B]/95 via-[#07080B]/65 to-[#07080B]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-[#07080B]/25 to-[#07080B]/60" />

      {/* Breathing violet & cyan aurora orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[620px] h-[620px] rounded-full blur-[140px] opacity-25 animate-aurora-a"
        style={{ background: 'radial-gradient(circle, #7C6BF0 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-1/4 w-[440px] h-[440px] rounded-full blur-[140px] opacity-[0.16] animate-aurora-b"
        style={{ background: 'radial-gradient(circle, #22D3EE 0%, transparent 70%)' }}
      />

      {/* Subtle active-game ambient tint behind the spotlight card */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: activeSeries.accent }}
        transition={{ duration: 0.9, ease: 'easeInOut' }}
        className="pointer-events-none hidden lg:block absolute bottom-10 right-[6%] w-[360px] h-[220px] rounded-full blur-[130px] opacity-[0.14]"
      />

      {/* Sparse floating dust motes */}
      <AmbientParticles />

      {/* Content container */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-8 items-end will-change-transform"
      >
        {/* Left editorial hero block */}
        <div className="lg:col-span-7 xl:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: CINEMA_EASE }}
            className="inline-flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full glass-panel border-[#22D3EE]/25 mb-6"
          >
            <img
              src="/logo-mark.png"
              alt=""
              className="w-6 h-6 rounded-full bg-black object-contain ring-1 ring-[#22D3EE]/40"
            />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D1D8E6]">
              Story-Driven Gameplay · Since 2022
            </span>
          </motion.div>

          {/* Masked line-by-line wordmark reveal */}
          <h1 className="font-heading font-bold tracking-[-0.035em] leading-[0.94] text-[clamp(3.25rem,8.5vw,6.75rem)]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.08, ease: CINEMA_EASE }}
                className="block text-[#F4F6FA]"
              >
                Gypsee
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.76, delay: 0.18, ease: CINEMA_EASE }}
                className="block bg-gradient-to-r from-[#A5B4FC] via-[#7C6BF0] to-[#22D3EE] bg-clip-text text-transparent text-cobalt-glow"
              >
                Danger
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: CINEMA_EASE }}
            className="mt-5 max-w-xl text-base sm:text-lg text-[#B4BCCB] leading-relaxed font-normal"
          >
            Cinematic playthroughs, rich single-player worlds, and short-form highlights —
            shared from the controller, crafted for players who love great games.
          </motion.p>

          {/* Dual high-contrast CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: CINEMA_EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              onClick={() => setModalSeries(activeSeries)}
              className="btn-shimmer group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#6D5AE6] to-[#4F46E5] hover:from-[#7C6BF0] hover:to-[#6366F1] text-white text-sm font-semibold transition-all duration-200 shadow-[0_12px_36px_-8px_rgba(124,107,240,0.65)] hover:shadow-[0_16px_44px_-8px_rgba(34,211,238,0.55)] ring-1 ring-[#22D3EE]/30 hover:-translate-y-0.5"
            >
              <Play size={15} className="fill-white" />
              Watch Featured Series
            </button>

            <a
              href="#gallery"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full glass-panel glass-panel-hover text-[#F4F6FA] text-sm font-medium hover:-translate-y-0.5"
            >
              <Images size={15} className="text-[#22D3EE]" />
              Explore Gallery
            </a>
          </motion.div>

          {/* Social links row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.46 }}
            className="mt-10 flex items-center gap-5"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6C7486]">
              Follow
            </span>
            <span className="w-8 h-px bg-white/10" />
            <div className="flex items-center gap-2.5">
              {[
                { label: 'YouTube', href: CHANNELS.youtube, Icon: Youtube },
                { label: 'Facebook', href: CHANNELS.facebook, Icon: Facebook },
                { label: 'Instagram', href: CHANNELS.instagram, Icon: Instagram },
              ].map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#9BA3B4] hover:text-white hover:border-[#22D3EE]/50 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right spotlight card slider with gentle 3D tilt */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.34, ease: CINEMA_EASE }}
          className="lg:col-span-5 xl:col-span-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <TiltCard maxTilt={3.2}>
            <div
              role="button"
              tabIndex={0}
              onClick={() => setModalSeries(activeSeries)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setModalSeries(activeSeries);
                }
              }}
              className="group relative w-full text-left rounded-2xl overflow-hidden glass-panel p-3.5 cursor-pointer transition-colors duration-300 hover:border-white/20 shadow-[0_24px_60px_rgba(0,0,0,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              {/* Dynamic ambient glow matching active game */}
              <div
                className="pointer-events-none absolute -inset-12 opacity-15 group-hover:opacity-30 transition-all duration-500 blur-3xl"
                style={{ background: activeSeries.accent }}
              />

              {/* Mini prev/next arrows */}
              <div className="absolute top-3 right-3 z-20 flex items-center gap-1">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous featured game"
                  className="w-6 h-6 rounded-full bg-white/[0.06] hover:bg-white/[0.16] border border-white/10 flex items-center justify-center text-[#CBD5E1] hover:text-white transition-colors"
                >
                  <ChevronLeft size={13} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next featured game"
                  className="w-6 h-6 rounded-full bg-white/[0.06] hover:bg-white/[0.16] border border-white/10 flex items-center justify-center text-[#CBD5E1] hover:text-white transition-colors"
                >
                  <ChevronRight size={13} />
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSeries.id}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.28, ease: CINEMA_EASE }}
                  className="relative flex items-center gap-4"
                >
                  <div className="relative w-20 sm:w-24 aspect-[3/4] rounded-xl overflow-hidden shrink-0 ring-1 ring-white/10">
                    <motion.img
                      src={activeSeries.img}
                      alt={activeSeries.title}
                      initial={{ scale: 1.08 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, ease: CINEMA_EASE }}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                      <div className="w-9 h-9 rounded-full bg-white/95 text-[#07080B] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Play size={14} className="fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1 py-1 pr-14">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: activeSeries.accent }}
                      />
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9BA3B4] truncate">
                        Now Highlighting
                      </span>
                    </div>
                    <h2 className="font-heading font-bold text-base sm:text-lg text-[#F4F6FA] leading-snug group-hover:text-white transition-colors line-clamp-2">
                      {activeSeries.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#9BA3B4] line-clamp-1">
                      {activeSeries.episodesLabel} · {activeSeries.genre}
                    </p>
                    <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#22D3EE] font-medium">
                      Play playlist
                      <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Subtle auto-progress hairline */}
              {!paused && !modalSeries && (
                <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/[0.06]">
                  <motion.div
                    key={`hero-prog-${slideIdx}`}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: SPOTLIGHT_INTERVAL / 1000, ease: 'linear' }}
                    className="h-full"
                    style={{ backgroundColor: activeSeries.accent }}
                  />
                </div>
              )}
            </div>
          </TiltCard>

          {/* Pagination indicators underneath card */}
          <div className="mt-3.5 flex items-center justify-center gap-2" role="tablist" aria-label="Featured series slides">
            {SERIES.map((s, idx) => {
              const isActive = idx === slideIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Highlight ${s.title}`}
                  onClick={() => setSlideIdx(idx)}
                  className="relative h-1.5 rounded-full transition-all duration-300 focus:outline-none"
                  style={{
                    width: isActive ? 28 : 8,
                    backgroundColor: isActive ? s.accent : 'rgba(255, 255, 255, 0.22)',
                    boxShadow: isActive ? `0 0 12px ${s.accent}99` : 'none',
                  }}
                />
              );
            })}
          </div>
        </motion.div>
      </motion.div>

      {/* Subtle scroll cue */}
      <a
        href="#series"
        aria-label="Scroll to Gameplay Series"
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 text-[#9BA3B4]/70 hover:text-[#22D3EE] transition-colors"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.22em]">Scroll</span>
        <ArrowDown size={14} className="animate-bounce" />
      </a>

      <VideoModal playlist={modalSeries} onClose={() => setModalSeries(null)} />
    </section>
  );
}
