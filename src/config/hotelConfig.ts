import { HOTEL_IMAGES, type ImageAsset } from './imagesConfig';

/**
 * CENTRALIZED BUSINESS & CONTENT CONFIGURATION — LORAS HOTEL
 *
 * Edit hotel contact details, room categories, pricing placeholders,
 * confirmed amenities, and social links in this single file.
 */

export interface RoomCategory {
  id: string;
  name: string;
  shortDescription: string;
  detailedDescription: string;
  sizePlaceholder: string;
  occupancyPlaceholder: string;
  bedTypePlaceholder: string;
  pricePlaceholder: string;
  image: ImageAsset;
  highlightsPlaceholder: string[];
  isPlaceholderContent: boolean;
}

export interface AmenityItem {
  id: string;
  category:
    | 'Comfortable Accommodation'
    | 'Dining Experience'
    | 'Guest Hospitality'
    | 'Relaxing Spaces'
    | 'Family Stays'
    | 'Convenient Location';
  title: string;
  description: string;
  iconKey: 'bed' | 'utensils' | 'concierge' | 'armchair' | 'users' | 'mappin';
  image: ImageAsset;
  /**
   * IMPORTANT: Only amenities marked `confirmed: true` are displayed publicly.
   * Set `confirmed: true` once verified by property management.
   */
  confirmed: boolean;
  isPlaceholderContent: boolean;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  /** Set to the verified profile URL when active, or null while awaiting setup */
  url: string | null;
  placeholderNote: string;
}

export interface BookingFormData {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  rooms: number;
  roomCategory: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  specialRequests: string;
}

