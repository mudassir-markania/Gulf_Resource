'use client';

import { ImageOff } from 'lucide-react';
import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackClassName = '',
  fallbackLabel,
  loading = 'lazy',
  fetchPriority = 'auto',
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-surface-container-low text-outline p-4 text-center ${fallbackClassName || className}`}
      >
        <ImageOff className="h-6 w-6 opacity-60 shrink-0" aria-hidden="true" />
        {(fallbackLabel || alt) && (
          <span className="text-xs font-medium text-on-surface-variant line-clamp-2 max-w-[16rem]">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setFailedSrc(src)}
      className={className}
    />
  );
}
