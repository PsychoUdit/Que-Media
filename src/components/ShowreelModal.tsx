import { useEffect, useState } from 'react';
import { ArrowUpRight, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import { SHOWREEL_CHAPTERS, type RoutePath } from '../data/studio';
import { StudioImage } from './StudioImage';

interface ShowreelModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (next: RoutePath) => void;
  initialSlug?: string;
}

const CHAPTER_DURATION_MS = 5000;

export function ShowreelModal({
  open,
  onClose,
  onNavigate,
  initialSlug,
}: ShowreelModalProps) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!open) return;
    if (initialSlug) {
      const idx = SHOWREEL_CHAPTERS.findIndex((c) => c.slug === initialSlug);
      setChapterIndex(idx >= 0 ? idx : 0);
    } else {
      setChapterIndex(0);
    }
    setProgress(0);
    setIsPlaying(true);
  }, [open, initialSlug]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
      if (e.key === 'ArrowRight') {
        setChapterIndex((prev) => (prev + 1) % SHOWREEL_CHAPTERS.length);
        setProgress(0);
      }
      if (e.key === 'ArrowLeft') {
        setChapterIndex(
          (prev) => (prev - 1 + SHOWREEL_CHAPTERS.length) % SHOWREEL_CHAPTERS.length
        );
        setProgress(0);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open || !isPlaying) return;
    const tick = 50;
    const step = (tick / CHAPTER_DURATION_MS) * 100;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setChapterIndex((idx) => (idx + 1) % SHOWREEL_CHAPTERS.length);
          return 0;
        }
        return prev + step;
      });
    }, tick);
    return () => window.clearInterval(timer);
  }, [open, isPlaying]);

  if (!open) return null;

  const current = SHOWREEL_CHAPTERS[chapterIndex];
  const totalSeconds = 134;
  const elapsedSeconds = Math.min(
    totalSeconds,
    Math.round(((chapterIndex + progress / 100) / SHOWREEL_CHAPTERS.length) * totalSeconds)
  );
  const mins = String(Math.floor(elapsedSeconds / 60)).padStart(2, '0');
  const secs = String(elapsedSeconds % 60).padStart(2, '0');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="QAE Media Showreel 2026"
      className="fixed inset-0 z-50 bg-light-primary-container/95 flex items-center justify-center p-4 md:p-8 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-light-surface border border-light-outline-variant p-5 md:p-6 flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-light-outline-variant pb-4">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs text-light-secondary tabular-nums whitespace-nowrap">
              QAE Media Showreel 2026
            </span>
            <span aria-hidden="true" className="text-light-outline-variant">
              /
            </span>
            <span className="font-mono text-xs text-light-on-surface-variant tabular-nums whitespace-nowrap">
              {mins}:{secs} of 02:14
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close showreel modal"
            className="inline-flex items-center justify-center w-10 h-10 bg-light-surface-container text-light-on-surface hover:bg-light-primary hover:text-light-on-primary border border-light-outline-variant transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Visual Frame */}
        <div className="relative aspect-video w-full bg-light-primary-container overflow-hidden border border-light-outline-variant">
          <StudioImage
            src={current.image}
            alt={current.title}
            zoomedCrop={current.zoomedCrop}
            label={current.title}
            className="w-full h-full object-cover transition-opacity duration-300"
          />

          {/* Measured dark scrim bottom */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-5 pt-12 pb-4 flex flex-col gap-3">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-xs text-[#FFB4A7] tabular-nums">
                  {current.index}. {current.meta}
                </span>
                <span className="font-display text-xl md:text-2xl text-white">
                  {current.title}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate({ page: 'project', slug: current.slug });
                }}
                className="inline-flex items-center gap-1.5 text-white hover:text-[#FFB4A7] font-label text-label-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>

            {/* Chapter Progress Segments */}
            <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Showreel chapters">
              {SHOWREEL_CHAPTERS.map((chapter, idx) => {
                const widthPct =
                  idx < chapterIndex ? 100 : idx === chapterIndex ? progress : 0;
                return (
                  <button
                    key={chapter.index}
                    type="button"
                    aria-label={`Jump to chapter ${chapter.index}: ${chapter.title}`}
                    onClick={() => {
                      setChapterIndex(idx);
                      setProgress(0);
                    }}
                    className="h-1.5 bg-white/25 hover:bg-white/40 transition-colors cursor-pointer overflow-hidden"
                  >
                    <div
                      className="h-full bg-[#C83E2B] transition-all duration-75"
                      style={{ width: `${widthPct}%` }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Controls Footer */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setChapterIndex(
                  (prev) => (prev - 1 + SHOWREEL_CHAPTERS.length) % SHOWREEL_CHAPTERS.length
                );
                setProgress(0);
              }}
              aria-label="Previous chapter"
              className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-150 cursor-pointer"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary hover:bg-light-secondary px-5 h-10 font-label text-label-sm transition-colors duration-150 cursor-pointer"
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setChapterIndex((prev) => (prev + 1) % SHOWREEL_CHAPTERS.length);
                setProgress(0);
              }}
              aria-label="Next chapter"
              className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-150 cursor-pointer"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>

          <span className="font-label text-label-sm text-light-on-surface-variant">
            Preview master · Use spacebar to pause, arrows to scrub
          </span>
        </div>
      </div>
    </div>
  );
}
