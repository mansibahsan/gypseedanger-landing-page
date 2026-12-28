import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import KillFeedGallery from '@/components/KillFeedGallery';
import GallerySection from '@/components/GallerySection';
import WatchSection from '@/components/WatchSection';
import AboutSection from '@/components/AboutSection';
import CommsHub from '@/components/CommsHub';
import { NAV_SECTIONS } from '@/data/portfolioData';

export default function Home() {
  return (
    <div className="relative bg-[#07080B] text-[#F4F6FA] min-h-screen selection:bg-[#7C6BF0]/40 selection:text-white">
      <Navbar sections={NAV_SECTIONS} />

      <main>
        <Hero />
        <KillFeedGallery />
        <WatchSection />
        <GallerySection />
        <AboutSection />
      </main>

      <CommsHub />
    </div>
  );
}
