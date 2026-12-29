import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Pause,
  Play,
  PlayCircle,
} from 'lucide-react';
import {
  PROJECTS,
  SERVICES,
  SHOWREEL_CHAPTERS,
  type ProjectCategory,
  type RoutePath,
} from '../data/studio';
import { StudioImage } from '../components/StudioImage';
import { Reveal } from '../components/Reveal';
import { AnimatedStat } from '../components/AnimatedStat';

interface HomePageProps {
  onNavigate: (next: RoutePath) => void;
  onOpenShowreel: (slug?: string) => void;
}

const FILTER_OPTIONS: { label: string; value: 'all' | ProjectCategory }[] = [
  { label: 'All Work', value: 'all' },
  { label: 'Partnerships', value: 'partnerships' },
  { label: 'Amplification', value: 'amplification' },
  { label: 'Content Lab', value: 'content-lab' },
  { label: 'Talent', value: 'talent' },
];

const HERO_CHAPTER_MS = 4500;
const TOTAL_REEL_SECONDS = 134;

const MARQUEE_PHRASES = [
  'Influencer Partnerships',
  'Social Amplification',
  'The Content Lab',
  'Talent Management',
  'Creator IP',
  'Pan-India Campaigns',
];

export function HomePage({ onNavigate, onOpenShowreel }: HomePageProps) {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');
  const [reelStarted, setReelStarted] = useState(false);
  const [reelPlaying, setReelPlaying] = useState(false);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [chapterProgress, setChapterProgress] = useState(0);

  useEffect(() => {
    if (!reelPlaying) return;
    const tick = 50;
    const step = (tick / HERO_CHAPTER_MS) * 100;
    const timer = window.setInterval(() => {
      setChapterProgress((prev) => {
        if (prev + step >= 100) {
          setChapterIndex((idx) => (idx + 1) % SHOWREEL_CHAPTERS.length);
          return 0;
        }
        return prev + step;
      });
    }, tick);
    return () => window.clearInterval(timer);
  }, [reelPlaying]);

  const handleHeroFirstHover = () => {
    if (!reelStarted) {
      setReelStarted(true);
      setReelPlaying(true);
    }
  };

  const currentChapter = SHOWREEL_CHAPTERS[chapterIndex];
  const elapsedSeconds = Math.min(
    TOTAL_REEL_SECONDS,
    Math.round(
      ((chapterIndex + chapterProgress / 100) / SHOWREEL_CHAPTERS.length) *
        TOTAL_REEL_SECONDS
    )
  );
  const elapsedLabel = `${String(Math.floor(elapsedSeconds / 60)).padStart(2, '0')}:${String(
    elapsedSeconds % 60
  ).padStart(2, '0')}`;
  const overallProgress =
    ((chapterIndex + chapterProgress / 100) / SHOWREEL_CHAPTERS.length) * 100;

  const homeProjects = PROJECTS.filter((p) => p.featuredOnHome);
  const visibleProjects =
    filter === 'all'
      ? homeProjects
      : PROJECTS.filter((p) => p.category === filter);

  const leadProject = filter === 'all' ? visibleProjects[0] : undefined;
  const gridProjects = filter === 'all' ? visibleProjects.slice(1) : visibleProjects;

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-14 md:pt-16 pb-20 md:pb-24 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 md:mb-16">
          <div className="lg:col-span-8 flex flex-col gap-5">
            <div
              className="flex flex-wrap items-center gap-2 font-label text-label-sm text-light-secondary animate-hero-rise"
              style={{ animationDelay: '40ms' }}
            >
              <span>Creator-Led Brand Studio</span>
              <span aria-hidden="true">·</span>
              <span>Pan-India</span>
            </div>

            <h1
              className="font-display text-display-xl text-light-on-surface text-balance animate-hero-rise"
              style={{ animationDelay: '130ms' }}
            >
              Content reaching a million should feel made for one.
            </h1>
          </div>

          <div
            className="lg:col-span-4 flex flex-col lg:items-end justify-end animate-hero-rise"
            style={{ animationDelay: '220ms' }}
          >
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenShowreel()}
                className="group/btn inline-flex items-center gap-2.5 bg-light-secondary text-light-on-secondary hover:bg-light-primary px-6 py-3.5 rounded-none font-label text-label-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                <PlayCircle
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:scale-110"
                  aria-hidden="true"
                />
                <span>Watch Showreel</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('selected-work');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center bg-transparent text-light-on-surface border border-light-outline-variant hover:border-light-primary hover:bg-light-surface-container-low px-6 py-3.5 rounded-none font-label text-label-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                Selected Work
              </button>
            </div>
          </div>
        </div>

        {/* Cinematic Hero Frame (starts playing inline on first hover) */}
        <div
          onPointerEnter={handleHeroFirstHover}
          onClick={() => {
            if (!reelStarted) {
              setReelStarted(true);
              setReelPlaying(true);
            } else {
              onOpenShowreel(currentChapter.slug);
            }
          }}
          className="relative w-full aspect-video bg-light-primary-container overflow-hidden border border-light-outline-variant cursor-pointer group animate-hero-frame"
          style={{ animationDelay: '260ms' }}
        >
          {SHOWREEL_CHAPTERS.map((chapter, idx) => {
            const active = idx === chapterIndex;
            const scaleVal =
              active && reelPlaying
                ? 1.01 + (chapterProgress / 100) * 0.055
                : 1.0;
            return (
              <div
                key={chapter.index}
                aria-hidden={!active}
                className={`absolute inset-0 transition-opacity duration-700 ${
                  active ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <div
                  className="w-full h-full transition-transform duration-150 ease-linear"
                  style={{
                    transform: `scale(${scaleVal})`,
                  }}
                >
                  <StudioImage
                    src={chapter.image}
                    alt={chapter.title}
                    zoomedCrop={chapter.zoomedCrop}
                    label="QAE Media Showreel 2026"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            );
          })}

          {/* Bottom Control Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 bottom-0 z-10 bg-light-primary-container/92 text-light-on-primary-container border-t border-white/15 cursor-default"
          >
            {/* Subtle progress track */}
            <div className="h-[3px] w-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#F52679] to-[#D8EE5B] transition-all duration-75"
                style={{ width: `${reelStarted ? overallProgress : 0}%` }}
              />
            </div>

            <div className="px-5 md:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs tabular-nums text-light-on-primary-container tracking-wide whitespace-nowrap">
                  {reelStarted
                    ? `Reel 2026 · ${elapsedLabel} / 02:14`
                    : 'Reel 2026 · 02:14'}
                </span>
                {reelStarted && (
                  <>
                    <span aria-hidden="true" className="hidden sm:inline text-white/30">
                      ·
                    </span>
                    <span className="hidden sm:inline font-label text-label-sm text-white/80 truncate">
                      {currentChapter.title}
                    </span>
                  </>
                )}
              </div>

              <div className="flex items-center gap-5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    if (!reelStarted) {
                      setReelStarted(true);
                      setReelPlaying(true);
                    } else {
                      setReelPlaying((prev) => !prev);
                    }
                  }}
                  aria-label={reelPlaying ? 'Pause reel preview' : 'Play reel preview'}
                  className="inline-flex items-center gap-2 font-label text-label-sm text-white hover:text-[#D8EE5B] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  {reelPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Play Reel</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onOpenShowreel(currentChapter.slug)}
                  aria-label="Open showreel fullscreen"
                  className="inline-flex items-center gap-1.5 font-label text-label-sm text-white/80 hover:text-white transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Expand</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bold Navy + Lime Editorial Marquee Ribbon Divider */}
      <div
        aria-hidden="true"
        className="marquee-wrapper w-full overflow-hidden border-b border-[#062840] bg-light-primary text-white py-4 select-none"
      >
        <div className="animate-marquee items-center">
          {[...MARQUEE_PHRASES, ...MARQUEE_PHRASES].map((phrase, i) => (
            <span
              key={`${phrase}-${i}`}
              className="inline-flex items-center gap-6 px-6 font-display italic text-xl md:text-2xl text-white/95 whitespace-nowrap"
            >
              <span>{phrase}</span>
              <span aria-hidden="true" className="text-[#D8EE5B] not-italic">·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Studio Profile */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          <Reveal className="lg:col-span-4">
            <span className="font-label text-label-sm text-light-secondary">
              Studio Profile
            </span>
          </Reveal>

          <div className="lg:col-span-8 flex flex-col gap-10">
            <Reveal delay={80}>
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Influencer partnerships, social amplification, content lab, and talent under one roof.
              </h2>
            </Reveal>

            <Reveal variant="line" delay={140} duration={800}>
              <div className="h-[2px] w-full bg-gradient-to-r from-[#0B3F63] via-[#F52679] to-[#D8EE5B]" />
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <Reveal delay={180} className="flex flex-col gap-1">
                <AnimatedStat
                  value={4}
                  pad={2}
                  className="font-display text-display-lg text-light-primary tabular-nums"
                />
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Service Pillars
                </span>
              </Reveal>
              <Reveal delay={260} className="flex flex-col gap-1">
                <AnimatedStat
                  value={4}
                  pad={2}
                  suffix="+"
                  className="font-display text-display-lg text-light-primary tabular-nums"
                />
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Years Creator Ecosystem
                </span>
              </Reveal>
              <Reveal delay={340} className="flex flex-col gap-1">
                <AnimatedStat
                  value={2}
                  pad={2}
                  className="font-display text-display-lg text-light-primary tabular-nums"
                />
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Founder-Led Studio
                </span>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section
        id="selected-work"
        className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 border-b border-light-outline-variant"
      >
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="flex flex-col gap-2 max-w-lg">
            <span className="font-label text-label-sm text-light-secondary">
              Selected Works · Conceptual Studies
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              Creator-led campaigns &amp; brand storytelling
            </h2>
          </div>

          <div
            className="flex flex-wrap lg:flex-nowrap items-center gap-2 shrink-0"
            role="group"
            aria-label="Filter projects by discipline"
          >
            {FILTER_OPTIONS.map((opt) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(opt.value)}
                  className={`px-4 py-2 font-label text-label-sm border rounded-none transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary border-light-primary'
                      : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetrical Editorial Portfolio Grid */}
        <div
          key={filter}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch animate-fade-in"
        >
          {leadProject && (
            <Reveal variant="scale" className="md:col-span-12">
              <a
                href={`#/work/${leadProject.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'project', slug: leadProject.slug });
                }}
                className="group grid grid-cols-1 lg:grid-cols-12 bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-all duration-300 hover:-translate-y-0.5 items-stretch"
              >
                <div className="lg:col-span-8 aspect-video w-full bg-light-surface-container overflow-hidden">
                  <StudioImage
                    src={leadProject.image}
                    alt={leadProject.imageAlt}
                    zoomedCrop={leadProject.zoomedCrop}
                    label={leadProject.title}
                    className="w-full h-full object-cover group-hover:scale-[1.035] transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="lg:col-span-4 p-6 md:p-8 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-label text-label-sm text-light-secondary">
                        {leadProject.categoryLabel}
                      </span>
                      <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                        {leadProject.metaRight}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-lg text-light-on-surface group-hover:text-light-secondary transition-colors duration-200 text-balance">
                      {leadProject.title}
                    </h3>
                  </div>
                  <div className="pt-4 border-t border-light-outline-variant flex items-center justify-between gap-3">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {leadProject.creditsLine}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-light-on-surface group-hover:text-light-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </a>
            </Reveal>
          )}

          {gridProjects.map((project, idx) => (
            <Reveal
              key={project.slug}
              variant="scale"
              delay={idx * 90}
              className="md:col-span-6"
            >
              <a
                href={`#/work/${project.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ page: 'project', slug: project.slug });
                }}
                className="group h-full flex flex-col bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full bg-light-surface-container overflow-hidden">
                  <StudioImage
                    src={project.image}
                    alt={project.imageAlt}
                    zoomedCrop={project.zoomedCrop}
                    label={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.035] transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-label text-label-sm text-light-secondary">
                        {project.categoryLabel}
                      </span>
                      <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                        {project.metaRight}
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-light-on-surface group-hover:text-light-secondary transition-colors duration-200">
                      {project.title}
                    </h3>
                  </div>
                  <div className="pt-3.5 border-t border-light-outline-variant flex items-center justify-between gap-3">
                    <span className="font-label text-label-sm text-light-on-surface-variant">
                      {project.creditsLine}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-light-on-surface group-hover:text-light-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'work' })}
            className="group/link inline-flex items-center gap-2 font-label text-label-lg text-light-on-surface hover:text-light-secondary transition-colors duration-200 cursor-pointer"
          >
            <span>View Full Archive</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </Reveal>
      </section>

      {/* Capabilities & Services */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 border-b border-light-outline-variant">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary">
              Capabilities
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Four disciplines under one roof
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate({ page: 'services' })}
            className="group/link inline-flex items-center gap-2 font-label text-label-lg text-light-on-surface hover:text-light-secondary transition-colors duration-200 self-start md:self-auto cursor-pointer"
          >
            <span>Explore Services</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.index} delay={idx * 85} className="h-full">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'services' })}
                className="group relative text-left w-full h-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary p-7 md:p-8 flex flex-col justify-between gap-6 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-light-secondary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />
                <div className="flex flex-col gap-2">
                  <span className="font-label text-label-sm text-light-secondary tabular-nums">
                    {service.index}. {service.discipline}
                  </span>
                  <h3 className="font-headline text-headline-md text-light-on-surface group-hover:text-light-secondary transition-colors duration-200">
                    {service.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {service.shortDeliverables}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-light-on-surface-variant group-hover:text-light-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Closing CTA Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <Reveal variant="scale">
          <div className="bg-light-primary-container text-light-on-primary-container p-8 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t-4 border-[#F52679]">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <span className="font-label text-label-sm text-[#D8EE5B]">
                New Briefs · Pan-India
              </span>
              <h2 className="font-display text-display-lg text-white text-balance">
                Ready to build your next creator-led campaign?
              </h2>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'contact' })}
                className="group/cta inline-flex items-center gap-2.5 bg-light-secondary text-light-on-secondary hover:bg-[#D8EE5B] hover:text-[#062840] px-8 py-4 rounded-none font-label text-label-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                <span>Start a Brief</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
