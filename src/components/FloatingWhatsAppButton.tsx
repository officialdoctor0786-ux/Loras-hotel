import { MessageCircle } from 'lucide-react';
import { HOTEL_INFO } from '../config/hotelConfig';

export function FloatingWhatsAppButton() {
  return (
    <a
      href={HOTEL_INFO.contact.whatsappBaseUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Loras Hotel on WhatsApp"
      className="group fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 px-4 py-3 bg-[#14231F] text-[#F5F0E7] border border-[#C6A66B]/70 shadow-lg hover:bg-[#C6A66B] hover:text-[#14231F] transition-colors duration-200 min-h-[44px]"
    >
      <MessageCircle className="w-4 h-4 text-[#C6A66B] group-hover:text-[#14231F] transition-colors duration-200 shrink-0" />
      <span className="text-xs font-semibold tracking-[0.14em] uppercase whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
