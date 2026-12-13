/**
 * CENTRALIZED IMAGE CONFIGURATION — LORAS HOTEL
 *
 * All visual assets currently use illustrative AI-generated hospitality photographs
 * as temporary visual placeholders.
 *
 * To replace any image with real photography of Loras Hotel:
 * 1. Place your photograph in `/public/images/...` or `/src/assets/images/...`
 * 2. Update the `src` path and `isPlaceholder` flag (set `isPlaceholder: false`) below.
 * No component code changes are required.
 */

export interface ImageAsset {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category:
    | 'Hotel Interiors'
    | 'Rooms'
    | 'Reception'
    | 'Dining'
    | 'Architecture'
    | 'Guest Experiences';
  isPlaceholder: boolean;
  aspectHint?: 'tall' | 'wide' | 'standard';
}

export const HOTEL_IMAGES = {
  heroBackdrop: {
    id: 'hero-facade',
    src: '/assets/aistudio/LORAS_Hotel__Golden_Nighttime_Welcome_c0e5de5c.png',
    alt: 'Loras Hotel illuminated evening exterior facade in Sri Muktsar Sahib, Punjab',
    caption: 'Loras Hotel Evening Exterior',
    category: 'Architecture' as const,
    isPlaceholder: false,
    aspectHint: 'wide' as const,
  },
  aboutLobby: {
    id: 'about-reception',
    src: '/src/assets/images/hotel_lobby_reception_1797177887025.jpg',
    alt: 'Illustrative boutique hotel reception desk with warm timber paneling and brass lighting',
    caption: 'Reception & Guest Welcome Lounge',
    category: 'Reception' as const,
    isPlaceholder: true,
    aspectHint: 'tall' as const,
  },
  deluxeRoom: {
    id: 'room-deluxe',
    src: '/src/assets/images/room_deluxe_interior_1797177884526.jpg',
    alt: 'Illustrative Deluxe Room interior featuring tailored king bedding and emerald accents',
    caption: 'Deluxe Sanctuary Interior',
    category: 'Rooms' as const,
    isPlaceholder: true,
    aspectHint: 'standard' as const,
  },
  premiumRoom: {
    id: 'room-premium',
    src: '/src/assets/images/room_luxury_suite_1797177886093.jpg',
    alt: 'Illustrative Premium Room lounge and bedroom with warm architectural lighting',
    caption: 'Premium Room & Lounge Seating',
    category: 'Hotel Interiors' as const,
    isPlaceholder: true,
    aspectHint: 'standard' as const,
  },
  luxurySuite: {
    id: 'room-suite',
    src: '/src/assets/images/room_luxury_suite_1797177886093.jpg',
    alt: 'Illustrative Luxury Suite interior with travertine table, curved sofa, and oak millwork',
    caption: 'Luxury Suite Living & Bedroom',
    category: 'Rooms' as const,
    isPlaceholder: true,
    aspectHint: 'wide' as const,
  },
  familyRoom: {
    id: 'room-family',
    src: '/src/assets/images/room_family_residence_1797177886818.jpg',
    alt: 'Illustrative Family Room suite with two queen beds and serene neutral furnishings',
    caption: 'Family Room Two-Bed Residence',
    category: 'Rooms' as const,
    isPlaceholder: true,
    aspectHint: 'standard' as const,
  },
  diningLounge: {
    id: 'dining-lounge',
    src: '/src/assets/images/hotel_dining_lounge_1797177885807.jpg',
    alt: 'Illustrative candlelit boutique hotel dining room and evening hospitality lounge',
    caption: 'Evening Dining & Hospitality Lounge',
    category: 'Dining' as const,
    isPlaceholder: true,
    aspectHint: 'wide' as const,
  },
  guestWelcome: {
    id: 'guest-experience',
    src: '/src/assets/images/hotel_lobby_reception_1797177887025.jpg',
    alt: 'Illustrative attentive guest check-in and concierge hospitality experience',
    caption: 'Personalized Arrival & Concierge Care',
    category: 'Guest Experiences' as const,
    isPlaceholder: true,
    aspectHint: 'tall' as const,
  },
};

export const GALLERY_COLLECTION: ImageAsset[] = [
  HOTEL_IMAGES.heroBackdrop,
  HOTEL_IMAGES.aboutLobby,
  HOTEL_IMAGES.deluxeRoom,
  HOTEL_IMAGES.diningLounge,
  HOTEL_IMAGES.premiumRoom,
  HOTEL_IMAGES.luxurySuite,
  HOTEL_IMAGES.familyRoom,
  HOTEL_IMAGES.guestWelcome,
];