export const HOTEL_INFO = {
  brandLineOne: 'LORAS',
  brandLineTwo: 'HOTEL',
  fullName: 'LORAS HOTEL',
  tagline: 'LORAS HOTEL – A Premium Hospitality Experience.',
  footerTagline: 'A Stay Beyond Expectations.',
  address: {
    full: 'FG6F+8XW, S.A.S Nagar, Sri Muktsar Sahib, Bathinda, Punjab 152026, India.',
    shortCity: 'Sri Muktsar Sahib, Punjab, India.',
    plusCode: 'FG6F+8XW',
    locality: 'S.A.S Nagar, Sri Muktsar Sahib',
    region: 'Bathinda, Punjab 152026, India',
  },
  contact: {
    phoneDisplay: '+91 99154 80606',
    phoneHref: 'tel:+919915480606',
    whatsappNumber: '919915480606',
    whatsappBaseUrl: 'https://wa.me/919915480606',
  },
  map: {
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=LORAS+HOTEL+FG6F%2B8XW+S.A.S+Nagar+Sri+Muktsar+Sahib+Bathinda+Punjab+152026+India',
    embedUrl:
      'https://maps.google.com/maps?q=FG6F%2B8XW%2C+S.A.S+Nagar%2C+Sri+Muktsar+Sahib%2C+Bathinda%2C+Punjab+152026%2C+India&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  copyright: '© 2026 Loras Hotel. All Rights Reserved.',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Rooms & Suites', href: '#rooms' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'deluxe-room',
    name: 'Deluxe Room',
    shortDescription:
      'An intimate retreat designed for calm rest, combining warm natural textures with understated contemporary comfort.',
    detailedDescription:
      'Sample placeholder category for the Deluxe Room tier. Update this narrative with exact room furnishings, window orientation, and in-room inclusions once finalized by the property team.',
    sizePlaceholder: 'Room Size: [Editable — e.g. Sq. Ft. Placeholder]',
    occupancyPlaceholder: 'Occupancy: [Editable — e.g. 2 Adults]',
    bedTypePlaceholder: 'Bed Type: [Editable — King / Twin Placeholder]',
    pricePlaceholder: 'Tariff on Inquiry · Editable Rate Placeholder',
    image: HOTEL_IMAGES.deluxeRoom,
    highlightsPlaceholder: [
      'Editable Feature Placeholder 01 — Bedding & Linen',
      'Editable Feature Placeholder 02 — Seating & Work Desk',
      'Editable Feature Placeholder 03 — En-suite Bath Details',
    ],
    isPlaceholderContent: true,
  },
  {
    id: 'premium-room',
    name: 'Premium Room',
    shortDescription:
      'Expanded living proportions crafted for business travelers and guests seeking an unhurried sanctuary.',
    detailedDescription:
      'Sample placeholder category for the Premium Room tier. Customize room dimensions, seating details, and seasonal tariff guidance directly in hotel configuration.',
    sizePlaceholder: 'Room Size: [Editable — e.g. Sq. Ft. Placeholder]',
    occupancyPlaceholder: 'Occupancy: [Editable — e.g. 2–3 Guests]',
    bedTypePlaceholder: 'Bed Type: [Editable — King Bed Placeholder]',
    pricePlaceholder: 'Tariff on Inquiry · Editable Rate Placeholder',
    image: HOTEL_IMAGES.premiumRoom,
    highlightsPlaceholder: [
      'Editable Feature Placeholder 01 — Expanded Lounge Corner',
      'Editable Feature Placeholder 02 — Ambient Lighting Controls',
      'Editable Feature Placeholder 03 — En-suite Comforts',
    ],
    isPlaceholderContent: true,
  },
  {
    id: 'luxury-suite',
    name: 'Luxury Suite',
    shortDescription:
      'Elevated suite proportions featuring a dedicated lounging area and serene architectural warmth for memorable stays.',
    detailedDescription:
      'Sample placeholder category for the Luxury Suite tier. Replace with confirmed suite layout specifications, private lounge dimensions, and bespoke guest services.',
    sizePlaceholder: 'Room Size: [Editable — Suite Sq. Ft. Placeholder]',
    occupancyPlaceholder: 'Occupancy: [Editable — e.g. 2–4 Guests]',
    bedTypePlaceholder: 'Bed Type: [Editable — Master King Suite Placeholder]',
    pricePlaceholder: 'Tariff on Inquiry · Editable Rate Placeholder',
    image: HOTEL_IMAGES.luxurySuite,
    highlightsPlaceholder: [
      'Editable Feature Placeholder 01 — Separate Living Lounge',
      'Editable Feature Placeholder 02 — Bespoke Material Finishes',
      'Editable Feature Placeholder 03 — Priority Inquiry Assistance',
    ],
    isPlaceholderContent: true,
  },
  {
    id: 'family-room',
    name: 'Family Room',
    shortDescription:
      'Thoughtfully proportioned for families traveling together, balancing generous shared comfort with restful privacy.',
    detailedDescription:
      'Sample placeholder category for the Family Room tier. Update bed arrangements, child occupancy capacity, and family-friendly provisions directly in configuration.',
    sizePlaceholder: 'Room Size: [Editable — Family Suite Area Placeholder]',
    occupancyPlaceholder: 'Occupancy: [Editable — Family Capacity Placeholder]',
    bedTypePlaceholder: 'Bed Type: [Editable — Dual Queen / Twin Placeholder]',
    pricePlaceholder: 'Tariff on Inquiry · Editable Rate Placeholder',
    image: HOTEL_IMAGES.familyRoom,
    highlightsPlaceholder: [
      'Editable Feature Placeholder 01 — Multi-Bed Configuration',
      'Editable Feature Placeholder 02 — Generous Floor Space',
      'Editable Feature Placeholder 03 — Quiet Restful Environment',
    ],
    isPlaceholderContent: true,
  },
];

/**
 * AMENITIES & EXPERIENCES CONFIGURATION
 *
 * Only entries with `confirmed: true` are displayed publicly.
 * Toggle `confirmed` to `true` or `false` to control public visibility.
 */
