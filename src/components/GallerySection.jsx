import GallerySlider from '@/components/GallerySlider';

const SHOTS = [
  'https://media.base44.com/images/public/6a6ae37c7e757ffb3b2de69e/5d31e54e3_487058304_122110136486799521_1814074178849298688_n.jpg',
  'https://media.base44.com/images/public/6a6ae37c7e757ffb3b2de69e/7179ff254_759050092_122179854974799521_3234399997385030658_n.jpg',
  'https://media.base44.com/images/public/6a6ae37c7e757ffb3b2de69e/4f94d2de7_484838899_122102849948799521_5138851542567528291_n.jpg',
  'https://yt3.ggpht.com/-SGWWQMk5otVjJIHgeiFXUoWAzC8cNG7Jl_VXmAAnx9uFyLeiGY26LyIp3QZtU-Q1-gw6eFZfNP3=s640-c-fcrop64=1,38000000c7ffffff-rw-nd-v1',
  'https://yt3.ggpht.com/aadRjh8FnqU1ddeCZa0YklTfFgJd4FiZ-IwBwEpoUA196E-Ko0dt12pr4hK4uqjYb3uoA35u3aEm1Q=s640-c-fcrop64=1,38000000c7ffffff-rw-nd-v1',
  'https://media.base44.com/images/public/6a6ae37c7e757ffb3b2de69e/21f11beb7_0_0.jpg',
  'https://media.base44.com/images/public/6a6ae37c7e757ffb3b2de69e/02ee50326_485158768_122105143610799521_3388970690668371001_n.jpg',
  'https://media.base44.com/images/public/6a6ae37c7e757ffb3b2de69e/3da323a13_484813495_122105147012799521_108163513182062176_n.jpg',
  'https://media.base44.com/images/public/6a6ae37c7e757ffb3b2de69e/9cdf4b749_484621858_122104030508799521_3234650521862791809_n.jpg',
  'https://media.base44.com/images/public/6a6ae37c7e757ffb3b2de69e/2949d1e5e_484561937_122105138864799521_5412204152315598542_n.jpg',
];

export default function GallerySection() {
  return (
    <section id="screenshots" className="relative bg-[#050505] py-24 md:py-32 overflow-hidden border-t border-white/10">
      <div className="absolute inset-0 hud-grid opacity-50" />
      <div className="absolute inset-0 scanlines pointer-events-none" />

      <div className="relative px-6 md:px-12">
        <div className="mb-12">
          <div className="font-mono text-xs text-[#1D4ED8] tracking-[0.3em] mb-3">// 04 — SCREENSHOT VAULT</div>
          <h2 className="font-heading text-4xl md:text-7xl text-white leading-none">
            IN-GAME <span className="text-[#1D4ED8]">GALLERY</span>
          </h2>
          <p className="mt-4 max-w-xl text-white/50 text-sm md:text-base">
            Captured moments from the campaign frontlines — frames pulled straight from the action.
          </p>
        </div>

        {/* Compact slider with manual controls + thumbnails */}
        <GallerySlider images={SHOTS} />
      </div>
    </section>
  );
}