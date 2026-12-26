import { useState } from 'react';
import { Film } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  zoomedCrop?: boolean;
  label?: string;
}

export function StudioImage({
  src,
  alt,
  className = '',
  zoomedCrop = false,
  label,
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-light-surface-container to-light-surface-container-highest text-light-on-surface-variant p-6 ${className}`}
      >
        <Film className="h-7 w-7 stroke-[1.5]" aria-hidden="true" />
        <span className="font-label text-label-sm text-center max-w-xs">
          {label || alt}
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
      className={`${className} ${zoomedCrop ? 'scale-[1.18]' : ''}`}
    />
  );
}
