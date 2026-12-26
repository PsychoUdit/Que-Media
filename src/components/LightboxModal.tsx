import { useEffect } from 'react';
import { X } from 'lucide-react';
import { StudioImage } from './StudioImage';

interface LightboxModalProps {
  open: boolean;
  onClose: () => void;
  image: string;
  alt: string;
  title: string;
  caption: string;
  zoomedCrop?: boolean;
}

export function LightboxModal({
  open,
  onClose,
  image,
  alt,
  title,
  caption,
  zoomedCrop,
}: LightboxModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 bg-light-primary-container/95 flex items-center justify-center p-4 md:p-10 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl bg-light-surface border border-light-outline-variant p-4 md:p-6 flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant pb-3">
          <span className="font-title text-title-md text-light-on-surface truncate">
            {title}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image viewer"
            className="inline-flex items-center justify-center w-10 h-10 bg-light-surface-container text-light-on-surface hover:bg-light-primary hover:text-light-on-primary border border-light-outline-variant transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="aspect-video w-full overflow-hidden bg-light-primary-container border border-light-outline-variant">
          <StudioImage
            src={image}
            alt={alt}
            zoomedCrop={zoomedCrop}
            label={title}
            className="w-full h-full object-cover"
          />
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant">
          {caption}
        </p>
      </div>
    </div>
  );
}
