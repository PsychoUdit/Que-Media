import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECTS,
  formatProjectCountLabel,
  type ProjectCategory,
  type RoutePath,
} from '../data/studio';
import { StudioImage } from '../components/StudioImage';

interface WorkPageProps {
  onNavigate: (next: RoutePath) => void;
}

const ARCHIVE_FILTERS: { label: string; value: 'all' | ProjectCategory }[] = [
  { label: `All (${String(PROJECTS.length).padStart(2, '0')})`, value: 'all' },
  { label: 'Brand & Music Film', value: 'film' },
  { label: 'Photography', value: 'photography' },
  { label: 'Brand Identity', value: 'identity' },
];

export function WorkPage({ onNavigate }: WorkPageProps) {
  const [filter, setFilter] = useState<'all' | ProjectCategory>('all');

  const filtered =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="animate-fade-in">
      {/* Page Header & Filter Bar */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-14 md:pt-16 pb-8 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-label text-label-sm text-light-secondary">
              Archive · Conceptual Studies
            </span>
            <h1 className="font-display text-display-xl text-light-on-surface text-balance">
              Selected works across film, stills, and identity.
            </h1>
          </div>
          <div className="lg:col-span-4 flex flex-col lg:items-end">
            <p className="font-body text-body-md text-light-on-surface-variant lg:text-right max-w-sm">
              A curated index of commercial direction, architectural photography, and brand systems.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-6 border-t border-light-outline-variant">
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label="Filter portfolio by category"
          >
            {ARCHIVE_FILTERS.map((opt) => {
              const active = filter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(opt.value)}
                  className={`px-4 py-2 font-label text-label-sm border rounded-none transition-colors duration-150 whitespace-nowrap cursor-pointer tabular-nums ${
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
          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
            {formatProjectCountLabel(filtered.length)}
          </span>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {filtered.map((project) => (
            <a
              key={project.slug}
              href={`#/work/${project.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: 'project', slug: project.slug });
              }}
              className="group h-full flex flex-col bg-light-surface-container-lowest border border-light-outline-variant hover:border-light-primary transition-colors duration-150"
            >
              <div className="aspect-video w-full bg-light-surface-container overflow-hidden">
                <StudioImage
                  src={project.image}
                  alt={project.imageAlt}
                  zoomedCrop={project.zoomedCrop}
                  label={project.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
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
                  <h2 className="font-headline text-headline-md text-light-on-surface group-hover:text-light-secondary transition-colors duration-150">
                    {project.title}
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {project.shortSummary}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-light-outline-variant flex items-center justify-between gap-3">
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {project.creditsLine}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-light-on-surface group-hover:text-light-secondary transition-colors duration-150"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
