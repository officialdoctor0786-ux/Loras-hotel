import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HOTEL_INFO, NAV_LINKS } from '../config/hotelConfig';

interface HeaderProps {
  onBookStayClick: () => void;
}

export function Header({ onBookStayClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 32);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          isScrolled
            ? 'bg-[#14231F]/95 backdrop-blur-md border-b border-[#C6A66B]/20'
            : 'bg-gradient-to-b from-[#0E1916]/85 via-[#0E1916]/45 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="inline-flex flex-col leading-none whitespace-nowrap shrink-0 group focus-visible:outline-2 focus-visible:outline-[#C6A66B]"
            aria-label="Loras Hotel Home"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-[0.22em] font-semibold text-[#F5F0E7] group-hover:text-[#C6A66B] transition-colors duration-200">
              {HOTEL_INFO.brandLineOne}
            </span>
            <span className="font-sans text-[10px] tracking-[0.38em] font-medium text-[#C6A66B] mt-0.5">
              {HOTEL_INFO.brandLineTwo}
            </span>
          </a>

          {/* Zone 2: Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="relative py-1 text-sm font-medium tracking-wide text-[#F5F0E7]/85 hover:text-[#C6A66B] transition-colors duration-200 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-0 after:bg-[#C6A66B] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookStayClick}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase bg-[#C6A66B] text-[#14231F] hover:bg-[#D4B77F] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px] cursor-pointer"
            >
              BOOK YOUR STAY
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#F5F0E7] hover:text-[#C6A66B] border border-[#C6A66B]/30 bg-[#14231F]/80 transition-colors duration-200 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#0E1916]/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile navigation"
              className="ml-auto h-full w-full max-w-xs bg-[#14231F] border-l border-[#C6A66B]/25 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#C6A66B]/20">
                  <div className="flex flex-col leading-none">
                    <span className="font-serif text-xl tracking-[0.22em] font-semibold text-[#F5F0E7]">
                      {HOTEL_INFO.brandLineOne}
                    </span>
                    <span className="font-sans text-[10px] tracking-[0.38em] text-[#C6A66B] mt-0.5">
                      {HOTEL_INFO.brandLineTwo}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-11 h-11 inline-flex items-center justify-center text-[#F5F0E7] hover:text-[#C6A66B] border border-[#C6A66B]/25 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(link.href);
                      }}
                      className="py-3.5 px-2 text-base font-medium text-[#F5F0E7] hover:text-[#C6A66B] border-b border-[#F5F0E7]/10 transition-colors min-h-[44px] flex items-center"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#C6A66B]/20 space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onBookStayClick();
                  }}
                  className="w-full py-3.5 px-5 text-xs font-semibold tracking-[0.16em] uppercase bg-[#C6A66B] text-[#14231F] hover:bg-[#D4B77F] transition-colors min-h-[44px] cursor-pointer"
                >
                  BOOK YOUR STAY
                </button>
                <div className="text-xs text-[#F5F0E7]/70 space-y-1">
                  <p className="tabular-nums">{HOTEL_INFO.contact.phoneDisplay}</p>
                  <p>{HOTEL_INFO.address.shortCity}</p>
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
