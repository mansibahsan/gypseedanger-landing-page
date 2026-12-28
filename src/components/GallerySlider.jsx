import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function GallerySlider({ images }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (images.length <= 1) return;
    const t = setInterval(() => setI((p) => (p + 1) % images.length), 1000);
    return () => clearInterval(t);
  }, [images.length]);

  if (!images.length) return null;
  const go = (d) => setI((p) => (p + d + images.length) % images.length);

  return (
    <div className="w-full max-w-3xl mx-auto">
      {/* Main viewport */}
      <div className="relative overflow-hidden chamfer border border-white/10 aspect-[16/9] bg-[#080808] group">
        {images.map((src, idx) => (
          <img
            key={idx}
            src={src}
            alt={`Gallery frame ${idx + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${idx === i ? 'opacity-100' : 'opacity-0'
              }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-3 left-4 font-mono text-[10px] text-white/60 tracking-widest pointer-events-none">
          // FRAME {String(i + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </div>

        {/* Prev / Next */}
        <button
          onClick={() => go(-1)}
          aria-label="Previous"
          className="absolute left-0 top-0 bottom-0 w-12 flex items-center justify-center bg-gradient-to-r from-black/60 to-transparent text-white/70 hover:text-[#1D4ED8] hover:bg-black/40 transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Next"
          className="absolute right-0 top-0 bottom-0 w-12 flex items-center justify-center bg-gradient-to-l from-black/60 to-transparent text-white/70 hover:text-[#1D4ED8] hover:bg-black/40 transition-colors"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
        {images.map((src, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            aria-label={`Go to frame ${idx + 1}`}
            className={`relative shrink-0 w-20 aspect-[16/9] overflow-hidden border transition-all ${idx === i ? 'border-[#1D4ED8] opacity-100' : 'border-white/10 opacity-50 hover:opacity-90'
              }`}
          >
            <img src={src} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}