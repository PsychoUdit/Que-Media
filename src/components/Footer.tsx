import type { RoutePath } from '../data/studio';

interface FooterProps {
  onNavigate: (next: RoutePath) => void;
}

const FOOTER_LINKS: { label: string; page: 'work' | 'services' | 'about' | 'contact' }[] = [
  { label: 'Work', page: 'work' },
  { label: 'Services', page: 'services' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-light-surface border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'home' })}
            aria-label="QAE Media — Home"
            className="inline-flex items-center shrink-0 hover:opacity-85 transition-opacity duration-150 cursor-pointer"
          >
            <img
              src="/qae-media-logo.svg"
              alt="QAE Media"
              className="h-12 w-12 object-contain shrink-0"
            />
          </button>
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Mumbai · Delhi NCR · Pan-India
          </span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.page}
              href={`#/${link.page}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ page: link.page });
              }}
              className="font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-150 whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
            © 2026 QAE Media
          </span>
        </div>
      </div>
    </footer>
  );
}
