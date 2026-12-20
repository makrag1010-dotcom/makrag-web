import { useState } from 'react';
import { Layers } from 'lucide-react';

interface SmartImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: SmartImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showFallback = !src || failedSrc === src;

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#ECECE8] via-[#E4E4E7] to-[#D8DAE2] dark:from-[#18181B] dark:via-[#141418] dark:to-[#1E2433] text-[#52525B] dark:text-[#A1A1AA] select-none ${className}`}
      >
        <Layers className="w-6 h-6 opacity-60" aria-hidden="true" />
        {fallbackLabel && (
          <span className="text-xs font-medium tracking-wide px-4 text-center line-clamp-2">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
