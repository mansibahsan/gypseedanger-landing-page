import { useState } from 'react';
import { Image } from '@/components/ui/image';
import { ArrowUpRight } from 'lucide-react';
import VideoModal from '@/components/VideoModal';

const PLAYLISTS = [
  {
    title: 'Red Dead Redemption 2',
    tag: 'STORY GAMEPLAY',
    videos: '104 VIDEOS',
    kd: '7.3 K/D',
    acc: '96% ACC',
    img: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/library_600x900.jpg',
    list: 'PLBBV32sO2utefnYIpc2lHCKZhn78zgXoh',
  },
  {
    title: 'GTA 5 Enhanced Edition',
    tag: 'STORY GAMEPLAY',
    videos: '62 VIDEOS',
    kd: '5.0 K/D',
    acc: '88% ACC',
    img: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/library_600x900.jpg',
    list: 'PLBBV32sO2utf9-tRPx6ov7avceMY3fKSE',
  },
  {
    title: 'Mafia Definitive Edition',
    tag: 'NOIR CAMPAIGN',
    videos: '20 VIDEOS',
    kd: '4.2 K/D',
    acc: '89% ACC',
    img: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1030840/library_600x900.jpg',
    list: 'PLBBV32sO2utcTWajI-K-IPl2PZ5HfwEzi',
  },
  {
    title: "Uncharted 4: A Thief's End",
    tag: 'STORY RUN',
    videos: '8 VIDEOS',
    kd: '6.1 K/D',
    acc: '91% ACC',
    img: 'https://upload.wikimedia.org/wikipedia/en/1/1a/Uncharted_4_box_artwork.jpg',
    list: 'PLBBV32sO2utfOYjYju_7YLgFqqovc46cg',
  },
  {
    title: 'Ghost of Tsushima',
    tag: "DIRECTOR'S CUT",
    videos: '2 VIDEOS',
    kd: '5.8 K/D',
    acc: '94% ACC',
    img: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2215430/library_600x900.jpg',
    list: 'PLBBV32sO2utcgV0-izxcr8IYwqeq1oaFM',
  },
];

export default function KillFeedGallery() {
  const [active, setActive] = useState(null);

  return (
    <section id="gallery" className="relative bg-[#050505] py-24 md:py-32 overflow-hidden">
      {/* Section header */}
      <div className="px-6 md:px-12 mb-12">
        <div className="font-mono text-xs text-[#1D4ED8] tracking-[0.3em] mb-3">// 02 — KILL FEED</div>
        <h2 className="font-heading text-4xl md:text-7xl text-white leading-none">
          CONTENT <span className="text-[#1D4ED8]">DROPS</span>
        </h2>
      </div>

      {/* Grid: 3 on top row, 2 centered on bottom row */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-8 px-6 md:px-12">
        {PLAYLISTS.map((p, i) => (
          <article
            key={p.title}
            onClick={() => setActive(p)}
            className="group relative w-full max-w-[340px] cursor-pointer"
          >
            <div className="relative overflow-hidden chamfer" style={{ transform: 'rotate(-2deg)' }}>
              <div className="aspect-[3/4] relative">
                <Image
                  src={p.img}
                  alt={p.title}
                  fittingType="fill"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale-[40%] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

                {/* Video count badge */}
                <div className="absolute top-3 left-3 font-mono text-[10px] text-white bg-black/70 px-2 py-1 border border-white/10">
                  {p.videos}
                </div>

                {/* Match stats overlay on hover */}
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="font-mono text-xs space-y-1 border-l-2 border-[#1D4ED8] pl-3">
                    <div className="text-[#1D4ED8]">{p.kd}</div>
                    <div className="text-white/80">{p.acc}</div>
                    <div className="text-white/50">{p.tag}</div>
                  </div>
                </div>

                {/* Play indicator */}
                <div className="absolute top-3 right-3 w-8 h-8 bg-[#1D4ED8] flex items-center justify-center chamfer opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight size={16} className="text-[#050505]" />
                </div>
              </div>
            </div>
            <h3 className="mt-4 font-heading text-sm md:text-base text-white uppercase leading-tight group-hover:text-[#1D4ED8] transition-colors">
              {p.title}
            </h3>
            <a
              href={`https://www.youtube.com/playlist?list=${p.list}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block font-mono text-[10px] text-white/40 hover:text-[#1D4ED8] transition-colors"
            >
              VIEW FULL PLAYLIST →
            </a>
            <div className="absolute -top-2 -left-2 font-mono text-[9px] text-white/20">
              {String(i + 1).padStart(3, '0')}
            </div>
          </article>
        ))}
      </div>

      <VideoModal playlist={active} onClose={() => setActive(null)} />
    </section>
  );
}