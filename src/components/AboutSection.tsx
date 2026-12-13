import { useState, useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HOTEL_IMAGES } from '../config/imagesConfig';
import { HOTEL_INFO } from '../config/hotelConfig';
import { HotelImage } from './HotelImage';

interface AboutSectionProps {
  onReserveClick: () => void;
}

export function AboutSection({ onReserveClick }: AboutSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    if (modalOpen) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [modalOpen]);

  return (
    <section
      id="about"
      className="bg-[#F5F0E7] text-[#171916] py-20 sm:py-28 border-b border-[#171916]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Column: Editorial Portrait Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="relative overflow-hidden bg-[#14231F] aspect-[4/3] lg:aspect-auto lg:h-full min-h-[340px] sm:min-h-[440px]">
              <HotelImage
                src={HOTEL_IMAGES.aboutLobby.src}
                alt={HOTEL_IMAGES.aboutLobby.alt}
                fallbackTitle="Loras Hotel Reception"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0E1916]/85 via-[#0E1916]/40 to-transparent">
                <p className="text-xs text-[#F5F0E7]/85 tracking-wide">
                  {HOTEL_IMAGES.aboutLobby.caption} <span aria-hidden="true">·</span> Sample architectural visual
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Brand Storytelling */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-8"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[#8E6F3A] font-semibold">
              About Loras Hotel
            </p>

            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#171916]">
              Where Every Stay Becomes a Beautiful Memory.
            </h2>

            <div className="w-16 h-px bg-[#C6A66B] my-7" />

            <div className="space-y-5 text-[15px] sm:text-base text-[#171916]/80 leading-[1.75]">
              <p>
                Thoughtful hospitality begins long before check-in. At {HOTEL_INFO.fullName}, every detail is guided by a quiet dedication to comfort, gracious welcome, and unhurried rest.
              </p>
              <p>
                Whether you are visiting Sri Muktsar Sahib for family gatherings, regional travel, or a serene pause away from the ordinary pace, our focus remains personal: calm spaces, attentive assistance, and direct communication with our hospitality desk.
              </p>
              <p className="text-sm text-[#171916]/60">
                Owner Note: Brand narrative placeholder — refine this story with property heritage and verified highlights in configuration.
              </p>
            </div>

            <div className="mt-9 pt-7 border-t border-[#171916]/12 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#8E6F3A] font-semibold">
                  Personal Concierge
                </p>
                <p className="mt-1.5 text-sm text-[#171916]/80">
                  Direct WhatsApp inquiry support for room selection and travel timing.
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-[#8E6F3A] font-semibold">
                  Location
                </p>
                <p className="mt-1.5 text-sm text-[#171916]/80">
                  {HOTEL_INFO.address.locality}, Punjab.
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3 text-xs font-semibold tracking-[0.15em] uppercase bg-[#14231F] text-[#F5F0E7] hover:bg-[#1E332D] transition-colors duration-200 min-h-[44px] cursor-pointer"
              >
                <span>Learn More</span>
                <ArrowRight className="w-4 h-4 text-[#C6A66B]" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Editorial Brand Story Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0E1916]/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="about-modal-title"
              className="w-full max-w-2xl bg-[#F5F0E7] text-[#171916] border border-[#C6A66B]/40 p-6 sm:p-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8E6F3A] font-semibold">
                    {HOTEL_INFO.fullName}
                  </p>
                  <h3
                    id="about-modal-title"
                    className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#171916]"
                  >
                    Our Hospitality Promise
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close hospitality story"
                  className="w-11 h-11 inline-flex items-center justify-center border border-[#171916]/15 text-[#171916] hover:border-[#C6A66B] hover:text-[#8E6F3A] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="w-14 h-px bg-[#C6A66B] my-6" />

              <div className="space-y-4 text-sm sm:text-base text-[#171916]/85 leading-relaxed">
                <p>
                  At {HOTEL_INFO.fullName}, we believe true hospitality is measured in tranquility, clarity, and warmth—from your first inquiry to the moment you depart.
                </p>
                <p>
                  Our WhatsApp-assisted reservation experience connects you directly with our team in Sri Muktsar Sahib so you receive tailored guidance on available rooms, family arrangements, and current seasonal rates without automated guesswork.
                </p>
                <div className="p-4 bg-[#E7DFD1]/60 border border-[#171916]/10 text-xs sm:text-sm text-[#171916]/75">
                  <strong className="font-semibold text-[#171916]">Address:</strong>{' '}
                  {HOTEL_INFO.address.full}
                  <br />
                  <strong className="font-semibold text-[#171916]">Direct Phone &amp; WhatsApp:</strong>{' '}
                  <span className="tabular-nums">{HOTEL_INFO.contact.phoneDisplay}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase border border-[#171916]/25 text-[#171916] hover:border-[#171916] transition-colors min-h-[44px] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    onReserveClick();
                  }}
                  className="px-6 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#C6A66B] text-[#14231F] hover:bg-[#D4B77F] transition-colors min-h-[44px] cursor-pointer"
                >
                  Reserve Your Stay
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
