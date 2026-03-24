import { useState, useEffect } from 'react';
import floralCorner from '../assets/images/floral-corner.png';
import floralBg from '../assets/images/floral-bg.png';

interface CoverSectionProps {
  onOpen: () => void;
}

export default function CoverSection({ onOpen }: CoverSectionProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${floralBg})` }}
      >
        <div className="absolute inset-0 bg-ivory/85" />
      </div>

      {/* Corner decorations */}
      <img
        src={floralCorner}
        alt=""
        className="absolute top-0 left-0 w-36 sm:w-48 md:w-56 opacity-60 -rotate-0 pointer-events-none"
      />
      <img
        src={floralCorner}
        alt=""
        className="absolute top-0 right-0 w-36 sm:w-48 md:w-56 opacity-60 -scale-x-100 pointer-events-none"
      />
      <img
        src={floralCorner}
        alt=""
        className="absolute bottom-0 left-0 w-36 sm:w-48 md:w-56 opacity-60 rotate-180 -scale-x-100 pointer-events-none"
      />
      <img
        src={floralCorner}
        alt=""
        className="absolute bottom-0 right-0 w-36 sm:w-48 md:w-56 opacity-60 rotate-180 pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-lg">
        <p
          className={`font-sans text-sm tracking-[0.3em] uppercase text-warm-gray mb-6 transition-all duration-1000 ease-out ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          The Wedding of
        </p>

        <h1
          className={`font-display text-5xl sm:text-6xl md:text-7xl font-light text-charcoal leading-tight transition-all duration-1000 ease-out delay-200 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Ahmad
        </h1>

        <p
          className={`font-display text-3xl sm:text-4xl text-gold my-2 transition-all duration-1000 ease-out delay-300 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          &
        </p>

        <h1
          className={`font-display text-5xl sm:text-6xl md:text-7xl font-light text-charcoal leading-tight transition-all duration-1000 ease-out delay-400 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Fatimah
        </h1>

        <div
          className={`mt-8 transition-all duration-1000 ease-out delay-500 ${
            loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="w-16 h-px bg-gold mx-auto mb-4" />
          <p className="font-sans text-warm-gray text-sm tracking-[0.2em]">
            15 . 06 . 2026
          </p>
        </div>

        <button
          onClick={onOpen}
          className={`mt-12 px-8 py-3 border border-gold text-gold font-sans text-xs tracking-[0.25em] uppercase
            hover:bg-gold hover:text-ivory transition-all duration-500 ease-out cursor-pointer delay-700
            ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
        >
          Buka Undangan
        </button>
      </div>
    </div>
  );
}