export const AMENITIES_CONFIG: AmenityItem[] = [
  {
    id: 'comfortable-accommodation',
    category: 'Comfortable Accommodation',
    title: 'Comfortable Accommodation',
    description:
      'Thoughtfully curated rooms and suites designed to offer quiet rest, natural warmth, and tailored guest comfort. (Editable Placeholder)',
    iconKey: 'bed',
    image: HOTEL_IMAGES.deluxeRoom,
    confirmed: true,
    isPlaceholderContent: true,
  },
  {
    id: 'guest-hospitality',
    category: 'Guest Hospitality',
    title: 'Guest Hospitality',
    description:
      'Attentive personal reception and direct WhatsApp reservation assistance tailored around your arrival schedule. (Editable Placeholder)',
    iconKey: 'concierge',
    image: HOTEL_IMAGES.aboutLobby,
    confirmed: true,
    isPlaceholderContent: true,
  },
  {
    id: 'relaxing-spaces',
    category: 'Relaxing Spaces',
    title: 'Relaxing Spaces',
    description:
      'Calm architectural interiors crafted with soft lighting and welcoming lounges to unwind after a day of travel. (Editable Placeholder)',
    iconKey: 'armchair',
    image: HOTEL_IMAGES.luxurySuite,
    confirmed: true,
    isPlaceholderContent: true,
  },
  {
    id: 'family-stays',
    category: 'Family Stays',
    title: 'Family Stays',
    description:
      'Flexible accommodation inquiries for families and group visits, with dedicated guidance on suitable room arrangements. (Editable Placeholder)',
    iconKey: 'users',
    image: HOTEL_IMAGES.familyRoom,
    confirmed: true,
    isPlaceholderContent: true,
  },
  {
    id: 'convenient-location',
    category: 'Convenient Location',
    title: 'Convenient Location',
    description:
      'Located at S.A.S Nagar, Sri Muktsar Sahib, offering convenient road access for regional travelers and guests across Punjab.',
    iconKey: 'mappin',
    image: HOTEL_IMAGES.heroBackdrop,
    confirmed: true,
    isPlaceholderContent: false,
  },
  {
    id: 'dining-experience',
    category: 'Dining Experience',
    title: 'Dining Experience',
    description:
      'Placeholder for hotel dining offerings. Set confirmed: true in hotelConfig.ts once restaurant or in-room dining details are finalized.',
    iconKey: 'utensils',
    image: HOTEL_IMAGES.diningLounge,
    confirmed: false,
    isPlaceholderContent: true,
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    label: 'Instagram',
    url: null,
    placeholderNote: 'Editable social placeholder — add official Instagram URL in hotelConfig.ts',
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: null,
    placeholderNote: 'Editable social placeholder — add official Facebook URL in hotelConfig.ts',
  },
];

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24));
  return nights > 0 ? nights : 0;
}

export function formatReadableDate(dateStr: string): string {
  if (!dateStr) return '—';
  const date = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function buildWhatsAppReservationMessage(
  data: BookingFormData,
  nights: number
): string {
  const emailValue = data.guestEmail.trim() ? data.guestEmail.trim() : 'Not provided';
  const requestsParts: string[] = [];
  if (data.roomCategory) {
    requestsParts.push(`Preferred Room Category: ${data.roomCategory}`);
  }
  if (data.specialRequests.trim()) {
    requestsParts.push(data.specialRequests.trim());
  }
  const specialRequestsValue =
    requestsParts.length > 0 ? requestsParts.join('\n') : 'None';

  return `Hello Loras Hotel Team!

I would like to make a reservation inquiry.

GUEST DETAILS
Full Name: ${data.guestName.trim()}
Phone Number: ${data.guestPhone.trim()}
Email: ${emailValue}

BOOKING DETAILS
Check-in Date: ${formatReadableDate(data.checkIn)}
Check-out Date: ${formatReadableDate(data.checkOut)}
Total Stay: ${nights} ${nights === 1 ? 'Night' : 'Nights'}
Adults: ${data.adults}
Children: ${data.children}
Rooms Required: ${data.rooms}

SPECIAL REQUESTS:
${specialRequestsValue}

Please share the available room options, pricing and final booking details.

I look forward to hearing from you.

Thank you!
LORAS HOTEL GUEST RESERVATION INQUIRY.`;
}

export function buildWhatsAppUrl(message: string): string {
  return `${HOTEL_INFO.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}
