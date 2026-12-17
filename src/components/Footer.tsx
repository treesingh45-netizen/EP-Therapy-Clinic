import { Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO, CLINIC_POLICIES } from '../data/clinicData';
import { CLINIC_ROUTES } from '../utils/clinicLogic';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
  onOpenPolicy: (policyId: string) => void;
  onOpenBooking: () => void;
}

export function Footer({ onNavigate, onOpenPolicy, onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[#101B2D] text-slate-300 border-t border-slate-800">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block rounded-xl bg-white px-4 py-2.5 shadow-sm"
              aria-label="EP Therapy Clinic Home"
            >
              <img
                src={CLINIC_INFO.logoSrc}
                alt="EP Therapy Clinic – Elite Performance Therapy"
                className="h-9 w-auto object-contain sm:h-10"
              />
            </a>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              EP Therapy Clinic – Elite Performance Therapy provides focused, one-to-one manual
              and sports therapy in Ashton-on-Ribble, Preston. {CLINIC_INFO.tagline}
            </p>
            <div className="space-y-2.5 text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#5486C6]" aria-hidden="true" />
                <span>{CLINIC_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#5486C6]" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {CLINIC_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#5486C6]" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.emailHref}
                  className="hover:text-white transition-colors break-all sm:break-normal"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>
            </div>
            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#224EA2] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#5486C6] sm:w-auto cursor-pointer"
              >
                BOOK AN APPOINTMENT
              </button>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Clinic Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CLINIC_ROUTES.map((route) => (
                <li key={route.id}>
                  <a
                    href={route.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(route.path);
                    }}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {route.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">
              Clinic Policies &amp; Governance (Draft for Owner Review)
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2">
              {CLINIC_POLICIES.map((policy) => (
                <li key={policy.id}>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy(policy.id)}
                    className="text-left text-slate-300 transition-colors hover:text-white cursor-pointer"
                  >
                    {policy.title}
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-slate-400">
              All policy statements are prepared as structured drafts for clinic owner review and
              approval prior to final clinical publication.
            </p>

            <div className="mt-6 border-t border-slate-800/90 pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5486C6]">
                Connect with EP Therapy Clinic &middot; {CLINIC_INFO.socialHandle}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={CLINIC_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="EP Therapy Clinic on Facebook (@eptherapyclinic)"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-700 bg-white/5 px-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#5486C6] hover:bg-[#224EA2] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5486C6]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2v2.2H7.7V14h2.7v8h3.1z" />
                  </svg>
                  <span>Facebook</span>
                </a>

                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="EP Therapy Clinic on Instagram (@eptherapyclinic)"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-700 bg-white/5 px-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#5486C6] hover:bg-[#224EA2] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5486C6]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Instagram</span>
                </a>

                <a
                  href={CLINIC_INFO.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="EP Therapy Clinic on Twitter (@eptherapyclinic)"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-700 bg-white/5 px-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#5486C6] hover:bg-[#224EA2] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5486C6]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 shrink-0"
                    aria-hidden="true"
                  >
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 0 0 1.88-2.38 8.59 8.59 0 0 1-2.72 1.04 4.28 4.28 0 0 0-7.29 3.9A12.14 12.14 0 0 1 3.1 4.79a4.28 4.28 0 0 0 1.32 5.71 4.24 4.24 0 0 1-1.94-.54v.05a4.28 4.28 0 0 0 3.43 4.2 4.3 4.3 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.97A8.59 8.59 0 0 1 2 19.54 12.11 12.11 0 0 0 8.56 21.5c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 22.46 6z" />
                  </svg>
                  <span>Twitter</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-slate-800 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {CLINIC_INFO.fullName}. All rights reserved.
          </p>
          <p>{CLINIC_INFO.domain} &middot; Preston, United Kingdom</p>
        </div>
      </div>
    </footer>
  );
}
