import { useMemo } from 'react';
import {
  PROJECTS,
  STUDIO_IMAGES,
  type RoutePath,
} from '../data/studio';
import { FlowGallery, type FlowGalleryItem } from '../components/FlowGallery';

interface WorkPageProps {
  onNavigate: (next: RoutePath) => void;
}

export function WorkPage({ onNavigate }: WorkPageProps) {
  const galleryItems: (FlowGalleryItem & { target: RoutePath })[] = useMemo(() => {
    const projectTiles: (FlowGalleryItem & { target: RoutePath })[] = PROJECTS.map(
      (project) => ({
        src: project.image,
        title: project.shortTitle,
        subtitle: `${project.categoryLabel.replace('Concept Study · ', '')} · ${project.metaRight}`,
        positionY: project.slug === 'solstice' ? 0.28 : 0.5,
        zoomedCrop: project.zoomedCrop,
        target: { page: 'project', slug: project.slug },
      })
    );

    projectTiles.push(
      {
        src: STUDIO_IMAGES.heroShowreel,
        title: 'Camera Unit',
        subtitle: 'Showreel · Behind the Frame',
        positionY: 0.42,
        target: { page: 'project', slug: 'solstice' },
      },
      {
        src: STUDIO_IMAGES.aboutTeam,
        title: 'Studio Table',
        subtitle: 'QAE Media · London',
        positionY: 0.4,
        target: { page: 'about' },
      }
    );

    return projectTiles;
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-14 md:pt-16 pb-10 border-b border-light-outline-variant">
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
      </section>

      {/* Interactive Drifting Flow Gallery Wall */}
      <section className="w-full bg-light-surface">
        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 pb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="font-label text-label-sm text-light-secondary">
            Motion Archive
          </span>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Move across to ripple · Pause on a frame to lift into focus
          </span>
        </div>

        <div className="relative w-full h-[540px] md:h-[680px]">
          <FlowGallery
            items={galleryItems}
            tileWidth={240}
            gap={14}
            borderRadius={0}
            curvature={0.85}
            speed={13}
            opacity={0.96}
            fade={0.14}
            smudge={1.0}
            brushSize={96}
            hoverDelay={340}
            lift={52}
            grayscale={false}
            dark={false}
            onItemSelect={(_, idx) => {
              const target = galleryItems[idx]?.target;
              if (target) onNavigate(target);
            }}
          />
        </div>
      </section>
    </div>
  );
}
