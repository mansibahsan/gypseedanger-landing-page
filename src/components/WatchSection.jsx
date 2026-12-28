import { useState } from 'react';
import { Play, ExternalLink, Facebook, Instagram, Youtube, Eye, X } from 'lucide-react';

const REELS_URL = 'https://www.facebook.com/gypseedanger/reels/';
const INSTA_URL = 'https://www.instagram.com/gypsee_danger_09/';
const SHORTS_URL = 'https://www.youtube.com/@gypseedanger_09/shorts';

const PLATFORMS = [
  { id: 'youtube', label: 'YT SHORTS', handle: '@gypseedanger_09', url: SHORTS_URL, Icon: Youtube },
  { id: 'facebook', label: 'FACEBOOK', handle: 'gypseedanger', url: REELS_URL, Icon: Facebook },
  { id: 'instagram', label: 'INSTAGRAM', handle: '@gypsee_danger_09', url: INSTA_URL, Icon: Instagram },
];

const YT_SHORTS = [
  { id: 'b8gtzQno6aM', title: "RDR2 John's Signature Shot", views: '8.2K' },
  { id: 'R9DCIluW_WE', title: 'Mafia The Lucky Bastard', views: '6.9K' },
  { id: '-cWfM_aPjLg', title: 'GTA 5 Binoculars', views: '1.1K' },
  { id: 'C4SsQkqMFjk', title: 'GTA 5 Aim', views: '1.1K' },
  { id: 'wEw3zr7j7FE', title: 'GTA 5 Paleto Heist', views: '1.1K' },
  { id: 'RfBdDGhjOxg', title: 'Mafia The End of Morello', views: '4.3K' },
  { id: '8G7EWLN9YPc', title: "Mafia Sam's Death", views: '3.8K' },
  { id: 'MPHXfM1bZc0', title: 'RDR2 Dutch Has a Plan', views: '3.1K' },
  { id: 'Pw3azCX5sZI', title: 'RDR2 Shorts', views: '2.7K' },
  { id: 'lv-FYIeVV_Q', title: 'GTA 5 Trevor Finally Met Debra', views: '2.4K' },
];

const IG_REELS = [
  { id: 'Dbi3qXcCCEx', title: 'GTA V Los Santos' },
  { id: 'DZxf96tAZ7S', title: 'Mafia 2' },
  { id: 'DWeXgkIiqHt', title: 'Max Payne 3 Gameplay' },
  { id: 'DUaD99Fj_69', title: 'Watch Dogs' },
  { id: 'DQbcAgwj0Xa', title: 'CJ Meets OG Loc (GTA SA)' },
  { id: 'DXMCZP6iF5a', title: 'Liberty City' },
  { id: 'DZ7zDiPDGzN', title: 'Mafia 3' },
  { id: 'DWkYxm3gjj7', title: 'Max Payne 3 Part 15' },
  { id: 'DZ3O1TvvffB', title: 'RDR2 Swiss' },
  { id: 'DY-NrWEBOui', title: 'Uncharted 4 A Thief\'s End' },
  { id: 'DCC7-uqSocd', title: 'Far Cry 6' },
  { id: 'DT_1yfmjWmt', title: 'Max Payne 2 — Hey Max' },
  { id: 'DZHSQerymZ4', title: 'Graphics Outside' },
  { id: 'DVmuU5KETfk', title: 'GTA Online' },
  { id: 'DTPa8KgiLUh', title: 'Watch Dogs — Chicago' },
];

const FB_VIDEOS = [
  { id: '1041759838296032', title: 'GTA 5 Shorts' },
  { id: '959863293544198', title: 'Uncharted 4 Shorts' },
  { id: '1841533770157925', title: 'GTA 6 Trailer 3' },
];

