import { useState, type FormEvent } from 'react';
import { MessageCircle, AlertCircle, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppUrl, HOTEL_INFO } from '../config/hotelConfig';

export function Contact() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError('Please enter your name, phone number, and message.');
      setReadyUrl(null);
      return;
    }

    setError(null);
    const formatted = `Hello Loras Hotel Team!\n\nGENERAL GUEST INQUIRY\nName: ${name.trim()}\nPhone: ${phone.trim()}\nMessage: ${message.trim()}\n\nSent via Loras Hotel Website.`;
    const url = buildWhatsAppUrl(formatted);
    setReadyUrl(url);

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-[#0E1916]/75 border border-[#C6A66B]/25 p-6 sm:p-8">
      <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A66B] font-semibold">
        Direct Desk Inquiry
      </p>
      <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#F5F0E7]">
        Send a Message to Our Team
      </h3>
      <p className="mt-2 text-sm text-[#F5F0E7]/70 leading-relaxed">
        Have a question about directions, group arrangements, or stay timings? Send a quick message directly to our WhatsApp desk.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs uppercase tracking-[0.14em] text-[#F5F0E7]/75 mb-1.5"
            >
              Your Name
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError(null);
              }}
              className="w-full bg-[#14231F] border border-[#F5F0E7]/20 focus:border-[#C6A66B] px-3.5 py-2.5 text-sm text-[#F5F0E7] placeholder:text-[#F5F0E7]/40 min-h-[44px] outline-none transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="block text-xs uppercase tracking-[0.14em] text-[#F5F0E7]/75 mb-1.5"
            >
              Phone Number
            </label>
            <input
              id="contact-phone"
              type="tel"
              placeholder="+91..."
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError(null);
              }}
              className="w-full bg-[#14231F] border border-[#F5F0E7]/20 focus:border-[#C6A66B] px-3.5 py-2.5 text-sm text-[#F5F0E7] placeholder:text-[#F5F0E7]/40 tabular-nums min-h-[44px] outline-none transition-colors"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs uppercase tracking-[0.14em] text-[#F5F0E7]/75 mb-1.5"
          >
            Inquiry Message
          </label>
          <textarea
            id="contact-message"
            rows={3}
            placeholder="How may Loras Hotel assist you?"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setError(null);
            }}
            className="w-full bg-[#14231F] border border-[#F5F0E7]/20 focus:border-[#C6A66B] px-3.5 py-2.5 text-sm text-[#F5F0E7] placeholder:text-[#F5F0E7]/40 outline-none transition-colors resize-y"
          />
        </div>

        {error && (
          <p className="text-xs text-rose-300 flex items-center gap-1.5" role="alert">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{error}</span>
          </p>
        )}

        {readyUrl && (
          <div className="p-3.5 bg-[#14231F] border border-[#C6A66B]/35 text-xs text-[#F5F0E7]/85 flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-[#C6A66B]">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>WhatsApp message prepared for {HOTEL_INFO.contact.phoneDisplay}</span>
            </span>
            <a
              href={readyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-[#C6A66B] hover:text-[#D4B77F]"
            >
              Open WhatsApp
            </a>
          </div>
        )}

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 text-xs font-semibold tracking-[0.15em] uppercase border border-[#C6A66B] text-[#C6A66B] hover:bg-[#C6A66B] hover:text-[#14231F] transition-colors duration-200 min-h-[44px] cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span>SEND MESSAGE VIA WHATSAPP</span>
        </button>
      </form>
    </div>
  );
}
