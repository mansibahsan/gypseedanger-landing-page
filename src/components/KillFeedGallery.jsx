import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowUpRight, Film } from 'lucide-react';
import VideoModal from '@/components/VideoModal';
import { CINEMA_EASE, RevealHeading, SpotlightCard } from '@/components/motion/MotionPrimitives';
import { SERIES, CHANNELS } from '@/data/portfolioData';

function SeriesCard({ item, onSelect, className = '', wide = false, index = 0 }) {
  const [imgSrc, setImgSrc] = useState(wide ? item.backdrop : item.img);

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: CINEMA_EASE }}
      className={className}
    >
      <SpotlightCard
        as="article"
        accent={item.accent}
        onClick={() => onSelect(item)}
        className="group h-full w-full flex flex-col rounded-2xl bg-[#0F1117] border border-white/[0.08] cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.2] shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
      >
        {/* Artwork */}
        <img
          src={imgSrc}
          alt={item.title}
          onError={() => {
            if (imgSrc !== item.img) setImgSrc(item.img);
          }}
          className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
            wide ? 'object-center' : 'object-top'
          }`}
        />

        {/* Ambient per-game color glow on hover */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 20% 100%, ${item.accent}42 0%, transparent 62%)`,
          }}
        />

        {/* Cinematic readability gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-[#07080B]/45 to-black/15" />

        {/* Top metadata badges */}
        <div className="relative z-20 flex items-center justify-between p-4 sm:p-5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/10 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#F4F6FA]">
            <Film size={11} style={{ color: item.accent }} />
            {item.episodesLabel}
          </span>

          <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/15 flex items-center justify-center text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 group-hover:bg-white group-hover:text-[#07080B] transition-all duration-300">
            <Play size={15} className="fill-current ml-0.5" />
          </div>
        </div>

        {/* Bottom content */}
        <div className="relative z-20 mt-auto p-5 sm:p-6 flex flex-col justify-end h-full">
          <div className="flex flex-col gap-2 pt-24 sm:pt-32">
            <div className="flex items-center gap-2">
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: item.accent }}
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#CBD5E1]">
                {item.status} · {item.genre}
              </span>
            </div>

            <h3
              className={`font-heading font-bold text-[#F4F6FA] tracking-tight leading-tight ${
                wide ? 'text-2xl sm:text-4xl' : 'text-xl sm:text-2xl'
              }`}
            >
              {item.title}
            </h3>

            <p
              className={`text-sm text-[#B4BCCB] leading-relaxed ${
                wide ? 'max-w-lg line-clamp-2' : 'line-clamp-2'
              }`}
            >
              {item.hook}
            </p>

            <div className="pt-2 flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                Watch Series
                <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
              </span>

              <a
                href={`https://www.youtube.com/playlist?list=${item.list}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 font-mono text-[10px] text-[#CBD5E1] hover:text-white transition-colors"
              >
                Playlist
                <ArrowUpRight size={11} />
              </a>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export default function KillFeedGallery() {
  const [active, setActive] = useState(null);
  const [featured, ...others] = SERIES;

  return (
    <section id="series" className="relative bg-[#07080B] py-20 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <RevealHeading
          eyebrow="01 · Playthrough Archive"
          title="Gameplay Series"
          description="Full story campaigns and curated highlights. Pick a world to start watching right here."
          className="mb-12"
          rightSlot={
            <a
              href={CHANNELS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-full glass-panel glass-panel-hover text-xs font-medium text-[#D1D8E6]"
            >
              All playlists on YouTube
              <ArrowUpRight size={14} className="text-[#22D3EE]" />
            </a>
          }
        />

        {/* Balanced 3-column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <SeriesCard
            item={featured}
            onSelect={setActive}
            wide
            index={0}
            className="md:col-span-2 min-h-[380px] sm:min-h-[430px]"
          />

          {others.map((item, idx) => (
            <SeriesCard
              key={item.id}
              item={item}
              onSelect={setActive}
              index={idx + 1}
              className="min-h-[360px] sm:min-h-[410px]"
            />
          ))}
        </div>
      </div>

      <VideoModal playlist={active} onClose={() => setActive(null)} />
    </section>
  );
}
