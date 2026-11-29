import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';

export function LicEmblem({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="LIC Sovereign Emblem"
    >
      <circle cx="32" cy="32" r="30" fill="#000f22" stroke="#fe932c" strokeWidth="2.5" />
      {/* Inner Warm Halo */}
      <circle cx="32" cy="24" r="11" fill="#fe932c" fillOpacity="0.18" />
      {/* Central Diya Flame */}
      <path
        d="M32 13C32 13 37.5 19.8 37.5 24.2C37.5 27.3 35 29.8 32 29.8C29 29.8 26.5 27.3 26.5 24.2C26.5 19.8 32 13 32 13Z"
        fill="#fe932c"
      />
      <path
        d="M32 18.5C32 18.5 34.4 22 34.4 24.4C34.4 25.8 33.3 27 32 27C30.7 27 29.6 25.8 29.6 24.4C29.6 22 32 18.5 32 18.5Z"
        fill="#ffdcc3"
      />
      {/* Lamp Bowl */}
      <path
        d="M22 31.5H42C41.2 35.4 37.1 38 32 38C26.9 38 22.8 35.4 22 31.5Z"
        fill="#ffffff"
      />
      {/* Left Protective Hand */}
      <path
        d="M14 29.5C15.5 37.5 21.8 43.2 29.5 45.2L30.2 48.5C20.2 46.8 12.2 39.2 11 29.5H14Z"
        fill="#ffdcc3"
      />
      {/* Right Protective Hand */}
      <path
        d="M50 29.5C48.5 37.5 42.2 43.2 34.5 45.2L33.8 48.5C43.8 46.8 51.8 39.2 53 29.5H50Z"
        fill="#ffdcc3"
      />
    </svg>
  );
}

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-container to-primary text-on-primary p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ShieldCheck className="w-8 h-8 text-secondary-container mb-1.5" />
        {fallbackLabel && (
          <span className="text-xs font-semibold tracking-tight text-primary-fixed">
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
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
