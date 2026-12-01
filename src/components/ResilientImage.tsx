import { AlertTriangle } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  alt,
  fallbackTitle,
}: ResilientImageProps) {
  return (
    <div
      role="status"
      aria-label={alt}
      className="w-full h-full min-h-[240px] flex flex-col items-center justify-center gap-3 bg-amber-50/70 text-stone-800 p-6 sm:p-8 text-center"
    >
      <div className="flex items-center gap-2 text-[#9A3412]">
        <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="text-xs font-semibold uppercase tracking-wider">
          Server Error · Image Unavailable
        </span>
      </div>

      <p className="font-serif text-lg sm:text-xl font-semibold text-stone-900 max-w-md">
        {fallbackTitle || alt}
      </p>

      <p className="text-xs sm:text-sm text-stone-700 leading-relaxed max-w-md">
        This website is a prototype already deployed on the server. Due to a server error, original institute images and data are taking time and will be updated within <strong>2 to 3 days</strong>.
      </p>
    </div>
  );
}
