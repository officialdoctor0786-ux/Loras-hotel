import { useState, useEffect } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ROOM_CATEGORIES, type RoomCategory } from '../config/hotelConfig';
import { HotelImage } from './HotelImage';

interface RoomCardsProps {
  onSelectRoomForBooking: (roomName: string) => void;
}

export function RoomCards({ onSelectRoomForBooking }: RoomCardsProps) {
  const [selectedRoom, setSelectedRoom] = useState<RoomCategory | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedRoom(null);
    };
    if (selectedRoom) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedRoom]);

  return (
    <section
      id="rooms"
      className="bg-[#F5F0E7] text-[#171916] py-20 sm:py-28 border-b border-[#171916]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#171916]/12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#8E6F3A] font-semibold">
              Rooms &amp; Suites
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#171916]">
              Stay in Comfort. Experience Elegance.
            </h2>
          </div>

          <p className="text-sm text-[#171916]/70 max-w-md leading-relaxed">
            Sample room categories shown below serve as editable placeholders. Live room availability and tariff details are shared personally upon WhatsApp inquiry.
          </p>
        </div>

        {/* Room Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {ROOM_CATEGORIES.map((room, index) => (
            <motion.article
              key={room.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-[#FAF7F2] border border-[#171916]/12 flex flex-col justify-between transition-colors duration-200 hover:border-[#C6A66B]"
            >
              <div>
                {/* Room Photograph */}
                <div className="relative overflow-hidden aspect-[4/3] bg-[#14231F]">
                  <HotelImage
                    src={room.image.src}
                    alt={room.image.alt}
                    fallbackTitle={room.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0E1916]/75 to-transparent pointer-events-none" />
                  <p className="absolute bottom-3 left-4 text-[11px] uppercase tracking-[0.16em] text-[#F5F0E7]/90">
                    Sample Room Category <span aria-hidden="true">·</span> Editable Placeholder
                  </p>
                </div>

                {/* Card Copy */}
                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#171916]">
                      {room.name}
                    </h3>
                    <span className="text-xs font-medium text-[#8E6F3A] tabular-nums">
                      {room.pricePlaceholder}
                    </span>
                  </div>

                  <p className="mt-3 text-sm sm:text-[15px] text-[#171916]/75 leading-relaxed">
                    {room.shortDescription}
                  </p>

                  {/* Clean Unboxed Metadata Specs */}
                  <div className="mt-6 pt-5 border-t border-[#171916]/10 space-y-2 text-xs sm:text-[13px] text-[#171916]/75 tabular-nums">
                    <p>{room.sizePlaceholder}</p>
                    <p>
                      {room.occupancyPlaceholder} <span aria-hidden="true" className="mx-1.5 text-[#C6A66B]">·</span> {room.bedTypePlaceholder}
                    </p>
                  </div>
                </div>
              </div>

              {/* Card Actions */}
              <div className="px-6 sm:px-8 pb-7 pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectRoomForBooking(room.name)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase bg-[#14231F] text-[#F5F0E7] hover:bg-[#1E332D] transition-colors duration-200 whitespace-nowrap min-h-[44px] cursor-pointer"
                >
                  <span>Reserve This Room</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C6A66B]" />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRoom(room)}
                  className="px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase border border-[#171916]/25 text-[#171916] hover:border-[#C6A66B] hover:text-[#8E6F3A] transition-colors duration-200 whitespace-nowrap min-h-[44px] cursor-pointer"
                >
                  View Room Details
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Room Details Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0E1916]/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedRoom(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="room-modal-title"
              className="w-full max-w-3xl bg-[#F5F0E7] text-[#171916] border border-[#C6A66B]/40 overflow-hidden max-h-[92vh] flex flex-col"
            >
              <div className="relative aspect-[16/9] max-h-[320px] bg-[#14231F] shrink-0">
                <HotelImage
                  src={selectedRoom.image.src}
                  alt={selectedRoom.image.alt}
                  fallbackTitle={selectedRoom.name}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedRoom(null)}
                  aria-label="Close room details"
                  className="absolute top-4 right-4 w-11 h-11 inline-flex items-center justify-center bg-[#14231F]/90 text-[#F5F0E7] hover:text-[#C6A66B] border border-[#C6A66B]/40 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8E6F3A] font-semibold">
                    Sample Category · Editable Placeholder
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                    <h3
                      id="room-modal-title"
                      className="font-serif text-3xl font-medium text-[#171916]"
                    >
                      {selectedRoom.name}
                    </h3>
                    <span className="text-sm font-medium text-[#8E6F3A]">
                      {selectedRoom.pricePlaceholder}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-[#171916]/80 leading-relaxed">
                  {selectedRoom.detailedDescription}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-[#171916]/12 text-xs sm:text-sm text-[#171916]/80">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#8E6F3A] font-semibold">
                      Dimensions
                    </p>
                    <p className="mt-1">{selectedRoom.sizePlaceholder}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#8E6F3A] font-semibold">
                      Occupancy
                    </p>
                    <p className="mt-1">{selectedRoom.occupancyPlaceholder}</p>
                  </div>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#8E6F3A] font-semibold">
                      Bedding
                    </p>
                    <p className="mt-1">{selectedRoom.bedTypePlaceholder}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#8E6F3A] font-semibold mb-3">
                    Editable Specification Placeholders
                  </p>
                  <ul className="space-y-2 text-sm text-[#171916]/80">
                    {selectedRoom.highlightsPlaceholder.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="text-[#C6A66B] mt-0.5" aria-hidden="true">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedRoom(null)}
                    className="px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase border border-[#171916]/25 text-[#171916] hover:border-[#171916] transition-colors min-h-[44px] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const roomName = selectedRoom.name;
                      setSelectedRoom(null);
                      onSelectRoomForBooking(roomName);
                    }}
                    className="px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase bg-[#C6A66B] text-[#14231F] hover:bg-[#D4B77F] transition-colors min-h-[44px] cursor-pointer"
                  >
                    Reserve This Room
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
