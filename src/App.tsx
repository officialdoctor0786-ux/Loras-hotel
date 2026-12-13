import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { BookingForm } from './components/BookingForm';
import { RoomCards } from './components/RoomCards';
import { Amenities } from './components/Amenities';
import { Gallery } from './components/Gallery';
import { Location } from './components/Location';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { ROOM_CATEGORIES } from './config/hotelConfig';

export default function App() {
  const [selectedRoomCategory, setSelectedRoomCategory] = useState<string>(
    ROOM_CATEGORIES[0].name
  );

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectRoomForBooking = (roomName: string) => {
    setSelectedRoomCategory(roomName);
    scrollToSection('#reserve');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#14231F] text-[#F5F0E7]">
        <Header onBookStayClick={() => scrollToSection('#reserve')} />

        <main className="flex-1">
          <Hero
            onExploreClick={() => scrollToSection('#about')}
            onReserveClick={() => scrollToSection('#reserve')}
          />

          <AboutSection onReserveClick={() => scrollToSection('#reserve')} />

          <BookingForm
            selectedRoomCategory={selectedRoomCategory}
            onRoomCategoryChange={setSelectedRoomCategory}
          />

          <RoomCards onSelectRoomForBooking={handleSelectRoomForBooking} />

          <Amenities />

          <Gallery />

          <Location />
        </main>

        <Footer onBookStayClick={() => scrollToSection('#reserve')} />

        <FloatingWhatsAppButton />
      </div>
    </MotionConfig>
  );
}
