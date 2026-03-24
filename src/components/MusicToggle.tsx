import { useState, useRef, useEffect } from 'react';
import { HiMusicalNote, HiMiniPause } from 'react-icons/hi2';

export default function MusicToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create audio element with a royalty-free wedding instrumental
    // Replace this URL with your actual music file
    audioRef.current = new Audio();
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;

    // Using a placeholder — replace with actual music file path
    audioRef.current.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (!hasInteracted) {
      setHasInteracted(true);
    }

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {
        // Autoplay blocked — will try again on next click
      });
    }

    setIsPlaying(!isPlaying);
  };

  return (
    <button
      onClick={toggleMusic}
      className="fixed bottom-6 right-6 z-[90] w-11 h-11 rounded-full bg-white/80 border border-beige
        shadow-sm flex items-center justify-center text-warm-gray hover:text-gold
        transition-all duration-300 hover:shadow-md cursor-pointer backdrop-blur-sm"
      title={isPlaying ? 'Pause Music' : 'Play Music'}
    >
      {isPlaying ? (
        <HiMiniPause className="w-4 h-4" />
      ) : (
        <HiMusicalNote className="w-4 h-4" />
      )}

      {/* Spinning ring when playing */}
      {isPlaying && (
        <span className="absolute inset-0 rounded-full border border-gold/30 animate-ping" style={{ animationDuration: '2s' }} />
      )}
    </button>
  );
}
