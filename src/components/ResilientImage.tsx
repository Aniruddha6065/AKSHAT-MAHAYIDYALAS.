import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[220px] flex flex-col items-center justify-center gap-2 bg-[#EFECE6] text-stone-600 p-6 text-center border border-stone-200"
      >
        <ImageOff className="w-6 h-6 text-stone-400" aria-hidden="true" />
        <p className="text-sm font-medium text-stone-700">{fallbackTitle || alt}</p>
        <p className="text-xs text-stone-500">AKSHAT MAHAYIDYALAS Campus Archive</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
