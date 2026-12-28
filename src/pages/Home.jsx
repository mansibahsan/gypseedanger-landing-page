import { useEffect, useState } from 'react';
import Hero from '@/components/Hero';
import KillFeedGallery from '@/components/KillFeedGallery';
import GallerySection from '@/components/GallerySection';
import WatchSection from '@/components/WatchSection';
import CommsHub from '@/components/CommsHub';
import AboutSection from '@/components/AboutSection';
import MagneticNav from '@/components/MagneticNav';
import ScrollProgress from '@/components/ScrollProgress';

const SECTIONS = [
  { id: 'hero', label: 'HOME' },
  { id: 'gallery', label: 'DROPS' },
  { id: 'about', label: 'ABOUT' },
  { id: 'screenshots', label: 'GALLERY' },
  { id: 'watch', label: 'WATCH' },
  { id: 'contact', label: 'COMMS' },
];

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative bg-[#050505] min-h-screen">
      {/* Glitch transition intro */}
      <div
        className={`fixed inset-0 z-[100] bg-[#050505] flex items-center justify-center transition-opacity duration-700 ${loaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
      >
        <div className="absolute inset-0 scanlines" />
        <div className="text-center">
          <div className="font-heading text-[#1D4ED8] text-2xl md:text-4xl glitch" data-text="GYPSEE DANGER">
            GYPSEE DANGER
          </div>
          <div className="mt-3 font-mono text-[10px] text-white/40 tracking-[0.4em]">
            ESTABLISHING CONNECTION<span className="animate-pulse">_</span>
          </div>
        </div>
        {/* scan sweep */}
        <div className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-[#1D4ED8]/10 to-transparent scan-sweep" />
      </div>

      <MagneticNav sections={SECTIONS} />
      <ScrollProgress sections={SECTIONS} />

      <main>
        <Hero />
        <KillFeedGallery />
        <AboutSection />
        <GallerySection />
        <WatchSection />
        <CommsHub />
      </main>
    </div>
  );
}