function thumbUrl(id) {
  return `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
}
function embedUrl(id) {
  return `https://www.youtube.com/embed/${id}?autoplay=1`;
}
function fbEmbedUrl(id) {
  const pageUrl = `https://www.facebook.com/gypseedanger/videos/${id}/`;
  return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(pageUrl)}&show_text=false&width=400&height=711`;
}

export default function WatchSection() {
  const [active, setActive] = useState('youtube');
  const [playing, setPlaying] = useState(null);

  const activePlatform = PLATFORMS.find((p) => p.id === active);

  const openReel = (id) => setPlaying(id);
  const closeReel = () => setPlaying(null);

  return (
    <section id="watch" className="relative bg-[#050505] py-24 md:py-32 overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 hud-grid opacity-40" />
      <div className="absolute inset-0 scanlines pointer-events-none" />

      <div className="relative px-6 md:px-12">
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="font-mono text-xs text-[#1D4ED8] tracking-[0.3em] mb-3">// 05 — REELS &amp; SHORTS</div>
            <h2 className="font-heading text-4xl md:text-7xl text-white leading-none">
              REELS &amp; <span className="text-[#1D4ED8]">SHORTS</span>
            </h2>
            <p className="mt-4 max-w-lg text-white/50 text-sm md:text-base">
              Short-form clutch plays and cinematic cuts. Tap a tile to play the reel.
            </p>
          </div>

          <div className="flex gap-2">
            {PLATFORMS.map((p) => {
              const { Icon } = p;
              const isActive = active === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActive(p.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 border chamfer transition-all ${isActive
                      ? 'border-[#1D4ED8] bg-[#1D4ED8]/10 text-[#1D4ED8]'
                      : 'border-white/10 text-white/50 hover:border-[#1D4ED8]/50 hover:text-white'
                    }`}
                >
                  <Icon size={16} />
                  <span className="font-heading text-[10px] tracking-wider hidden sm:inline">{p.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* YouTube Shorts grid with real thumbnails */}
        {active === 'youtube' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3 md:gap-4">
            {YT_SHORTS.map((s) => (
              <button
                key={s.id}
                onClick={() => openReel(s.id)}
                className="group relative aspect-[9/16] overflow-hidden chamfer bg-[#080808] border border-white/10 hover:border-[#1D4ED8] transition-colors text-left"
              >
                <img
                  src={thumbUrl(s.id)}
                  alt={s.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#1D4ED8] transition-colors">
                  <Play size={12} className="text-white fill-white ml-0.5" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-2">
                  <div className="font-mono text-[10px] text-white/80 flex items-center gap-1 mb-1">
                    <Eye size={11} /> {s.views}
                  </div>
                  <div className="text-white text-[11px] font-medium leading-tight line-clamp-2">{s.title}</div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Instagram — clickable reel tiles */}
        {active === 'instagram' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3 md:gap-4">
            {IG_REELS.map((r) => (
              <a
                key={r.id}
                href={`https://www.instagram.com/reel/${r.id}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[9/16] overflow-hidden chamfer bg-[#080808] border border-white/10 hover:border-[#1D4ED8] transition-colors flex flex-col items-center justify-center gap-3 text-center p-3"
              >
                <div className="absolute inset-0 hud-grid opacity-30" />
                <div className="absolute top-2 right-2 z-10">
                  <Instagram size={14} className="text-white/30 group-hover:text-[#1D4ED8] transition-colors" />
                </div>
                <div className="relative z-10 w-12 h-12 rounded-full border-2 border-white/20 group-hover:border-[#1D4ED8] flex items-center justify-center transition-colors">
                  <Play size={18} className="text-white/50 group-hover:text-[#1D4ED8] fill-current transition-colors ml-0.5" />
                </div>
                <div className="relative z-10 text-white/60 group-hover:text-white text-[11px] font-medium leading-tight transition-colors">
                  {r.title}
                </div>
                <div className="relative z-10 font-mono text-[9px] text-white/30 tracking-widest">OPEN REEL</div>
              </a>
            ))}
          </div>
        )}

        {/* Facebook — real embedded videos */}
        {active === 'facebook' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3 md:gap-4">
            {FB_VIDEOS.map((v) => (
              <div
                key={v.id}
                className="relative aspect-[9/16] overflow-hidden chamfer bg-[#080808] border border-white/10 hover:border-[#1D4ED8] transition-colors"
              >
                <iframe
                  src={fbEmbedUrl(v.id)}
                  title={v.title}
                  loading="lazy"
                  scrolling="no"
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                />
              </div>
            ))}
            <a
              href={activePlatform.url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-[9/16] overflow-hidden chamfer bg-[#080808] border border-white/10 hover:border-[#1D4ED8] transition-colors flex flex-col items-center justify-center gap-3 text-white/50 hover:text-[#1D4ED8]"
            >
              <ExternalLink size={28} />
              <span className="font-mono text-[10px] text-center px-2 tracking-widest">VIEW ALL REELS</span>
            </a>
          </div>
        )}
      </div>

      {/* Video player modal */}
      {playing && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeReel}
        >
          <button
            className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white"
            onClick={closeReel}
          >
            <X size={24} />
          </button>
          <div
            className="relative w-full max-w-sm aspect-[9/16]"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={embedUrl(playing)}
              title="YouTube Short"
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}