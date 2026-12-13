import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_COLLECTION, type ImageAsset } from '../config/imagesConfig';
import { HotelImage } from './HotelImage';

const CATEGORIES: Array<'All' | ImageAsset['category']> = [
  'All',
  'Hotel Interiors',
  'Rooms',
  'Reception',
  'Dining',
  'Architecture',
  'Guest Experiences',
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'All' | ImageAsset['category']>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages =
    activeCategory === 'All'
      ? GALLERY_COLLECTION
      : GALLERY_COLLECTION.filter((img) => img.category === activeCategory);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev + 1) % filteredImages.length;
    });
  }, [filteredImages.length]);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredImages.length === 0) return null;
      return (prev - 1 + filteredImages.length) % filteredImages.length;
    });
  }, [filteredImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, handleNext, handlePrev]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredImages[lightboxIndex]
      ? filteredImages[lightboxIndex]
      : null;

  return (
    <section
      id="gallery"
      className="bg-[#F5F0E7] text-[#171916] py-20 sm:py-28 border-b border-[#171916]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#171916]/12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8E6F3A] font-semibold">
              Visual Portfolio
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#171916]">
              Atmosphere &amp; Architectural Poise.
            </h2>
          </div>

          <p className="text-sm text-[#171916]/70 max-w-md leading-relaxed">
            Illustrative hospitality photographs serve as temporary visual assets and can be replaced anytime via the centralized image configuration file.
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div
          role="tablist"
          aria-label="Gallery category filter"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer ${
                  isActive
                    ? 'bg-[#14231F] text-[#F5F0E7]'
                    : 'bg-[#E7DFD1]/70 text-[#171916]/75 hover:bg-[#E7DFD1] hover:text-[#171916]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Masonry-style Responsive Grid */}
        <div className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredImages.map((image, idx) => {
            const aspectClass =
              image.aspectHint === 'tall'
                ? 'aspect-[3/4]'
                : image.aspectHint === 'wide'
                ? 'aspect-[16/10]'
                : 'aspect-[4/3]';

            return (
              <motion.figure
                key={`${activeCategory}-${image.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="break-inside-avoid group relative overflow-hidden bg-[#14231F] border border-[#171916]/10"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open ${image.caption} in fullscreen viewer`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A66B]"
                >
                  <div className={`relative w-full overflow-hidden ${aspectClass}`}>
                    <HotelImage
                      src={image.src}
                      alt={image.alt}
                      fallbackTitle={image.caption}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0E1916]/85 via-[#0E1916]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200" />

                    <div className="absolute top-3.5 right-3.5 w-9 h-9 bg-[#14231F]/80 border border-[#C6A66B]/35 text-[#F5F0E7] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Expand className="w-4 h-4 text-[#C6A66B]" />
                    </div>

                    <figcaption className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B] font-medium">
                        {image.category}
                      </p>
                      <p className="mt-1 font-serif text-xl text-[#F5F0E7]">
                        {image.caption}
                      </p>
                    </figcaption>
                  </div>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxItem.caption}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#0E1916]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Lightbox Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4 text-[#F5F0E7]"
            >
              <div className="text-xs tracking-[0.18em] uppercase text-[#C6A66B] tabular-nums">
                {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredImages.length).padStart(2, '0')} <span aria-hidden="true">·</span>{' '}
                {activeLightboxItem.category}
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close gallery lightbox"
                className="w-11 h-11 inline-flex items-center justify-center border border-[#C6A66B]/35 text-[#F5F0E7] hover:text-[#C6A66B] hover:border-[#C6A66B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Lightbox Frame */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            >
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 mr-4 border border-[#F5F0E7]/20 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.div
                key={activeLightboxItem.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="max-h-[72vh] max-w-5xl w-full h-full flex items-center justify-center"
              >
                <HotelImage
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.alt}
                  fallbackTitle={activeLightboxItem.caption}
                  className="max-h-[72vh] w-auto max-w-full object-contain border border-[#C6A66B]/25"
                />
              </motion.div>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photograph"
                className="hidden sm:inline-flex items-center justify-center w-12 h-12 ml-4 border border-[#F5F0E7]/20 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Caption + Mobile Arrows */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#F5F0E7]/12 pt-4"
            >
              <div className="text-center sm:text-left">
                <p className="font-serif text-xl sm:text-2xl text-[#F5F0E7]">
                  {activeLightboxItem.caption}
                </p>
                <p className="text-xs text-[#F5F0E7]/60 mt-0.5">
                  Illustrative sample visual <span aria-hidden="true">·</span> Replaceable in imagesConfig.ts
                </p>
              </div>

              <div className="flex sm:hidden items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous photograph"
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#F5F0E7]/25 text-[#F5F0E7]"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next photograph"
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#F5F0E7]/25 text-[#F5F0E7]"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
