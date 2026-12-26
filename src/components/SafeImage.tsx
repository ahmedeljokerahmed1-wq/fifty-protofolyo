import {useState} from 'react';
import {Layers} from 'lucide-react';

type SafeImageProps = {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
};

export function SafeImage({src, alt, className = '', fallbackTitle}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#131C31] via-[#0F172A] to-[#0B1120] p-6 text-center text-[#94A3B8] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Layers className="h-8 w-8 text-[#38BDF8]/70" strokeWidth={1.5} />
        <span className="max-w-xs text-sm font-medium text-[#CBD5E1]">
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
