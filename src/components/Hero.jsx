import { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';

const BG_IMAGE = 'https://base44.app/api/apps/6a6ae37c7e757ffb3b2de69e/files/mp/public/6a6ae37c7e757ffb3b2de69e/547cc82f6_hero-bg.png';

export default function Hero() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40;
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      setOffset({ x, y });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-[#050505] scanlines flex items-center justify-center"
    >
      {/* Aesthetic background with parallax */}
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `scale(1.12) translate(${offset.x}px, ${offset.y}px)` }}
      >
        <div className="absolute inset-0 opacity-55">
          <img src={BG_IMAGE} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-[#050505]/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/60 via-transparent to-[#050505]/60" />
      </div>

      {/* HUD corner markers */}
      <div className="absolute top-6 left-6 z-20 font-mono text-[10px] text-white/40">
        LAT 40.7128° N / LON 74.0060° W
      </div>
      <div className="absolute top-6 right-16 z-20 font-mono text-[10px] text-[#1D4ED8] flex items-center gap-2">
        <span className="w-2 h-2 bg-[#1D4ED8] rounded-full animate-pulse" /> SIGNAL LIVE
      </div>

      {/* Massive typographic cutout */}
      <div className="relative z-20 text-center px-4 select-none">
        <h1 className="font-heading leading-[0.82] text-white text-[clamp(3.5rem,15vw,16rem)] tracking-tight">
          <span className="block">GYPSEE</span>
          <span className="block text-[#1D4ED8] text-glow-red">DANGER</span>
        </h1>
        <div className="mt-6 flex items-center justify-center gap-3 font-mono text-xs md:text-sm text-white/60 uppercase tracking-[0.3em]">
          <span className="w-8 h-px bg-[#1D4ED8]" />
          Gaming Portfolio
          <span className="w-8 h-px bg-[#1D4ED8]" />
        </div>
      </div>

      {/* CTA */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-20">
        <a
          href="#gallery"
          className="group inline-flex items-center gap-3 bg-[#1D4ED8] text-[#050505] font-heading text-sm md:text-base px-8 py-4 chamfer heartbeat hover:scale-105 transition-transform"
        >
          <Play size={16} className="fill-current" />
          WATCH LATEST DROP
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 font-mono text-[9px] text-white/40 tracking-widest">
        ▼ SCROLL TO ENGAGE
      </div>
    </section>
  );
}