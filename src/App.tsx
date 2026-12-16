import { useCallback, useEffect, useState } from 'react';
import { resolveRouteFromPath } from './utils/clinicLogic';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CuppingPage } from './pages/CuppingPage';
import { GrastonPage } from './pages/GrastonPage';
import { InjuryManipulationPage } from './pages/InjuryManipulationPage';
import { SportsMassagePage } from './pages/SportsMassagePage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingDefaultTreatment, setBookingDefaultTreatment] = useState<string>('');
  const [activePolicyId, setActivePolicyId] = useState<string | null>('booking-confirmation');

  const activeRoute = resolveRouteFromPath(pathname);

  useEffect(() => {
    document.title = activeRoute.title;
  }, [activeRoute.title]);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((path: string, scrollTargetId?: string) => {
    const targetRoute = resolveRouteFromPath(path);
    if (window.location.pathname !== targetRoute.path) {
      window.history.pushState({}, '', targetRoute.path);
    }
    setPathname(targetRoute.path);

    if (scrollTargetId) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenBooking = useCallback((defaultTreatment?: string) => {
    setBookingDefaultTreatment(defaultTreatment || '');
    setBookingModalOpen(true);
  }, []);

  const handleOpenPolicy = useCallback(
    (policyId: string) => {
      setActivePolicyId(policyId);
      navigate('/contact', `policy-${policyId}`);
    },
    [navigate]
  );

  const handleTogglePolicy = useCallback((policyId: string) => {
    setActivePolicyId((prev) => (prev === policyId ? null : policyId));
  }, []);

  const renderPage = () => {
    switch (activeRoute.id) {
      case 'about':
        return <AboutPage onNavigate={navigate} onOpenBooking={handleOpenBooking} />;
      case 'cupping-therapy':
        return <CuppingPage onOpenBooking={handleOpenBooking} />;
      case 'graston-therapy':
        return <GrastonPage onOpenBooking={handleOpenBooking} />;
      case 'injury-manipulation':
        return <InjuryManipulationPage onOpenBooking={handleOpenBooking} />;
      case 'sports-massage':
        return <SportsMassagePage onOpenBooking={handleOpenBooking} />;
      case 'contact':
        return (
          <ContactPage
            defaultTreatment={bookingDefaultTreatment}
            activePolicyId={activePolicyId}
            onTogglePolicy={handleTogglePolicy}
          />
        );
      case 'home':
      default:
        return <HomePage onNavigate={navigate} onOpenBooking={handleOpenBooking} />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#080B12]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#224EA2] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header
        currentPage={activeRoute.id}
        onNavigate={navigate}
        onOpenBooking={handleOpenBooking}
      />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenPolicy={handleOpenPolicy}
        onOpenBooking={() => handleOpenBooking(activeRoute.defaultTreatment)}
      />

      <BookingModal
        open={bookingModalOpen}
        defaultTreatment={bookingDefaultTreatment}
        onClose={() => setBookingModalOpen(false)}
        onGoToContactPage={() => navigate('/contact')}
      />
    </div>
  );
}
