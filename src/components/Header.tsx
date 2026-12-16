import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { CLINIC_ROUTES, type PageId } from '../utils/clinicLogic';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (path: string) => void;
  onOpenBooking: (defaultTreatment?: string) => void;
}

export function Header({ currentPage, onNavigate, onOpenBooking }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeRoute = CLINIC_ROUTES.find((r) => r.id === currentPage);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:h-[74px] lg:px-8">
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex shrink-0 items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224EA2] rounded-md"
          aria-label="EP Therapy Clinic Home"
        >
          <img
            src={CLINIC_INFO.logoSrc}
            alt="EP Therapy Clinic – Elite Performance Therapy"
            className="h-10 w-auto object-contain sm:h-11"
          />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-[#101B2D]"
        >
          {CLINIC_ROUTES.map((route) => {
            const isActive = route.id === currentPage;
            return (
              <a
                key={route.id}
                href={route.path}
                onClick={(e) => handleLinkClick(e, route.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#224EA2] ${
                  isActive
                    ? 'font-semibold text-[#224EA2]'
                    : 'text-slate-700 hover:text-[#224EA2]'
                }`}
              >
                {route.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#224EA2]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenBooking(activeRoute?.defaultTreatment)}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-[#224EA2] px-4 py-2.5 text-xs font-semibold tracking-wide text-white shadow-xs transition-colors duration-150 hover:bg-[#193b7d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224EA2] cursor-pointer"
          >
            BOOK AN APPOINTMENT
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-[#101B2D] transition-colors hover:bg-[#F3F6FA] xl:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white xl:hidden">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
          >
            {CLINIC_ROUTES.map((route) => {
              const isActive = route.id === currentPage;
              return (
                <a
                  key={route.id}
                  href={route.path}
                  onClick={(e) => handleLinkClick(e, route.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F3F6FA] font-semibold text-[#224EA2]'
                      : 'text-[#101B2D] hover:bg-[#F3F6FA]'
                  }`}
                >
                  {route.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenBooking(activeRoute?.defaultTreatment);
              }}
              className="mt-3 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#224EA2] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#193b7d] cursor-pointer"
            >
              BOOK AN APPOINTMENT
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
