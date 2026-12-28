import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Film } from 'lucide-react';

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

  const embedSrc = playlist
    ? `https://www.youtube.com/embed/videoseries?list=${playlist.list}&autoplay=1&rel=0&modestbranding=1`
    : '';

  return (
    <AnimatePresence>
      {playlist && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-[#0F1117] border border-white/[0.12] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/[0.08]">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#22D3EE] mb-0.5">
                  <Film size={12} />
                  <span>Now Playing · {playlist.genre || playlist.status}</span>
                </div>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-[#F4F6FA] truncate">
                  {playlist.title}
                </h3>
              </div>

              <button
                onClick={onClose}
                className="shrink-0 w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.14] border border-white/10 flex items-center justify-center text-[#F4F6FA] transition-colors"
                aria-label="Close video player"
              >
                <X size={16} />
              </button>
            </div>

            {/* Player */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={embedSrc}
                title={playlist.title}
                className="absolute inset-0 w-full h-full"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                frameBorder="0"
              />
            </div>

            {/* Footer meta */}
            <div className="flex items-center justify-between flex-wrap gap-3 px-5 py-3.5 border-t border-white/[0.08] bg-[#0B0D12]">
              <div className="font-mono text-xs text-[#9BA3B4]">
                {playlist.episodesLabel} · {playlist.status}
              </div>
              <a
                href={`https://www.youtube.com/playlist?list=${playlist.list}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#22D3EE] hover:text-white transition-colors"
              >
                Open full playlist on YouTube
                <ExternalLink size={13} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
