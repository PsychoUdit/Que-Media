import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { RoutePath } from '../data/studio';

interface HeaderProps {
  route: RoutePath;
  onNavigate: (next: RoutePath) => void;
}

const NAV_ITEMS: { label: string; page: 'work' | 'services' | 'about' | 'contact' }[] = [
  { label: 'Work', page: 'work' },
  { label: 'Services', page: 'services' },
  { label: 'About', page: 'about' },
  { label: 'Contact', page: 'contact' },
];

export function Header({ route, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const activePage = route.page === 'project' ? 'work' : route.page;

  const handleNav = (next: RoutePath) => {
    setMenuOpen(false);
    onNavigate(next);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Icon */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNav({ page: 'home' });
          }}
          aria-label="QAE Media — Home"
          className="inline-flex items-center shrink-0 hover:opacity-85 transition-opacity duration-150"
        >
          <img
            src="/qae-media-logo.svg"
            alt="QAE Media"
            className="h-14 w-14 object-contain shrink-0"
          />
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.page;
            return (
              <a
                key={item.page}
                href={`#/${item.page}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav({ page: item.page });
                }}
                className={`relative font-label text-label-lg py-1 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-light-secondary after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-light-secondary'
                    : 'text-light-on-surface hover:text-light-secondary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (+ mobile menu trigger) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav({ page: 'contact' })}
            className="hidden sm:inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary active:bg-light-primary-container px-5 py-2.5 rounded-none font-label text-label-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start a Project
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-light-outline-variant text-light-on-surface hover:border-light-primary transition-colors duration-150 cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-light-outline-variant bg-light-surface px-6 py-5 animate-fade-in">
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-light-outline-variant">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.page;
              return (
                <a
                  key={item.page}
                  href={`#/${item.page}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav({ page: item.page });
                  }}
                  className={`py-3.5 min-h-[44px] flex items-center justify-between font-label text-label-lg ${
                    isActive ? 'text-light-secondary' : 'text-light-on-surface'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-light-on-surface-variant">
                    {isActive ? 'Active' : ''}
                  </span>
                </a>
              );
            })}
          </nav>
          <button
            type="button"
            onClick={() => handleNav({ page: 'contact' })}
            className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center bg-light-primary text-light-on-primary hover:bg-light-secondary px-5 py-3 rounded-none font-label text-label-lg transition-colors duration-150 cursor-pointer"
          >
            Start a Project
          </button>
        </div>
      )}
    </header>
  );
}
