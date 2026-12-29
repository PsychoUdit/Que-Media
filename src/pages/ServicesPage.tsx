import { ArrowRight } from 'lucide-react';
import { SERVICES, type RoutePath } from '../data/studio';
import { Reveal } from '../components/Reveal';

interface ServicesPageProps {
  onNavigate: (next: RoutePath) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-14 md:pt-16 pb-20 md:pb-24 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span
              className="font-label text-label-sm text-light-secondary animate-hero-rise"
              style={{ animationDelay: '40ms' }}
            >
              Our Services
            </span>
            <h1
              className="font-display text-display-xl text-light-on-surface text-balance animate-hero-rise"
              style={{ animationDelay: '120ms' }}
            >
              Strategy, production, and culture built for scale and care.
            </h1>
          </div>
          <div
            className="lg:col-span-4 animate-hero-rise"
            style={{ animationDelay: '200ms' }}
          >
            <p className="font-body text-body-lg text-light-on-surface-variant">
              From influencer partnerships and social amplification to The Content Lab and talent management—built with depth over scale across India.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Service Matrix */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 border-b border-light-outline-variant">
        <div className="flex flex-col divide-y divide-light-outline-variant">
          {SERVICES.map((service, idx) => (
            <Reveal
              key={service.index}
              delay={idx * 60}
              className="group relative py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-4 flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-secondary tabular-nums">
                  {service.index}. {service.discipline}
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-200">
                  {service.title}
                </h2>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-5">
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  {service.description}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'contact', preselectedScope: service.scopeOption })
                  }
                  className="group/link self-start inline-flex items-center gap-2 font-label text-label-sm text-light-on-surface hover:text-light-secondary transition-colors duration-150 cursor-pointer"
                >
                  <span>Enquire about {service.scopeOption}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <span className="font-label text-label-sm text-light-on-surface">
                  Capabilities
                </span>
                <ul className="font-body text-body-md text-light-on-surface-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-6 gap-y-2 border-t-2 border-light-primary/20 pt-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <Reveal variant="scale">
          <div className="bg-light-primary-container text-light-on-primary-container p-8 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border-t-4 border-[#F52679]">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="font-label text-label-sm text-[#D8EE5B]">
                Project Scoping · Pan-India
              </span>
              <h2 className="font-display text-display-lg text-white text-balance">
                Need a tailored creator or content lab brief?
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: 'contact' })}
              className="group/cta inline-flex items-center gap-2.5 bg-light-secondary text-light-on-secondary hover:bg-[#D8EE5B] hover:text-[#062840] px-8 py-4 rounded-none font-label text-label-lg transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
            >
              <span>Request a Proposal</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
