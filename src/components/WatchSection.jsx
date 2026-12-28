import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Facebook, Instagram, Youtube, Eye, X, ArrowUpRight } from 'lucide-react';
import { CINEMA_EASE, RevealHeading, SpotlightCard } from '@/components/motion/MotionPrimitives';
import { CHANNELS, YT_SHORTS, IG_REELS, FB_VIDEOS } from '@/data/portfolioData';

const PLATFORMS = [
  { id: 'youtube', label: 'YouTube Shorts', url: CHANNELS.youtubeShorts, Icon: Youtube },
  { id: 'instagram', label: 'Instagram Reels', url: CHANNELS.instagram, Icon: Instagram },
  { id: 'facebook', label: 'Facebook Reels', url: CHANNELS.facebook, Icon: Facebook },
];

function ytThumbUrl(id) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

function ytEmbedUrl(id) {
  return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
}

function fbEmbedUrl(id) {
  const pageUrl = `https://www.facebook.com/gypseedanger/videos/${id}/`;
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(pageUrl)}&show_text=false&width=400&height=711`;
}

/**
 * YouTube Short card with eager loading + smart fallback to franchise artwork
 * if YouTube returns an error or its grey 120×90 placeholder.
 */
function ShortTile({ short, onPlay, index }) {
  const [src, setSrc] = useState(ytThumbUrl(short.id));
  const [isFallback, setIsFallback] = useState(false);

  const handleFallback = () => {
    if (!isFallback) {
      setIsFallback(true);
      setSrc(short.fallbackImg);
    }
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.42, delay: (index % 5) * 0.055, ease: CINEMA_EASE }}
      onClick={() => onPlay(short)}
      className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-[#0F1117] border border-white/[0.08] hover:border-white/25 text-left transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
    >
      {/* Always-ready game poster layer so tiles never flash black while YouTube loads */}
      <img
        src={short.fallbackImg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover scale-105 brightness-75 transition-transform duration-500 group-hover:scale-110"
      />
      <img
        src={src}
        alt={short.title}
        onError={handleFallback}
        onLoad={(e) => {
          // YouTube serves a 120x90 grey image when a thumbnail doesn't exist
          if (!isFallback && e.currentTarget.naturalWidth <= 120) {
            handleFallback();
          }
        }}
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-500 ${
          isFallback
            ? 'opacity-0'
            : 'scale-[1.34] group-hover:scale-[1.42]'
        }`}
      />

      {/* Per-game ambient glow on hover */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{
          background: `radial-gradient(circle at 50% 85%, ${short.accent}48 0%, transparent 65%)`,
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-[#07080B]/20 to-black/35" />

      {/* Top row: game chip + play icon */}
      <div className="relative z-10 flex items-center justify-between p-3">
        <span className="px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 font-mono text-[10px] text-[#E5E9F0]">
          {short.game}
        </span>
        <div className="w-8 h-8 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white group-hover:bg-[#6D5AE6] group-hover:border-[#22D3EE] transition-all duration-200">
          <Play size={12} className="fill-current ml-0.5" />
        </div>
      </div>

      {/* Bottom caption */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-3.5">
        <div className="flex items-center gap-1 font-mono text-[10px] text-[#CBD5E1] mb-1">
          <Eye size={11} className="text-[#22D3EE]" />
          <span>{short.views} views</span>
        </div>
        <div className="font-heading font-semibold text-xs sm:text-sm text-[#F4F6FA] leading-snug line-clamp-2">
          {short.title}
        </div>
      </div>
    </motion.button>
  );
}

export default function WatchSection() {
  const [active, setActive] = useState('youtube');
  const [playingMedia, setPlayingMedia] = useState(null); // { platform: 'youtube' | 'facebook', id, title }

  const activePlatform = PLATFORMS.find((p) => p.id === active);

  useEffect(() => {
    if (!playingMedia) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setPlayingMedia(null);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [playingMedia]);

  return (
    <section
      id="shorts"
      className="relative bg-[#07080B] py-20 sm:py-28 border-t border-white/[0.06] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header + platform switcher */}
        <RevealHeading
          eyebrow="02 · Reels & Shorts"
          title="Quick Highlights"
          description="Short-form clutch moments, cinematic edits, and unforgettable scenes across platforms."
          className="mb-10 sm:mb-12"
          rightSlot={
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white/[0.04] border border-white/[0.08] self-start md:self-auto shrink-0">
              {PLATFORMS.map((p) => {
                const { Icon } = p;
                const isActive = active === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => setActive(p.id)}
                    className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-[#9BA3B4] hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="shorts-tab-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#6D5AE6] to-[#4F46E5] shadow-[0_0_20px_rgba(124,107,240,0.45)] ring-1 ring-[#22D3EE]/30"
                      />
                    )}
                    <Icon size={14} className="relative z-10" />
                    <span className="relative z-10 whitespace-nowrap">{p.label}</span>
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {active === 'youtube' && (
            <motion.div
              key="youtube"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              {/* YouTube Channel Profile Card (matches IG & FB tabs) */}
              <SpotlightCard
                accent="#22D3EE"
                className="rounded-2xl glass-panel p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
              >
                <div
                  className="pointer-events-none absolute -top-16 -right-16 w-72 h-72 rounded-full blur-[90px] opacity-20"
                  style={{ background: 'radial-gradient(circle, #7C6BF0 0%, #22D3EE 55%, transparent 80%)' }}
                />
                <div className="relative flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-black border-2 border-[#22D3EE]/45 overflow-hidden shrink-0 shadow-[0_0_24px_rgba(34,211,238,0.2)]">
                    <img
                      src="/logo-mark.png"
                      alt="GypseeDanger YouTube channel"
                      className="w-full h-full object-contain p-0.5"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-heading font-bold text-xl text-[#F4F6FA]">
                        GypseeDanger
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[10px] text-[#22D3EE]">
                        YouTube
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#9BA3B4]">
                      @gypseedanger_09 · 330+ videos · 213K+ views
                    </p>
                  </div>
                </div>

                <a
                  href={CHANNELS.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer relative z-20 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#6D5AE6] to-[#4F46E5] hover:from-[#7C6BF0] hover:to-[#6366F1] text-white text-xs font-semibold transition-all duration-200 ring-1 ring-[#22D3EE]/25 shrink-0"
                >
                  <Youtube size={14} />
                  Subscribe on YouTube
                  <ArrowUpRight size={13} />
                </a>
              </SpotlightCard>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
                {YT_SHORTS.map((s, idx) => (
                  <ShortTile
                    key={s.id}
                    short={s}
                    index={idx}
                    onPlay={(item) => setPlayingMedia({ platform: 'youtube', id: item.id, title: item.title })}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {active === 'instagram' && (
            <motion.div
              key="instagram"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              {/* Instagram Profile Card */}
              <SpotlightCard
                accent="#A855F7"
                className="rounded-2xl glass-panel p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
              >
                <div
                  className="pointer-events-none absolute -top-16 -right-16 w-72 h-72 rounded-full blur-[90px] opacity-20"
                  style={{ background: 'radial-gradient(circle, #A855F7 0%, #22D3EE 60%, transparent 80%)' }}
                />
                <div className="relative flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-black border-2 border-[#7C6BF0]/55 overflow-hidden shrink-0 shadow-[0_0_24px_rgba(124,107,240,0.28)]">
                    <img
                      src="/logo-mark.png"
                      alt="gypsee_danger_09 Instagram profile"
                      className="w-full h-full object-contain p-0.5"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-heading font-bold text-xl text-[#F4F6FA]">
                        @gypsee_danger_09
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[10px] text-[#22D3EE]">
                        Instagram
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#9BA3B4]">
                      Gypsee Danger Gaming · 15 followers · 51 following
                    </p>
                  </div>
                </div>

                <a
                  href={activePlatform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer relative z-20 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#6D5AE6] to-[#4F46E5] hover:from-[#7C6BF0] hover:to-[#6366F1] text-white text-xs font-semibold transition-all duration-200 ring-1 ring-[#22D3EE]/25 shrink-0"
                >
                  <Instagram size={14} />
                  Follow on Instagram
                  <ArrowUpRight size={13} />
                </a>
              </SpotlightCard>

              {/* Crisp 5x2 grid of real Instagram wall shots */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
                {IG_REELS.map((r, idx) => (
                  <motion.a
                    key={r.id}
                    href={r.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: idx * 0.04, ease: CINEMA_EASE }}
                    className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#0F1117] border border-white/[0.08] hover:border-white/25 transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
                  >
                    <img
                      src={r.poster}
                      alt={r.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                      style={{
                        background: `radial-gradient(circle at 50% 85%, ${r.accent}42 0%, transparent 65%)`,
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/90 via-[#07080B]/15 to-black/25" />

                    <div className="relative z-10 flex items-center justify-between p-3">
                      <span className="px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10 font-mono text-[10px] text-[#E5E9F0]">
                        {r.game}
                      </span>
                      <div className="w-7 h-7 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/90 group-hover:bg-white group-hover:text-[#07080B] transition-all duration-200">
                        <Play size={11} className="fill-current ml-0.5" />
                      </div>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 z-10 p-3.5">
                      <div className="font-heading font-semibold text-xs sm:text-sm text-[#F4F6FA] leading-snug line-clamp-1">
                        {r.title}
                      </div>
                      <div className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] text-[#CBD5E1] group-hover:text-[#22D3EE] transition-colors">
                        View reel
                        <ArrowUpRight size={10} />
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          )}

          {active === 'facebook' && (
            <motion.div
              key="facebook"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-5"
            >
              {/* Crisp Facebook Page profile card matching the real page */}
              <SpotlightCard
                accent="#22D3EE"
                className="rounded-2xl glass-panel p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
              >
                <div
                  className="pointer-events-none absolute -top-16 -right-16 w-72 h-72 rounded-full blur-[90px] opacity-20"
                  style={{ background: 'radial-gradient(circle, #7C6BF0 0%, #22D3EE 55%, transparent 75%)' }}
                />
                <div className="relative flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-black border-2 border-[#22D3EE]/45 overflow-hidden shrink-0 shadow-[0_0_24px_rgba(34,211,238,0.2)]">
                    <img
                      src="/logo-mark.png"
                      alt="Gypsee Danger Facebook profile"
                      className="w-full h-full object-contain p-0.5"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading font-bold text-xl text-[#F4F6FA]">
                        Gypsee Danger
                      </h3>
                      <span className="px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-[10px] text-[#22D3EE]">
                        Facebook
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-[#9BA3B4]">
                      15 followers · 20+ scenic gameplay reels
                    </p>
                  </div>
                </div>

                <a
                  href={activePlatform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shimmer relative z-20 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#6D5AE6] to-[#4F46E5] hover:from-[#7C6BF0] hover:to-[#6366F1] text-white text-xs font-semibold transition-all duration-200 ring-1 ring-[#22D3EE]/25 shrink-0"
                >
                  <Facebook size={14} />
                  Open Facebook Reels
                  <ArrowUpRight size={13} />
                </a>
              </SpotlightCard>

              {/* Crisp 5x2 grid matching Instagram Reels style (no extra placeholder box) */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
                {FB_VIDEOS.map((v, idx) => {
                  const cardInner = (
                    <>
                      <img
                        src={v.poster}
                        alt={v.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div
                        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                        style={{
                          background: `radial-gradient(circle at 50% 85%, ${v.accent}42 0%, transparent 65%)`,
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/90 via-[#07080B]/15 to-black/25" />

                      <div className="relative z-10 flex items-center justify-between p-3">
                        <span className="px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-md border border-white/10 font-mono text-[10px] text-[#E5E9F0]">
                          {v.game}
                        </span>
                        <div className="w-7 h-7 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-white/90 group-hover:bg-white group-hover:text-[#07080B] transition-all duration-200">
                          <Play size={11} className="fill-current ml-0.5" />
                        </div>
                      </div>

                      <div className="absolute inset-x-0 bottom-0 z-10 p-3.5">
                        <div className="font-heading font-semibold text-xs sm:text-sm text-[#F4F6FA] leading-snug line-clamp-1">
                          {v.title}
                        </div>
                        <div className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] text-[#CBD5E1] group-hover:text-[#22D3EE] transition-colors">
                          {v.playable ? 'Play reel' : 'View reel'}
                          <ArrowUpRight size={10} />
                        </div>
                      </div>
                    </>
                  );

                  if (v.playable) {
                    return (
                      <motion.button
                        key={v.id}
                        type="button"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.38, delay: idx * 0.04, ease: CINEMA_EASE }}
                        onClick={() => setPlayingMedia({ platform: 'facebook', id: v.id, title: v.title })}
                        className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#0F1117] border border-white/[0.08] hover:border-white/25 text-left transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
                      >
                        {cardInner}
                      </motion.button>
                    );
                  }

                  return (
                    <motion.a
                      key={v.id}
                      href={v.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.38, delay: idx * 0.04, ease: CINEMA_EASE }}
                      className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#0F1117] border border-white/[0.08] hover:border-white/25 transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
                    >
                      {cardInner}
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom channel link */}
        <div className="mt-10 flex justify-center">
          <a
            href={activePlatform.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel glass-panel-hover text-xs font-medium text-[#D1D8E6]"
          >
            View all on {activePlatform.label}
            <ArrowUpRight size={14} className="text-[#22D3EE]" />
          </a>
        </div>
      </div>

      {/* Short / Reel video modal */}
      <AnimatePresence>
        {playingMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setPlayingMedia(null)}
          >
            <button
              onClick={() => setPlayingMedia(null)}
              aria-label="Close video player"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/15 flex items-center justify-center text-white transition-colors"
            >
              <X size={18} />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[360px] aspect-[9/16] rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl"
            >
              <iframe
                src={
                  playingMedia.platform === 'facebook'
                    ? fbEmbedUrl(playingMedia.id)
                    : ytEmbedUrl(playingMedia.id)
                }
                title={playingMedia.title}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                frameBorder="0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
