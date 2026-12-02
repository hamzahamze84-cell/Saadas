import { useState } from 'react';

interface LuxuryImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function LuxuryImage({ src, alt, className = '', loading = 'lazy' }: LuxuryImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#f4ede6] via-[#fcf9f6] to-[#efe3dc] text-[#1c1917]/70 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-10 h-10 text-[#b76e79] mb-3"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20 4C15.5 4 12.5 7.5 12.5 11.5C12.5 14.5 14 16.5 14 16.5L8 34H32L26 16.5C26 16.5 27.5 14.5 27.5 11.5C27.5 7.5 24.5 4 20 4Z"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
          <path d="M15 16.5H25" stroke="currentColor" strokeWidth="1.25" />
        </svg>
        <span className="font-display text-base font-medium tracking-wide text-[#1c1917]">
          Seada&apos;s Collection
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#f4ede6] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover object-top transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
