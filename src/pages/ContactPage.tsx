import { Clock, ExternalLink, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import {
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
} from '../utils/clinicLogic';
import { BookingForm } from '../components/BookingForm';
import { PoliciesSection } from '../components/PoliciesSection';

interface ContactPageProps {
  defaultTreatment?: string;
  activePolicyId: string | null;
  onTogglePolicy: (policyId: string) => void;
}

export function ContactPage({
  defaultTreatment,
  activePolicyId,
  onTogglePolicy,
}: ContactPageProps) {
  const mapEmbedUrl = getGoogleMapsEmbedUrl(CLINIC_INFO.address);
  const mapDirectionsUrl = getGoogleMapsDirectionsUrl(CLINIC_INFO.address);

  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[#101B2D] py-12 text-white sm:py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#5486C6]">
              Preston Clinic Enquiries &amp; Appointments
            </p>
            <h1 className="mt-3 font-display text-[28px] font-extrabold leading-[1.16] tracking-tight sm:text-4xl lg:text-5xl headline-balance">
              Contact &amp; Book an Appointment
            </h1>
            <p className="mt-4 text-[15px] leading-[1.65] sm:text-base sm:leading-relaxed text-slate-300">
              Request an appointment with Mohsin at EP Therapy Clinic in Ashton-on-Ribble, Preston.
              Select your preferred treatment, date, and time below—our clinic will confirm
              availability directly before finalising your booking.
            </p>
          </div>
        </div>
      </section>

      {/* Main Contact + Booking Grid */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12">
            {/* Left Column: Clinic Information & Map */}
            <div className="space-y-6 sm:space-y-8 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-[#F3F6FA] p-5 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#224EA2]">
                  Clinic Details
                </p>
                <h2 className="mt-2 font-display text-[22px] font-bold leading-[1.2] text-[#101B2D] sm:text-2xl">
                  {CLINIC_INFO.fullName}
                </h2>
                <div className="mt-4 flex items-center gap-3.5 rounded-xl border border-slate-200/80 bg-white p-3">
                  <img
                    src={CLINIC_INFO.specialistPhoto}
                    alt="Mohsin, Lead Specialist at EP Therapy Clinic"
                    className="h-12 w-12 shrink-0 rounded-full object-cover object-top border border-[#224EA2]/25"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#224EA2]">
                      Lead Specialist
                    </p>
                    <p className="font-display text-sm font-bold text-[#101B2D]">
                      {CLINIC_INFO.specialist}
                    </p>
                  </div>
                </div>

                <dl className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#224EA2]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Clinic Address
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#101B2D]">{CLINIC_INFO.address}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#224EA2]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Telephone
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={CLINIC_INFO.phoneHref}
                          className="font-semibold text-[#101B2D] hover:text-[#224EA2] tabular-nums"
                        >
                          {CLINIC_INFO.phone}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#224EA2]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Email Address
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={CLINIC_INFO.emailHref}
                          className="font-semibold text-[#101B2D] hover:text-[#224EA2] break-all sm:break-normal"
                        >
                          {CLINIC_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#224EA2]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Appointment Scheduling
                      </dt>
                      <dd className="mt-0.5 text-slate-600">
                        By confirmed appointment across morning, afternoon, and evening slots.
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 rounded-xl border border-[#224EA2]/20 bg-white p-4">
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#224EA2]"
                      aria-hidden="true"
                    />
                    <p className="text-xs leading-relaxed text-slate-600">
                      <strong className="text-[#101B2D]">Booking Confirmation Notice:</strong>{' '}
                      Submitting an online enquiry sends a request to the clinic. Your appointment
                      date and time remain provisional until confirmed directly by EP Therapy
                      Clinic.
                    </p>
                  </div>
                </div>
              </div>

              {/* Google Maps Location */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F3F6FA]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-5">
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#101B2D]">
                      Find Us in Ashton-on-Ribble, Preston
                    </h3>
                    <p className="text-xs text-slate-500">Postcode: PR2 2DP</p>
                  </div>
                  <a
                    href={mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#224EA2] hover:text-[#193b7d]"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
                <div className="aspect-[16/10] w-full bg-slate-200">
                  <iframe
                    title="Google Map showing EP Therapy Clinic at 14 Heatherfield Place, Preston PR2 2DP"
                    src={mapEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Working Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#224EA2]">
                  Online Appointment Request
                </p>
                <h2 className="mt-1.5 font-display text-[23px] font-bold leading-[1.2] text-[#101B2D] sm:text-3xl">
                  Request an Appointment
                </h2>
                <p className="mt-2 mb-7 text-sm leading-relaxed text-slate-600">
                  Complete the fields below to request your preferred modality and time window. Fields
                  marked with an asterisk (*) are required.
                </p>

                <BookingForm defaultTreatment={defaultTreatment} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Draft Clinic Policies */}
      <PoliciesSection activePolicyId={activePolicyId} onTogglePolicy={onTogglePolicy} />
    </div>
  );
}
