import { useEffect } from 'react';
import { ArrowRight, MapPin, Phone, X } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { BookingForm } from './BookingForm';

interface BookingModalProps {
  open: boolean;
  defaultTreatment?: string;
  onClose: () => void;
  onGoToContactPage: () => void;
}

export function BookingModal({
  open,
  defaultTreatment,
  onClose,
  onGoToContactPage,
}: BookingModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#080B12]/70 p-4 backdrop-blur-xs overflow-y-auto"
    >
      <div className="relative my-auto w-full max-w-2xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex items-start justify-between gap-4 bg-[#101B2D] px-6 py-5 text-white">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5486C6]">
              EP Therapy Clinic &middot; Preston PR2 2DP
            </p>
            <h2 id="booking-modal-title" className="mt-1 font-display text-xl font-bold">
              Book an Appointment
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              Submit your preferred treatment and time below. Availability is confirmed by the
              clinic.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking window"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[78vh] overflow-y-auto p-6">
          <BookingForm defaultTreatment={defaultTreatment} compact />

          <div className="mt-6 flex flex-col justify-between gap-3 border-t border-slate-200 pt-4 text-xs text-slate-600 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#224EA2]" aria-hidden="true" />
                <a href={CLINIC_INFO.phoneHref} className="font-medium hover:text-[#224EA2]">
                  {CLINIC_INFO.phone}
                </a>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#224EA2]" aria-hidden="true" />
                <span>{CLINIC_INFO.shortAddress}</span>
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoToContactPage();
              }}
              className="inline-flex items-center gap-1 font-semibold text-[#224EA2] hover:text-[#193b7d] cursor-pointer"
            >
              <span>Full Contact &amp; Map Page</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
