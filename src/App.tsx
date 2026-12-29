import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ShowreelModal } from './components/ShowreelModal';
import { type RoutePath } from './data/studio';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectDetailsPage } from './pages/ProjectDetailsPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';

function parseHash(hash: string): RoutePath {
  const cleaned = hash.replace(/^#\/?/, '').split('?')[0];
  if (!cleaned) return { page: 'home' };
  if (cleaned === 'work') return { page: 'work' };
  if (cleaned === 'services') return { page: 'services' };
  if (cleaned === 'about') return { page: 'about' };
  if (cleaned === 'contact') return { page: 'contact' };
  if (cleaned.startsWith('work/')) {
    const slug = cleaned.slice(5);
    if (slug) return { page: 'project', slug };
  }
  return { page: 'home' };
}

function routeToHash(route: RoutePath): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'work':
      return '#/work';
    case 'services':
      return '#/services';
    case 'about':
      return '#/about';
    case 'contact':
      return '#/contact';
    case 'project':
      return `#/work/${route.slug}`;
  }
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() =>
    typeof window !== 'undefined' ? parseHash(window.location.hash) : { page: 'home' }
  );
  const [showreelState, setShowreelState] = useState<{
    open: boolean;
    slug?: string;
  }>({ open: false });

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((next: RoutePath) => {
    setRoute(next);
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openShowreel = useCallback((slug?: string) => {
    setShowreelState({ open: true, slug });
  }, []);

  const closeShowreel = useCallback(() => {
    setShowreelState({ open: false });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <ScrollProgressBar resetKey={routeToHash(route)} />
      <Header route={route} onNavigate={navigate} />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage onNavigate={navigate} onOpenShowreel={openShowreel} />
        )}
        {route.page === 'work' && <WorkPage onNavigate={navigate} />}
        {route.page === 'project' && (
          <ProjectDetailsPage
            slug={route.slug}
            onNavigate={navigate}
            onOpenShowreel={openShowreel}
          />
        )}
        {route.page === 'services' && <ServicesPage onNavigate={navigate} />}
        {route.page === 'about' && <AboutPage />}
        {route.page === 'contact' && (
          <ContactPage preselectedScope={route.preselectedScope} />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <ShowreelModal
        open={showreelState.open}
        initialSlug={showreelState.slug}
        onClose={closeShowreel}
        onNavigate={navigate}
      />
    </div>
  );
}
