import { useState, useCallback } from 'react';
import SectionWrapper from './SectionWrapper';
import { weddingData } from '../data/weddingData';
import { HiXMark } from 'react-icons/hi2';

export default function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openLightbox = useCallback((index: number) => {
    setSelectedImage(index);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedImage(null);
    document.body.style.overflow = '';
  }, []);

  return (
    <>
      <SectionWrapper className="py-24 md:py-32 px-6 bg-ivory" id="gallery">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="font-sans text-xs tracking-[0.3em] uppercase text-warm-gray mb-3">
              Momen Kami
            </p>
            <h2 className="font-display text-3xl md:text-4xl text-charcoal font-light">
              Galeri
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 md:gap-5">
            {weddingData.gallery.map((item, index) => (
              <button
                key={index}
                onClick={() => openLightbox(index)}
                className="relative aspect-[4/5] overflow-hidden rounded-sm group cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />
              </button>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/90 backdrop-blur-sm p-4 cursor-pointer"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 text-ivory/80 hover:text-ivory transition-colors cursor-pointer"
          >
            <HiXMark className="w-8 h-8" />
          </button>
          <img
            src={weddingData.gallery[selectedImage].src}
            alt={weddingData.gallery[selectedImage].alt}
            className="max-w-full max-h-[85vh] object-contain rounded-sm"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
