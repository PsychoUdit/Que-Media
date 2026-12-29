import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  variant?: 'up' | 'scale' | 'fade' | 'line';
  delay?: number;
  duration?: number;
  className?: string;
}

export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 700,
  className = '',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries.some(
            (entry) => entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight
          )
        ) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px 80px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const initialTransform =
    variant === 'up'
      ? 'translate3d(0, 22px, 0)'
      : variant === 'scale'
      ? 'scale(0.975) translate3d(0, 12px, 0)'
      : variant === 'line'
      ? 'scaleX(0)'
      : 'none';

  const visibleTransform =
    variant === 'line' ? 'scaleX(1)' : 'translate3d(0, 0, 0) scale(1)';

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: variant === 'line' ? 1 : visible ? 1 : 0,
        transform: visible ? visibleTransform : initialTransform,
        transformOrigin: variant === 'line' ? 'left center' : 'center center',
        transitionProperty: 'opacity, transform',
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: visible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}
