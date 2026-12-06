import { useState } from 'react';
import { Orbit } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#0D1322] via-[#0A0F1C] to-[#060911] border border-white/10 text-slate-400 p-6 text-center ${className}`}
      >
        <Orbit className="w-8 h-8 text-blue-400/70 mb-3" strokeWidth={1.5} />
        <span className="text-xs font-mono tracking-wide text-slate-300">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
