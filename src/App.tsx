import { useState } from 'react';
import CoverSection from './components/CoverSection';
import CoupleSection from './components/CoupleSection';
import CountdownSection from './components/CountdownSection';
import EventSection from './components/EventSection';
import LoveStorySection from './components/LoveStorySection';
import GallerySection from './components/GallerySection';
import RsvpSection from './components/RsvpSection';
import GiftSection from './components/GiftSection';
import WishesSection from './components/WishesSection';
import FooterSection from './components/FooterSection';
import MusicToggle from './components/MusicToggle';

export default function App() {
  const [coverVisible, setCoverVisible] = useState(true);
  const [coverFading, setCoverFading] = useState(false);
  const [contentVisible, setContentVisible] = useState(false);

  const handleOpen = () => {
    // Phase 1: fade out cover
    setCoverFading(true);

    // Phase 2: after cover fades, remove it and fade in content
    setTimeout(() => {
      setCoverVisible(false);
      setContentVisible(true);
      window.scrollTo({ top: 0 });
    }, 800);
  };

  return (
    <>
      {/* Cover overlay */}
      {coverVisible && (
        <div
          className={`transition-opacity duration-700 ease-out ${
            coverFading ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <CoverSection onOpen={handleOpen} />
        </div>
      )}

      {/* Main invitation content — only mounted after cover is gone */}
      {!coverVisible && (
        <div
          className={`transition-opacity duration-1000 ease-out ${
            contentVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <CoupleSection />
          <CountdownSection />
          <EventSection />
          <LoveStorySection />
          <GallerySection />
          <RsvpSection />
          <GiftSection />
          <WishesSection />
          <FooterSection />

          {contentVisible && <MusicToggle />}
        </div>
      )}
    </>
  );
}
