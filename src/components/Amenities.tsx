import { BedDouble, Utensils, ConciergeBell, Armchair, Users, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { AMENITIES_CONFIG, type AmenityItem } from '../config/hotelConfig';
import { HotelImage } from './HotelImage';

function AmenityIcon({ iconKey }: { iconKey: AmenityItem['iconKey'] }) {
  const iconClass = 'w-5 h-5 text-[#C6A66B]';
  switch (iconKey) {
    case 'bed':
      return <BedDouble className={iconClass} strokeWidth={1.5} />;
    case 'utensils':
      return <Utensils className={iconClass} strokeWidth={1.5} />;
    case 'concierge':
      return <ConciergeBell className={iconClass} strokeWidth={1.5} />;
    case 'armchair':
      return <Armchair className={iconClass} strokeWidth={1.5} />;
    case 'users':
      return <Users className={iconClass} strokeWidth={1.5} />;
    case 'mappin':
      return <MapPin className={iconClass} strokeWidth={1.5} />;
  }
}

export function Amenities() {
  // Strictly display only confirmed amenities configured in hotelConfig.ts
  const confirmedAmenities = AMENITIES_CONFIG.filter((item) => item.confirmed);

  if (confirmedAmenities.length === 0) {
    return null;
  }

  return (
    <section
      id="experiences"
      className="bg-[#171916] text-[#F5F0E7] py-20 sm:py-28 border-b border-[#C6A66B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#F5F0E7]/12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B] font-semibold">
              Experiences &amp; Hospitality
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#F5F0E7]">
              Curated Around Comfort and Care.
            </h2>
          </div>

          <p className="text-sm text-[#F5F0E7]/70 max-w-md leading-relaxed">
            Every amenity listed below is centrally managed in hotel configuration—unconfirmed property facilities remain hidden until verified by management.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {confirmedAmenities.map((item, idx) => {
            const isLead = idx === 0;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group bg-[#14231F] border border-[#C6A66B]/20 overflow-hidden flex flex-col justify-between ${
                  isLead ? 'lg:col-span-2' : ''
                }`}
              >
                <div className={`grid ${isLead ? 'lg:grid-cols-2 h-full' : 'grid-cols-1'}`}>
                  <div
                    className={`relative overflow-hidden bg-[#0E1916] ${
                      isLead ? 'aspect-[16/10] lg:aspect-auto lg:h-full' : 'aspect-[16/10]'
                    }`}
                  >
                    <HotelImage
                      src={item.image.src}
                      alt={item.image.alt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#14231F]/80 via-transparent to-transparent" />
                  </div>

                  <div className="p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A66B] font-medium tabular-nums">
                          0{idx + 1}. {item.isPlaceholderContent ? 'Editable Pillar' : 'Verified'}
                        </span>
                        <AmenityIcon iconKey={item.iconKey} />
                      </div>

                      <h3 className="mt-4 font-serif text-2xl sm:text-3xl font-medium text-[#F5F0E7]">
                        {item.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-[15px] text-[#F5F0E7]/75 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#F5F0E7]/10 flex items-center justify-between text-xs text-[#F5F0E7]/55">
                      <span>Loras Hospitality Standard</span>
                      {item.isPlaceholderContent && <span>Configurable in hotelConfig.ts</span>}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
