import { useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, Play } from 'lucide-react';
import { PROJECTS, type RoutePath } from '../data/studio';
import { StudioImage } from '../components/StudioImage';
import { LightboxModal } from '../components/LightboxModal';
import { Reveal } from '../components/Reveal';

interface ProjectDetailsPageProps {
  slug: string;
  onNavigate: (next: RoutePath) => void;
  onOpenShowreel: (slug?: string) => void;
}

export function ProjectDetailsPage({
  slug,
  onNavigate,
  onOpenShowreel,
}: ProjectDetailsPageProps) {
  const [lightbox, setLightbox] = useState<{
    open: boolean;
    image: string;
    alt: string;
    title: string;
    caption: string;
    zoomedCrop?: boolean;
  }>({
    open: false,
    image: '',
    alt: '',
    title: '',
    caption: '',
  });

  const currentIndex = Math.max(
    0,
    PROJECTS.findIndex((p) => p.slug === slug)
  );
  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div>
      {/* Project Hero & Metadata */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-10 md:pt-14 pb-20 md:pb-24 border-b border-light-outline-variant">
        <div
          className="mb-8 animate-hero-rise"
          style={{ animationDelay: '30ms' }}
        >
          <button
            type="button"
            onClick={() => onNavigate({ page: 'work' })}
            className="group/back inline-flex items-center gap-2 font-label text-label-lg text-light-on-surface hover:text-light-secondary transition-colors duration-150 cursor-pointer"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover/back:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to Work</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span
              className="font-label text-label-sm text-light-secondary animate-hero-rise"
              style={{ animationDelay: '80ms' }}
            >
              {project.categoryLabel} · {project.year}
            </span>
            <h1
              className="font-display text-display-xl text-light-on-surface text-balance animate-hero-rise"
              style={{ animationDelay: '140ms' }}
            >
              {project.title}
            </h1>
          </div>
          <div
            className="lg:col-span-4 flex flex-col gap-4 animate-hero-rise"
            style={{ animationDelay: '200ms' }}
          >
            <p className="font-body text-body-lg text-light-on-surface-variant">
              {project.summary}
            </p>
          </div>
        </div>

        {/* Hero Frame with interactive Lightbox & optional Play preview */}
        <div
          className="relative aspect-video w-full bg-light-surface-container overflow-hidden border border-light-outline-variant mb-10 group animate-hero-frame"
          style={{ animationDelay: '240ms' }}
        >
          <StudioImage
            src={project.image}
            alt={project.imageAlt}
            zoomedCrop={project.zoomedCrop}
            label={project.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#062840]/85 via-[#062840]/35 to-transparent p-5 md:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {project.isFilm && (
                <button
                  type="button"
                  onClick={() => onOpenShowreel(project.slug)}
                  className="inline-flex items-center gap-2 bg-light-secondary text-white hover:bg-[#D8EE5B] hover:text-[#062840] px-4 py-2 font-label text-label-sm transition-colors duration-150 cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  <span>Play Excerpt</span>
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    open: true,
                    image: project.image,
                    alt: project.imageAlt,
                    title: project.title,
                    caption: project.summary,
                    zoomedCrop: project.zoomedCrop,
                  })
                }
                className="inline-flex items-center gap-2 bg-[#062840]/70 text-white border border-white/35 hover:bg-white hover:text-[#062840] px-4 py-2 font-label text-label-sm transition-colors duration-150 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect Frame</span>
              </button>
            </div>
            {project.reelTimestamp && (
              <span className="font-mono text-xs text-[#D8EE5B] tabular-nums">
                Reel {project.reelTimestamp}
              </span>
            )}
          </div>
        </div>

        {/* 4-Column Credits Bar */}
        <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t-2 border-light-primary/20">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Format
            </span>
            <span className="font-title text-title-md text-light-on-surface tabular-nums">
              {project.format}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Role
            </span>
            <span className="font-title text-title-md text-light-on-surface">
              {project.role}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Markets
            </span>
            <span className="font-title text-title-md text-light-on-surface">
              {project.location}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Deliverables
            </span>
            <span className="font-title text-title-md text-light-on-surface">
              {project.deliverables}
            </span>
          </div>
        </Reveal>
      </section>

      {/* Creative Process & Treatment */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          <Reveal className="lg:col-span-4 flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary">
              01. Approach
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              {project.processTitle}
            </h2>
          </Reveal>

          <div className="lg:col-span-8 flex flex-col gap-8">
            <Reveal delay={70}>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
                {project.processBody}
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <Reveal delay={130} className="h-full">
                <div className="h-full bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col gap-2">
                  <span className="font-label text-label-sm text-light-secondary">
                    Pre-Production &amp; Strategy
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {project.preProduction}
                  </p>
                </div>
              </Reveal>
              <Reveal delay={200} className="h-full">
                <div className="h-full bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col gap-2">
                  <span className="font-label text-label-sm text-light-secondary">
                    Rollout &amp; Delivery
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {project.postDelivery}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Behind the Scenes & Production Stills */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 border-b border-light-outline-variant">
        <Reveal className="flex flex-col gap-2 mb-8">
          <span className="font-label text-label-sm text-light-secondary">
            02. Production Notes
          </span>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Behind the campaign
          </h2>
        </Reveal>

        <Reveal variant="scale" delay={80}>
          <button
            type="button"
            onClick={() =>
              setLightbox({
                open: true,
                image: project.stillImage,
                alt: project.stillAlt,
                title: `${project.shortTitle} — Production Still`,
                caption: project.stillCaption,
                zoomedCrop: project.stillZoomedCrop,
              })
            }
            className="group block w-full text-left cursor-pointer"
          >
            <div className="aspect-video w-full bg-light-surface-container overflow-hidden border border-light-outline-variant">
              <StudioImage
                src={project.stillImage}
                alt={project.stillAlt}
                zoomedCrop={project.stillZoomedCrop}
                label={`${project.shortTitle} Production Still`}
                className="w-full h-full object-cover group-hover:scale-[1.025] transition-transform duration-700 ease-out"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-light-on-surface-variant">
              <span className="font-body text-body-md">{project.stillCaption}</span>
              <span className="inline-flex items-center gap-1.5 font-label text-label-sm group-hover:text-light-secondary transition-colors duration-150">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Fullscreen</span>
              </span>
            </div>
          </button>
        </Reveal>
      </section>

      {/* Next Project Navigation */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <Reveal variant="scale">
          <div className="bg-light-surface-container-low border border-light-outline-variant border-l-4 border-l-[#0B3F63] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-secondary">
                Next Concept Study
              </span>
              <h3 className="font-headline text-headline-lg text-light-on-surface">
                {nextProject.title}
              </h3>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'project', slug: nextProject.slug })}
                className="group/next inline-flex items-center gap-2 bg-light-primary text-light-on-primary hover:bg-light-secondary px-6 py-3.5 font-label text-label-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
              >
                <span>View Study</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover/next:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'work' })}
                className="inline-flex items-center gap-2 border border-light-outline-variant text-light-on-surface hover:border-light-primary px-6 py-3.5 font-label text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Explore All Work</span>
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      <LightboxModal
        open={lightbox.open}
        onClose={() => setLightbox((prev) => ({ ...prev, open: false }))}
        image={lightbox.image}
        alt={lightbox.alt}
        title={lightbox.title}
        caption={lightbox.caption}
        zoomedCrop={lightbox.zoomedCrop}
      />
    </div>
  );
}
