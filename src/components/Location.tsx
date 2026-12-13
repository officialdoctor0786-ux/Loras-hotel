import { Phone, MessageCircle, MapPin, Navigation } from 'lucide-react';
import { HOTEL_INFO } from '../config/hotelConfig';
import { Contact } from './Contact';

export function Location() {
  return (
    <section
      id="contact"
      className="bg-[#14231F] text-[#F5F0E7] py-20 sm:py-28 border-b border-[#C6A66B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#F5F0E7]/12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B] font-semibold">
              Location &amp; Contact
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#F5F0E7]">
              Find Us in Sri Muktsar Sahib.
            </h2>
          </div>

          <p className="text-sm text-[#F5F0E7]/70 max-w-md leading-relaxed">
            Reach our desk directly by telephone or WhatsApp, or open turn-by-turn directions to Loras Hotel.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Address Details, Action Buttons & Embedded Map */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="bg-[#0E1916]/65 border border-[#C6A66B]/25 p-6 sm:p-8 space-y-6">
              <div>
                <p className="font-serif text-2xl sm:text-3xl tracking-wide text-[#F5F0E7]">
                  {HOTEL_INFO.fullName}
                </p>
                <p className="mt-3 text-sm sm:text-base text-[#F5F0E7]/85 leading-relaxed flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C6A66B] shrink-0 mt-1" />
                  <span>{HOTEL_INFO.address.full}</span>
                </p>
              </div>

              <div className="pt-4 border-t border-[#F5F0E7]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C6A66B] font-semibold">
                    Telephone &amp; WhatsApp Desk
                  </p>
                  <p className="mt-1 text-lg font-medium text-[#F5F0E7] tabular-nums">
                    {HOTEL_INFO.contact.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <a
                  href={HOTEL_INFO.contact.phoneHref}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase bg-[#C6A66B] text-[#14231F] hover:bg-[#D4B77F] transition-colors whitespace-nowrap min-h-[44px]"
                >
                  <Phone className="w-3.5 h-3.5 shrink-0" />
                  <span>Call Hotel</span>
                </a>

                <a
                  href={HOTEL_INFO.contact.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase border border-[#C6A66B]/60 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors whitespace-nowrap min-h-[44px]"
                >
                  <MessageCircle className="w-3.5 h-3.5 shrink-0 text-[#C6A66B]" />
                  <span>WhatsApp Hotel</span>
                </a>

                <a
                  href={HOTEL_INFO.map.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase border border-[#F5F0E7]/25 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors whitespace-nowrap min-h-[44px]"
                >
                  <Navigation className="w-3.5 h-3.5 shrink-0 text-[#C6A66B]" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>

            {/* Responsive Google Map Embed by Address */}
            <div className="relative flex-1 min-h-[280px] sm:min-h-[340px] border border-[#C6A66B]/25 bg-[#0E1916] overflow-hidden">
              <iframe
                title="Map showing Loras Hotel address in Sri Muktsar Sahib, Punjab"
                src={HOTEL_INFO.map.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[280px] sm:min-h-[340px] border-0 opacity-90 contrast-105"
              />
            </div>
          </div>

          {/* Right Column: Direct Contact Component */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <Contact />
          </div>
        </div>
      </div>
    </section>
  );
}
