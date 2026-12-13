import { useState, useEffect, useMemo, type FormEvent } from 'react';
import { Calendar, Minus, Plus, AlertCircle, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppReservationMessage,
  buildWhatsAppUrl,
  calculateNights,
  HOTEL_INFO,
  ROOM_CATEGORIES,
  type BookingFormData,
} from '../config/hotelConfig';
import { BookingSummary } from './BookingSummary';

interface BookingFormProps {
  selectedRoomCategory: string;
  onRoomCategoryChange: (roomName: string) => void;
}

interface FormErrors {
  checkIn?: string;
  checkOut?: string;
  guestName?: string;
  guestPhone?: string;
  guestEmail?: string;
}

function toLocalIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function addDaysIso(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(date.getTime())) return isoDate;
  date.setDate(date.getDate() + days);
  return toLocalIsoDate(date);
}

export function BookingForm({
  selectedRoomCategory,
  onRoomCategoryChange,
}: BookingFormProps) {
  const todayIso = useMemo(() => toLocalIsoDate(new Date()), []);
  const tomorrowIso = useMemo(() => addDaysIso(todayIso, 1), [todayIso]);

  const [formData, setFormData] = useState<BookingFormData>({
    checkIn: todayIso,
    checkOut: tomorrowIso,
    adults: 2,
    children: 0,
    rooms: 1,
    roomCategory: selectedRoomCategory || ROOM_CATEGORIES[0].name,
    guestName: '',
    guestPhone: '',
    guestEmail: '',
    specialRequests: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isDispatched, setIsDispatched] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sync external room selection from RoomCards
  useEffect(() => {
    if (selectedRoomCategory) {
      setFormData((prev) => ({ ...prev, roomCategory: selectedRoomCategory }));
      setIsDispatched(false);
    }
  }, [selectedRoomCategory]);

  const nights = useMemo(
    () => calculateNights(formData.checkIn, formData.checkOut),
    [formData.checkIn, formData.checkOut]
  );

  const minCheckoutIso = useMemo(
    () => (formData.checkIn ? addDaysIso(formData.checkIn, 1) : tomorrowIso),
    [formData.checkIn, tomorrowIso]
  );

  const formattedMessage = useMemo(
    () => buildWhatsAppReservationMessage(formData, nights),
    [formData, nights]
  );

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(formattedMessage),
    [formattedMessage]
  );

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!formData.checkIn) {
      nextErrors.checkIn = 'Please select a check-in date.';
    } else if (formData.checkIn < todayIso) {
      nextErrors.checkIn = 'Check-in date cannot be in the past.';
    }

    if (!formData.checkOut) {
      nextErrors.checkOut = 'Please select a check-out date.';
    } else if (formData.checkIn && formData.checkOut <= formData.checkIn) {
      nextErrors.checkOut = 'Check-out date must be after the check-in date.';
    }

    if (!formData.guestName.trim() || formData.guestName.trim().length < 2) {
      nextErrors.guestName = 'Please enter your full name.';
    }

    const digitsOnly = formData.guestPhone.replace(/\D/g, '');
    if (!formData.guestPhone.trim()) {
      nextErrors.guestPhone = 'Please enter a valid phone or WhatsApp number.';
    } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.guestPhone = 'Phone number must contain between 7 and 15 digits.';
    }

    if (formData.guestEmail.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.guestEmail.trim())) {
        nextErrors.guestEmail = 'Please enter a valid email address or leave blank.';
      }
    }

    return nextErrors;
  };

  const handleCheckInChange = (value: string) => {
    setIsDispatched(false);
    setFormData((prev) => {
      let nextCheckOut = prev.checkOut;
      if (value && (!prev.checkOut || prev.checkOut <= value)) {
        nextCheckOut = addDaysIso(value, 1);
      }
      return { ...prev, checkIn: value, checkOut: nextCheckOut };
    });
    setErrors((prev) => ({ ...prev, checkIn: undefined, checkOut: undefined }));
  };

  const handleCheckOutChange = (value: string) => {
    setIsDispatched(false);
    setFormData((prev) => ({ ...prev, checkOut: value }));
    setErrors((prev) => ({ ...prev, checkOut: undefined }));
  };

  const adjustCounter = (
    field: 'adults' | 'children' | 'rooms',
    delta: number,
    min: number,
    max: number
  ) => {
    setIsDispatched(false);
    setFormData((prev) => {
      const next = Math.min(max, Math.max(min, prev[field] + delta));
      return { ...prev, [field]: next };
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setIsDispatched(false);
      return;
    }

    setIsDispatched(true);

    // Trigger direct WhatsApp link via a synthetic anchor click inside user gesture
    // (works smoothly on mobile & desktop without popup warnings)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="reserve"
      className="bg-[#14231F] text-[#F5F0E7] py-20 sm:py-28 border-b border-[#C6A66B]/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#F5F0E7]/12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#C6A66B] font-semibold">
              Direct Reservation Inquiry
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.12] text-[#F5F0E7]">
              Plan Your Stay at Loras Hotel.
            </h2>
          </div>

          <p className="text-sm text-[#F5F0E7]/70 max-w-md leading-relaxed">
            Share your preferred dates and guest requirements below to generate a personalized WhatsApp inquiry directly with our hospitality desk ({HOTEL_INFO.contact.phoneDisplay}).
          </p>
        </div>

        {/* Form + Live Summary Split */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-[#0E1916]/65 border border-[#C6A66B]/25 p-6 sm:p-8 lg:p-10 space-y-8"
          >
            {/* Stay Dates Row */}
            <div>
              <h3 className="font-serif text-xl sm:text-2xl text-[#F5F0E7] mb-5">
                01. Select Your Dates
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-checkin"
                    className="block text-xs uppercase tracking-[0.16em] text-[#F5F0E7]/75 mb-2"
                  >
                    Check-in Date <span className="text-[#C6A66B]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="booking-checkin"
                      type="date"
                      min={todayIso}
                      value={formData.checkIn}
                      onChange={(e) => handleCheckInChange(e.target.value)}
                      aria-invalid={Boolean(errors.checkIn)}
                      className="w-full bg-[#14231F] border border-[#F5F0E7]/20 focus:border-[#C6A66B] px-4 py-3 text-sm text-[#F5F0E7] tabular-nums min-h-[44px] outline-none transition-colors [color-scheme:dark]"
                    />
                    <Calendar
                      aria-hidden="true"
                      className="w-4 h-4 text-[#C6A66B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                  </div>
                  {errors.checkIn && (
                    <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.checkIn}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-checkout"
                    className="block text-xs uppercase tracking-[0.16em] text-[#F5F0E7]/75 mb-2"
                  >
                    Check-out Date <span className="text-[#C6A66B]">*</span>
                  </label>
                  <div className="relative">
                    <input
                      id="booking-checkout"
                      type="date"
                      min={minCheckoutIso}
                      value={formData.checkOut}
                      onChange={(e) => handleCheckOutChange(e.target.value)}
                      aria-invalid={Boolean(errors.checkOut)}
                      className="w-full bg-[#14231F] border border-[#F5F0E7]/20 focus:border-[#C6A66B] px-4 py-3 text-sm text-[#F5F0E7] tabular-nums min-h-[44px] outline-none transition-colors [color-scheme:dark]"
                    />
                    <Calendar
                      aria-hidden="true"
                      className="w-4 h-4 text-[#C6A66B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    />
                  </div>
                  {errors.checkOut && (
                    <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.checkOut}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 py-3 px-4 bg-[#14231F] border border-[#C6A66B]/20 text-xs sm:text-sm">
                <span className="text-[#F5F0E7]/75">Calculated Length of Stay</span>
                <span className="font-semibold text-[#C6A66B] tabular-nums">
                  {nights > 0 ? `${nights} ${nights === 1 ? 'Night' : 'Nights'}` : 'Invalid date range'}
                </span>
              </div>
            </div>

            {/* Party & Room Selection */}
            <div className="pt-6 border-t border-[#F5F0E7]/12">
              <h3 className="font-serif text-xl sm:text-2xl text-[#F5F0E7] mb-5">
                02. Guests &amp; Room Preference
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Adults */}
                <div className="bg-[#14231F] border border-[#F5F0E7]/15 p-3.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#F5F0E7]/65">Adults</p>
                    <p className="text-lg font-medium text-[#F5F0E7] tabular-nums mt-0.5">
                      {formData.adults}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => adjustCounter('adults', -1, 1, 20)}
                      aria-label="Decrease adults"
                      disabled={formData.adults <= 1}
                      className="w-10 h-10 inline-flex items-center justify-center border border-[#F5F0E7]/20 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustCounter('adults', 1, 1, 20)}
                      aria-label="Increase adults"
                      disabled={formData.adults >= 20}
                      className="w-10 h-10 inline-flex items-center justify-center border border-[#F5F0E7]/20 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Children */}
                <div className="bg-[#14231F] border border-[#F5F0E7]/15 p-3.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#F5F0E7]/65">Children</p>
                    <p className="text-lg font-medium text-[#F5F0E7] tabular-nums mt-0.5">
                      {formData.children}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => adjustCounter('children', -1, 0, 20)}
                      aria-label="Decrease children"
                      disabled={formData.children <= 0}
                      className="w-10 h-10 inline-flex items-center justify-center border border-[#F5F0E7]/20 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustCounter('children', 1, 0, 20)}
                      aria-label="Increase children"
                      disabled={formData.children >= 20}
                      className="w-10 h-10 inline-flex items-center justify-center border border-[#F5F0E7]/20 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Rooms */}
                <div className="bg-[#14231F] border border-[#F5F0E7]/15 p-3.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-[#F5F0E7]/65">Rooms</p>
                    <p className="text-lg font-medium text-[#F5F0E7] tabular-nums mt-0.5">
                      {formData.rooms}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => adjustCounter('rooms', -1, 1, 10)}
                      aria-label="Decrease rooms"
                      disabled={formData.rooms <= 1}
                      className="w-10 h-10 inline-flex items-center justify-center border border-[#F5F0E7]/20 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => adjustCounter('rooms', 1, 1, 10)}
                      aria-label="Increase rooms"
                      disabled={formData.rooms >= 10}
                      className="w-10 h-10 inline-flex items-center justify-center border border-[#F5F0E7]/20 text-[#F5F0E7] hover:border-[#C6A66B] hover:text-[#C6A66B] disabled:opacity-35 transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="booking-room-category"
                  className="block text-xs uppercase tracking-[0.16em] text-[#F5F0E7]/75 mb-2"
                >
                  Preferred Room Category (Editable Placeholder Options)
                </label>
                <select
                  id="booking-room-category"
                  value={formData.roomCategory}
                  onChange={(e) => {
                    setIsDispatched(false);
                    setFormData((prev) => ({ ...prev, roomCategory: e.target.value }));
                    onRoomCategoryChange(e.target.value);
                  }}
                  className="w-full bg-[#14231F] border border-[#F5F0E7]/20 focus:border-[#C6A66B] px-4 py-3 text-sm text-[#F5F0E7] min-h-[44px] outline-none transition-colors"
                >
                  {ROOM_CATEGORIES.map((room) => (
                    <option key={room.id} value={room.name} className="bg-[#14231F] text-[#F5F0E7]">
                      {room.name}
                    </option>
                  ))}
                  <option value="Flexible / Recommend Best Option" className="bg-[#14231F] text-[#F5F0E7]">
                    Flexible / Recommend Best Option
                  </option>
                </select>
              </div>
            </div>

            {/* Guest Information */}
            <div className="pt-6 border-t border-[#F5F0E7]/12">
              <h3 className="font-serif text-xl sm:text-2xl text-[#F5F0E7] mb-5">
                03. Guest Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs uppercase tracking-[0.16em] text-[#F5F0E7]/75 mb-2"
                  >
                    Full Name <span className="text-[#C6A66B]">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    placeholder="Enter guest full name"
                    value={formData.guestName}
                    onChange={(e) => {
                      setIsDispatched(false);
                      setFormData((prev) => ({ ...prev, guestName: e.target.value }));
                      setErrors((prev) => ({ ...prev, guestName: undefined }));
                    }}
                    aria-invalid={Boolean(errors.guestName)}
                    className="w-full bg-[#14231F] border border-[#F5F0E7]/20 focus:border-[#C6A66B] px-4 py-3 text-sm text-[#F5F0E7] placeholder:text-[#F5F0E7]/40 min-h-[44px] outline-none transition-colors"
                  />
                  {errors.guestName && (
                    <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.guestName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs uppercase tracking-[0.16em] text-[#F5F0E7]/75 mb-2"
                  >
                    Phone / WhatsApp Number <span className="text-[#C6A66B]">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={formData.guestPhone}
                    onChange={(e) => {
                      setIsDispatched(false);
                      setFormData((prev) => ({ ...prev, guestPhone: e.target.value }));
                      setErrors((prev) => ({ ...prev, guestPhone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.guestPhone)}
                    className="w-full bg-[#14231F] border border-[#F5F0E7]/20 focus:border-[#C6A66B] px-4 py-3 text-sm text-[#F5F0E7] placeholder:text-[#F5F0E7]/40 tabular-nums min-h-[44px] outline-none transition-colors"
                  />
                  {errors.guestPhone && (
                    <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.guestPhone}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="booking-email"
                  className="block text-xs uppercase tracking-[0.16em] text-[#F5F0E7]/75 mb-2"
                >
                  Email Address (Optional)
                </label>
                <input
                  id="booking-email"
                  type="email"
                  placeholder="guest@example.com"
                  value={formData.guestEmail}
                  onChange={(e) => {
                    setIsDispatched(false);
                    setFormData((prev) => ({ ...prev, guestEmail: e.target.value }));
                    setErrors((prev) => ({ ...prev, guestEmail: undefined }));
                  }}
                  aria-invalid={Boolean(errors.guestEmail)}
                  className="w-full bg-[#14231F] border border-[#F5F0E7]/20 focus:border-[#C6A66B] px-4 py-3 text-sm text-[#F5F0E7] placeholder:text-[#F5F0E7]/40 min-h-[44px] outline-none transition-colors"
                />
                {errors.guestEmail && (
                  <p className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5" role="alert">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.guestEmail}</span>
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="booking-requests"
                  className="block text-xs uppercase tracking-[0.16em] text-[#F5F0E7]/75 mb-2"
                >
                  Special Requests (Optional)
                </label>
                <textarea
                  id="booking-requests"
                  rows={3}
                  placeholder="Arrival timing, extra bedding preference, or any special notes for our team..."
                  value={formData.specialRequests}
                  onChange={(e) => {
                    setIsDispatched(false);
                    setFormData((prev) => ({ ...prev, specialRequests: e.target.value }));
                  }}
                  className="w-full bg-[#14231F] border border-[#F5F0E7]/20 focus:border-[#C6A66B] px-4 py-3 text-sm text-[#F5F0E7] placeholder:text-[#F5F0E7]/40 outline-none transition-colors resize-y"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 text-xs sm:text-sm font-semibold tracking-[0.16em] uppercase bg-[#C6A66B] text-[#14231F] hover:bg-[#D4B77F] transition-colors duration-200 min-h-[48px] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>CONTINUE TO WHATSAPP RESERVATION</span>
              </button>
            </div>
          </form>

          {/* Right Column: Live Booking Summary */}
          <div className="lg:col-span-5">
            <BookingSummary
              formData={formData}
              nights={nights}
              whatsappUrl={whatsappUrl}
              formattedMessage={formattedMessage}
              isDispatched={isDispatched}
              onCopyMessage={handleCopyMessage}
              copied={copied}
              onEditDetails={() => setIsDispatched(false)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
