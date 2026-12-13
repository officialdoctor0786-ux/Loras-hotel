import { ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';
import { HOTEL_IMAGES } from '../config/imagesConfig';
import { HOTEL_INFO } from '../config/hotelConfig';
import { HotelImage } from './HotelImage';

interface HeroProps {
  onExploreClick: () => void;
  onReserveClick: () => void;
}

export function Hero({ onExploreClick, onReserveClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-end md:items-center overflow-hidden bg-[#14231F]"
    >
      {/* Background Architectural Photograph */}
      <div className="absolute inset-0">
        <HotelImage
          src={HOTEL_IMAGES.heroBackdrop.src}
          alt={HOTEL_IMAGES.heroBackdrop.alt}
          loading="eager"
          fallbackTitle={HOTEL_INFO.fullName}
          className="w-full h-full object-cover object-top sm:object-center"
        />
        {/* Measured scrim for crisp WCAG AA legibility across mobile and desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1916]/95 via-[#14231F]/65 to-[#0E1916]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1916]/80 via-[#14231F]/35 to-transparent" />
      </div>

      {/* Hero Editorial Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-20 sm:pb-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#C6A66B] font-medium mb-4">
            {HOTEL_INFO.fullName} <span aria-hidden="true">·</span> {HOTEL_INFO.address.shortCity}
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.01em] leading-[1.08] text-[#F5F0E7]">
            An Experience Beyond Ordinary.
          </h1>

          <div className="w-16 h-px bg-[#C6A66B] my-6" />

          <p className="text-base sm:text-lg text-[#F5F0E7]/90 leading-relaxed max-w-xl">
            Discover comfort, elegance and exceptional hospitality at Loras Hotel.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={onReserveClick}
              className="px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase bg-[#C6A66B] text-[#14231F] hover:bg-[#D4B77F] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer text-center"
            >
              RESERVE YOUR STAY
            </button>

            <button
              type="button"
              onClick={onExploreClick}
              className="px-7 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase border border-[#F5F0E7]/45 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] bg-[#14231F]/35 transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer text-center"
            >
              EXPLORE OUR HOTEL
            </button>
          </div>

          <p className="mt-6 text-xs text-[#F5F0E7]/65 tracking-wide">
            {HOTEL_INFO.tagline}
            {HOTEL_IMAGES.heroBackdrop.isPlaceholder && (
              <>
                {' '}
                <span aria-hidden="true">·</span> Illustrative architectural imagery
              </>
            )}
          </p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          onExploreClick();
        }}
        aria-label="Scroll to discover Loras Hotel"
        className="hidden sm:inline-flex flex-col items-center gap-2 absolute bottom-7 left-1/2 -translate-x-1/2 z-10 text-[#F5F0E7]/75 hover:text-[#C6A66B] transition-colors duration-200"
      >
        <span className="text-[11px] uppercase tracking-[0.24em] font-medium">Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-[#C6A66B]" />
        </motion.span>
      </a>
    </section>
  );
}
