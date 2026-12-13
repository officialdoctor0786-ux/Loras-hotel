import { useState } from 'react';
import { HOTEL_INFO, NAV_LINKS, SOCIAL_LINKS } from '../config/hotelConfig';

interface FooterProps {
  onBookStayClick: () => void;
}

export function Footer({ onBookStayClick }: FooterProps) {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#171916] text-[#F5F0E7] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#F5F0E7]/12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex flex-col leading-none">
              <span className="font-serif text-2xl tracking-[0.22em] font-semibold text-[#F5F0E7]">
                {HOTEL_INFO.fullName}
              </span>
            </div>
            <p className="font-serif italic text-lg text-[#C6A66B]">
              &ldquo;{HOTEL_INFO.footerTagline}&rdquo;
            </p>
            <p className="text-sm text-[#F5F0E7]/65 max-w-sm leading-relaxed">
              {HOTEL_INFO.tagline}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A66B] font-semibold mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.filter((l) => l.label !== 'Experiences').map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="text-[#F5F0E7]/75 hover:text-[#C6A66B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={onBookStayClick}
                  className="text-[#C6A66B] hover:text-[#D4B77F] font-medium transition-colors cursor-pointer"
                >
                  Book Your Stay
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Social Placeholders Column */}
          <div className="md:col-span-4 space-y-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A66B] font-semibold mb-3">
                Contact &amp; Location
              </p>
              <div className="space-y-2 text-sm text-[#F5F0E7]/75">
                <p>
                  <a
                    href={HOTEL_INFO.contact.phoneHref}
                    className="hover:text-[#C6A66B] transition-colors tabular-nums"
                  >
                    {HOTEL_INFO.contact.phoneDisplay}
                  </a>
                </p>
                <p>{HOTEL_INFO.address.shortCity}</p>
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A66B] font-semibold mb-2.5">
                Social Channels
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm">
                {SOCIAL_LINKS.map((item) =>
                  item.url ? (
                    <a
                      key={item.id}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#F5F0E7]/75 hover:text-[#C6A66B] transition-colors"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSocialNotice(item.placeholderNote)}
                      className="text-[#F5F0E7]/65 hover:text-[#C6A66B] transition-colors underline decoration-[#C6A66B]/40 underline-offset-4 cursor-pointer"
                    >
                      {item.label} (Placeholder)
                    </button>
                  )
                )}
              </div>
              {socialNotice && (
                <p className="mt-2 text-xs text-[#C6A66B]/90 leading-relaxed">
                  {socialNotice}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F0E7]/55">
          <p>{HOTEL_INFO.copyright}</p>
          <p>WhatsApp Reservation Desk · {HOTEL_INFO.contact.phoneDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
