import { ArrowRight } from 'lucide-react';
import { SERVICES, type RoutePath } from '../data/studio';

interface ServicesPageProps {
  onNavigate: (next: RoutePath) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-14 md:pt-16 pb-20 md:pb-24 border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <span className="font-label text-label-sm text-light-secondary">
              Our Services
            </span>
            <h1 className="font-display text-display-xl text-light-on-surface text-balance">
              Production built around culture, craft, and longevity.
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="font-body text-body-lg text-light-on-surface-variant">
              From influencer partnerships and social amplification to The Content Lab and talent management—built with depth over scale.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Service Matrix */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 border-b border-light-outline-variant">
        <div className="flex flex-col divide-y divide-light-outline-variant">
          {SERVICES.map((service) => (
            <article
              key={service.index}
              className="py-14 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-4 flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-secondary tabular-nums">
                  {service.index}. {service.discipline}
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface">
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
                  className="self-start inline-flex items-center gap-2 font-label text-label-sm text-light-on-surface hover:text-light-secondary transition-colors duration-150 cursor-pointer"
                >
                  <span>Enquire about {service.scopeOption}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <span className="font-label text-label-sm text-light-on-surface">
                  Capabilities
                </span>
                <ul className="font-body text-body-md text-light-on-surface-variant grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-x-6 gap-y-2 border-t border-light-outline-variant pt-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="leading-snug">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-24">
        <div className="bg-light-primary-container text-light-on-primary-container p-8 md:p-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-xl">
            <span className="font-label text-label-sm text-[#FFB4A7]">
              Project Scoping
            </span>
            <h2 className="font-display text-display-lg text-white text-balance">
              Need a tailored production or rebrand scope?
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'contact' })}
            className="inline-flex items-center gap-2.5 bg-light-secondary text-light-on-secondary hover:bg-light-surface hover:text-light-on-surface px-8 py-4 rounded-none font-label text-label-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            <span>Request a Proposal</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
