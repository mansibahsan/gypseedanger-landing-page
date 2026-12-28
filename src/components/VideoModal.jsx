import { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';

export default function VideoModal({ playlist, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    if (playlist) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [playlist, onClose]);

  if (!playlist) return null;

  const embedSrc = `https://www.youtube.com/embed/videoseries?list=${playlist.list}&autoplay=1&rel=0&modestbranding=1`;

  return (
    <div
      className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 scanlines"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4 gap-4">
          <div>
            <div className="font-mono text-xs text-[#1D4ED8] tracking-[0.3em] mb-1">// NOW PLAYING</div>
            <h3 className="font-heading text-lg md:text-2xl text-white uppercase leading-tight">
              {playlist.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="shrink-0 w-10 h-10 flex items-center justify-center border border-white/20 text-white hover:border-[#1D4ED8] hover:text-[#1D4ED8] chamfer transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="relative aspect-video w-full border border-white/10 chamfer overflow-hidden glow-red bg-black">
          <iframe
            src={embedSrc}
            title={playlist.title}
            className="absolute inset-0 w-full h-full"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            frameBorder="0"
          />
        </div>

        <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-white/40 uppercase tracking-widest flex-wrap gap-2">
          <span>{playlist.videos} • {playlist.tag} • {playlist.kd}</span>
          <a
            href={`https://www.youtube.com/playlist?list=${playlist.list}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-[#1D4ED8] transition-colors"
          >
            OPEN ON YOUTUBE <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}