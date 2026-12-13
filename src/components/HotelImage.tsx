import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface HotelImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function HotelImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle = 'Loras Hotel',
}: HotelImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-gradient-to-br from-[#14231F] via-[#1B2D28] to-[#171916] flex flex-col items-center justify-center p-6 text-center border border-[#C6A66B]/20"
      >
        <Building2 className="w-8 h-8 text-[#C6A66B] mb-3 opacity-80" strokeWidth={1.25} />
        <p className="font-serif text-lg text-[#F5F0E7] tracking-wide">{fallbackTitle}</p>
        <p className="text-xs text-[#F5F0E7]/60 mt-1">Visual asset ready for property photo</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
