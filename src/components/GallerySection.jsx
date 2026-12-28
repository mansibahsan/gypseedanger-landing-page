import { RevealHeading } from '@/components/motion/MotionPrimitives';
import GallerySlider from '@/components/GallerySlider';
import { GALLERY_SHOTS } from '@/data/portfolioData';

export default function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative bg-[#07080B] py-20 sm:py-28 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle ambient light wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] rounded-full blur-[160px] opacity-[0.11] animate-aurora-b"
        style={{ background: 'radial-gradient(circle, #7C6BF0 0%, rgba(34,211,238,0.4) 50%, transparent 72%)' }}
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        <RevealHeading
          eyebrow="03 · Screenshot Vault"
          title="Captured Worlds"
          description="Favorite frames pulled straight from the campaigns. Hover to pause or click any shot to inspect fullscreen."
          className="mb-10 sm:mb-12"
          rightSlot={
            <div className="font-mono text-xs text-[#9BA3B4] shrink-0">
              {GALLERY_SHOTS.length} curated captures
            </div>
          }
        />

        <GallerySlider images={GALLERY_SHOTS} />
      </div>
    </section>
  );
}
