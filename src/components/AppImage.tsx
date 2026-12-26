import { useState } from 'react';
import { Layers } from 'lucide-react';

interface AppImageProps {
  src: string;
  alt: string;
  accentHex: string;
  softBgHex: string;
  fallbackLabel: string;
  className?: string;
}

export function AppImage({
  src,
  alt,
  accentHex,
  softBgHex,
  fallbackLabel,
  className = '',
}: AppImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 p-8 text-center ${className}`}
        style={{ backgroundColor: softBgHex }}
        role="img"
        aria-label={alt}
      >
        <Layers className="h-8 w-8" style={{ color: accentHex }} strokeWidth={1.6} />
        <span className="text-sm font-medium text-[#171716]">{fallbackLabel}</span>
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
