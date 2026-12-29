import { useEffect, useRef, useState } from 'react';

interface AnimatedStatProps {
  value: number;
  suffix?: string;
  pad?: number;
  duration?: number;
  className?: string;
}

export function AnimatedStat({
  value,
  suffix = '',
  pad = 0,
  duration = 950,
  className = '',
}: AnimatedStatProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      setDisplay(value);
      return;
    }

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!startedRef.current && entries.some((e) => e.isIntersecting)) {
          startedRef.current = true;
          observer.disconnect();

          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            // Smooth easeOutExpo settle
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            setDisplay(Math.round(value * eased));
            if (progress < 1) {
              rafId = window.requestAnimationFrame(tick);
            }
          };

          setDisplay(0);
          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [value, duration]);

  const formatted = pad > 0 ? String(display).padStart(pad, '0') : String(display);

  return (
    <span ref={ref} className={className}>
      {formatted}
      {suffix}
    </span>
  );
}
