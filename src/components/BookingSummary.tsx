import { MessageCircle, Copy, Check, ShieldCheck } from 'lucide-react';
import {
  formatReadableDate,
  HOTEL_INFO,
  type BookingFormData,
} from '../config/hotelConfig';

interface BookingSummaryProps {
  formData: BookingFormData;
  nights: number;
  whatsappUrl: string;
  formattedMessage: string;
  isDispatched: boolean;
  onCopyMessage: () => void;
  copied: boolean;
  onEditDetails: () => void;
}

export function BookingSummary({
  formData,
  nights,
  whatsappUrl,
  formattedMessage,
  isDispatched,
  onCopyMessage,
  copied,
  onEditDetails,
}: BookingSummaryProps) {
  return (
    <aside
      aria-label="Reservation Inquiry Summary"
      className="bg-[#171916] border border-[#C6A66B]/30 p-6 sm:p-8 flex flex-col justify-between h-full"
    >
      <div>
        <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#F5F0E7]/12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A66B] font-semibold">
              Reservation Dossier
            </p>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#F5F0E7]">
              Booking Summary
            </h3>
          </div>
          <span className="text-xs text-[#F5F0E7]/60 tabular-nums">
            {nights > 0 ? `${nights} ${nights === 1 ? 'Night' : 'Nights'}` : 'Select dates'}
          </span>
        </div>

        {/* Stay Timeline */}
        <div className="mt-6 grid grid-cols-2 gap-4 pb-6 border-b border-[#F5F0E7]/12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#F5F0E7]/55">
              Check-in
            </p>
            <p className="mt-1 text-sm sm:text-base font-medium text-[#F5F0E7] tabular-nums">
              {formatReadableDate(formData.checkIn)}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#F5F0E7]/55">
              Check-out
            </p>
            <p className="mt-1 text-sm sm:text-base font-medium text-[#F5F0E7] tabular-nums">
              {formatReadableDate(formData.checkOut)}
            </p>
          </div>
        </div>

        {/* Party & Room Details */}
        <dl className="mt-6 space-y-3.5 text-sm">
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#F5F0E7]/65">Preferred Category</dt>
            <dd className="font-medium text-[#F5F0E7] text-right">
              {formData.roomCategory || 'Any Available Room'}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#F5F0E7]/65">Guests</dt>
            <dd className="font-medium text-[#F5F0E7] tabular-nums text-right">
              {formData.adults} {formData.adults === 1 ? 'Adult' : 'Adults'}
              {formData.children > 0
                ? `, ${formData.children} ${formData.children === 1 ? 'Child' : 'Children'}`
                : ''}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#F5F0E7]/65">Rooms Required</dt>
            <dd className="font-medium text-[#F5F0E7] tabular-nums text-right">
              {formData.rooms} {formData.rooms === 1 ? 'Room' : 'Rooms'}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-[#F5F0E7]/65">Total Stay</dt>
            <dd className="font-medium text-[#C6A66B] tabular-nums text-right">
              {nights > 0 ? `${nights} ${nights === 1 ? 'Night' : 'Nights'}` : '—'}
            </dd>
          </div>
        </dl>

        {/* Guest Contact Snapshot */}
        <div className="mt-6 pt-5 border-t border-[#F5F0E7]/12 space-y-2.5 text-sm">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#C6A66B] font-semibold">
            Guest Information
          </p>
          <div className="flex items-center justify-between gap-4">
            <span className="text-[#F5F0E7]/65">Full Name</span>
            <span className="font-medium text-[#F5F0E7] text-right truncate max-w-[200px]">
              {formData.guestName.trim() || '—'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-[#F5F0E7]/65">Phone</span>
            <span className="font-medium text-[#F5F0E7] tabular-nums text-right">
              {formData.guestPhone.trim() || '—'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="text-[#F5F0E7]/65">Email</span>
            <span className="font-medium text-[#F5F0E7] text-right truncate max-w-[200px]">
              {formData.guestEmail.trim() || 'Optional'}
            </span>
          </div>
          {formData.specialRequests.trim() && (
            <div className="pt-2">
              <p className="text-[#F5F0E7]/65 text-xs mb-1">Special Requests</p>
              <p className="text-xs text-[#F5F0E7]/85 leading-relaxed bg-[#14231F] p-3 border border-[#F5F0E7]/10">
                {formData.specialRequests.trim()}
              </p>
            </div>
          )}
        </div>

        {/* Ready-to-Send WhatsApp Dispatch View */}
        {isDispatched && (
          <div className="mt-6 pt-5 border-t border-[#C6A66B]/30 space-y-4">
            <div className="flex items-start gap-2.5 text-xs text-[#C6A66B]">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                Your inquiry message is prepared. Click below to open WhatsApp and send directly to{' '}
                <span className="tabular-nums font-semibold">{HOTEL_INFO.contact.phoneDisplay}</span>.
              </p>
            </div>

            <pre className="text-[11px] leading-relaxed text-[#F5F0E7]/80 bg-[#14231F] border border-[#F5F0E7]/12 p-3.5 whitespace-pre-wrap font-sans max-h-44 overflow-y-auto">
              {formattedMessage}
            </pre>

            <div className="space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#C6A66B] text-[#14231F] hover:bg-[#D4B77F] transition-colors min-h-[44px]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>OPEN WHATSAPP &amp; SEND INQUIRY</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onCopyMessage}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-[#F5F0E7]/20 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors min-h-[44px] cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#C6A66B]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Text'}</span>
                </button>
                <button
                  type="button"
                  onClick={onEditDetails}
                  className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-medium border border-[#F5F0E7]/20 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] transition-colors min-h-[44px] cursor-pointer"
                >
                  Edit Details
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Honest Inquiry Disclaimer */}
      <div className="mt-7 pt-5 border-t border-[#F5F0E7]/10">
        <p className="text-xs text-[#F5F0E7]/60 leading-relaxed">
          <strong className="font-medium text-[#F5F0E7]/85">Inquiry Only:</strong> Submitting sends a reservation request via WhatsApp. Availability, room options, and final tariff are confirmed directly by the Loras Hotel team.
        </p>
      </div>
    </aside>
  );
}
