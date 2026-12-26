import { useState } from 'react';
import { ArrowLeft, ArrowRight, Maximize2, Play } from 'lucide-react';
import { PROJECTS, type RoutePath } from '../data/studio';
import { StudioImage } from '../components/StudioImage';
import { LightboxModal } from '../components/LightboxModal';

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
    <div className="animate-fade-in">
      {/* Project Hero & Metadata */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-10 md:pt-14 pb-20 md:pb-24 border-b border-light-outline-variant">
        <div className="mb-8">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'work' })}
            className="inline-flex items-center gap-2 font-label text-label-lg text-light-on-surface hover:text-light-secondary transition-colors duration-150 cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Work</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-label text-label-sm text-light-secondary">
              {project.categoryLabel} · {project.year}
            </span>
            <h1 className="font-display text-display-xl text-light-on-surface text-balance">
              {project.title}
            </h1>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-4">
            <p className="font-body text-body-lg text-light-on-surface-variant">
              {project.summary}
            </p>
          </div>
        </div>

        {/* Hero Frame with interactive Lightbox & optional Play preview */}
        <div className="relative aspect-video w-full bg-light-surface-container overflow-hidden border border-light-outline-variant mb-10 group">
          <StudioImage
            src={project.image}
            alt={project.imageAlt}
            zoomedCrop={project.zoomedCrop}
            label={project.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-5 md:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {project.isFilm && (
                <button
                  type="button"
                  onClick={() => onOpenShowreel(project.slug)}
                  className="inline-flex items-center gap-2 bg-light-secondary text-white hover:bg-white hover:text-light-on-surface px-4 py-2 font-label text-label-sm transition-colors duration-150 cursor-pointer"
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
                className="inline-flex items-center gap-2 bg-black/55 text-white border border-white/35 hover:bg-white hover:text-light-on-surface px-4 py-2 font-label text-label-sm transition-colors duration-150 cursor-pointer"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect Frame</span>
              </button>
            </div>
            {project.reelTimestamp && (
              <span className="font-mono text-xs text-white/90 tabular-nums">
                Reel {project.reelTimestamp}
              </span>
            )}
          </div>
        </div>

        {/* 4-Column Credits Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-light-outline-variant">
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
              Location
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
        </div>
      </section>

      {/* Creative Process & Treatment */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          <div className="lg:col-span-4 flex flex-col gap-2">
            <span className="font-label text-label-sm text-light-secondary">
              01. Creative Process
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
              {project.processTitle}
            </h2>
          </div>

          <div className="lg:col-span-8 flex flex-col gap-8">
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
              {project.processBody}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <div className="bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-secondary">
                  Pre-Production
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {project.preProduction}
                </p>
              </div>
              <div className="bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-secondary">
                  Post &amp; Delivery
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {project.postDelivery}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Behind the Scenes & Production Stills */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24 border-b border-light-outline-variant">
        <div className="flex flex-col gap-2 mb-8">
          <span className="font-label text-label-sm text-light-secondary">
            02. Production Stills
          </span>
          <h2 className="font-headline text-headline-md text-light-on-surface">
            On-set framing &amp; camera unit
          </h2>
        </div>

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
              className="w-full h-full object-cover group-hover:scale-[1.015] transition-transform duration-300"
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
      </section>

      {/* Next Project Navigation */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <div className="bg-light-surface-container-low border border-light-outline-variant p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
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
              className="inline-flex items-center gap-2 bg-light-primary text-light-on-primary hover:bg-light-secondary px-6 py-3.5 font-label text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <span>View Study</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
