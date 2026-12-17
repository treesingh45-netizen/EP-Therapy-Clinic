import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck } from 'lucide-react';
import {
  CLINIC_INFO,
  HOME_FAQS,
  TREATMENTS_OVERVIEW,
  TREATMENT_BENEFITS,
  WHY_CHOOSE_ITEMS,
} from '../data/clinicData';
import { ClinicImage } from '../components/ClinicImage';
import { FaqAccordion } from '../components/FaqAccordion';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenBooking: (defaultTreatment?: string) => void;
}

export function HomePage({ onNavigate, onOpenBooking }: HomePageProps) {
  return (
    <div>
      {/* 1. Full-Width Centered Hero Section */}
      <section className="relative flex min-h-[540px] items-center justify-center overflow-hidden bg-[#080B12] py-14 text-white sm:min-h-[640px] sm:py-20 lg:min-h-[700px] lg:py-24">
        <img
          src="/images/woman-stretch.jpg"
          alt="Athlete performing lower limb mobility stretching in a bright clinical studio"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#080B12]/80 via-[#101B2D]/75 to-[#080B12]/90"
        />

        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.13em] text-[#8AB4E8] sm:text-xs sm:tracking-[0.2em]">
            <span className="inline-block">EP Therapy Clinic</span>
            <span className="mx-1.5 text-[#5486C6]" aria-hidden="true">
              &middot;
            </span>
            <span className="inline-block">Ashton-on-Ribble, Preston</span>
          </p>
          <h1 className="mt-3.5 font-display text-[clamp(1.9rem,7.8vw,3.75rem)] font-extrabold leading-[1.12] tracking-tight text-white headline-balance">
            <span className="inline-block">Move Better.</span>{' '}
            <span className="inline-block">Perform Better.</span>{' '}
            <span className="inline-block">Live Better.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[35ch] text-[15px] leading-[1.65] text-slate-200 sm:mt-6 sm:max-w-2xl sm:text-lg">
            Elite Performance Therapy in Preston offering dedicated Cupping Therapy, Graston Soft
            Tissue Mobilisation, Injury Manipulation, and Sports Massage tailored to your body and
            activity goals.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:mt-9 sm:flex-row sm:gap-4">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex min-h-[48px] w-full max-w-[260px] items-center justify-center whitespace-nowrap rounded-lg bg-[#224EA2] px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-lg transition-colors duration-150 hover:bg-[#5486C6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto sm:max-w-none sm:px-7 sm:py-3.5 cursor-pointer"
            >
              BOOK AN APPOINTMENT
            </button>
            <a
              href="#treatments-overview"
              className="inline-flex min-h-[48px] w-full max-w-[260px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors duration-150 hover:bg-white/20 sm:w-auto sm:max-w-none sm:py-3.5"
            >
              <span>Explore Treatments</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-y-2 text-xs text-slate-300 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-x-6">
            <span className="text-center leading-relaxed">
              <MapPin
                className="mr-1.5 inline-block h-3.5 w-3.5 -translate-y-[1px] text-[#5486C6]"
                aria-hidden="true"
              />
              <span className="whitespace-nowrap">14 Heatherfield Place,</span>{' '}
              <span className="whitespace-nowrap">Ashton-on-Ribble, Preston&nbsp;PR2&nbsp;2DP</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-slate-500">
              &middot;
            </span>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 shrink-0 text-[#5486C6]" aria-hidden="true" />
              <span>{CLINIC_INFO.phone}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. Clinic Introduction */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
                Welcome to EP Therapy Clinic
              </p>
              <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold tracking-tight text-[#101B2D] sm:text-3xl lg:text-4xl headline-balance">
                Personalised Sports &amp; Manual Therapy in Preston
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:mt-5 sm:text-base">
                Whether you are managing recurring muscular tightness from training, working through
                restricted shoulder or lower-back movement, or looking to support your recovery
                between competitive events, EP Therapy Clinic offers focused, unhurried care built
                around careful assessment.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:text-base">
                Led by Mohsin at our private clinic in Ashton-on-Ribble, every session combines
                clear communication, respectful clinical hygiene, and evidence-informed hands-on
                techniques designed to help you move with greater confidence.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#101B2D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#224EA2] sm:w-auto cursor-pointer"
                >
                  <span>About the Clinic</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#101B2D] transition-colors hover:border-[#224EA2] hover:text-[#224EA2] sm:w-auto cursor-pointer"
                >
                  <span>Contact &amp; Directions</span>
                </button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ClinicImage
                src="/images/stocksnap-doctor-consult.jpg"
                alt="One-to-one clinical consultation before manual therapy assessment"
                containerClassName="h-full rounded-2xl border border-slate-200 shadow-sm"
                aspectClassName="aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                fallbackTitle="Personalised Clinical Consultation"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Overview of All Four Treatments */}
      <section id="treatments-overview" className="py-12 sm:py-16 md:py-24 bg-[#F3F6FA]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
              Core Clinical Services
            </p>
            <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold tracking-tight text-[#101B2D] sm:text-3xl lg:text-4xl headline-balance">
              Four Specialist Therapies Under One Roof
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
              Each treatment modality serves a distinct biomechanical purpose. Explore each service
              in detail or speak with Mohsin to arrange an initial assessment.
            </p>
          </div>

          <div className="mt-9 sm:mt-12 grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-2">
            {TREATMENTS_OVERVIEW.map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-shadow duration-200 hover:shadow-md"
              >
                <ClinicImage
                  src={item.image}
                  alt={item.imageAlt}
                  aspectClassName="aspect-[16/10]"
                  className="hover:scale-[1.02]"
                  fallbackTitle={item.title}
                />
                <div className="flex flex-1 flex-col p-5 sm:p-8">
                  <div className="flex flex-col gap-1 text-xs font-semibold text-[#5486C6] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                    <span>{item.number}. Treatment Modality</span>
                    <span className="text-[#224EA2] sm:text-[#5486C6]">{item.subtitle}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#101B2D] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:mt-3 sm:text-[15px]">
                    {item.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-[#101B2D]">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-center gap-2">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#224EA2]"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-col gap-2.5 pt-2 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate(item.path)}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#224EA2] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#193b7d] sm:min-h-[42px] sm:w-auto cursor-pointer"
                    >
                      <span>Explore {item.title}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const defaultTreatmentMap: Record<string, string> = {
                          'cupping-therapy': 'Cupping Therapy – Dry Cupping',
                          'graston-therapy': 'Graston Therapy',
                          'injury-manipulation': 'Injury Manipulation',
                          'sports-massage': 'Sports Massage – Maintenance',
                        };
                        onOpenBooking(defaultTreatmentMap[item.id] ?? item.title);
                      }}
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-[#101B2D] transition-colors hover:border-[#224EA2] hover:text-[#224EA2] sm:min-h-[42px] sm:w-auto cursor-pointer"
                    >
                      Book Session
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
                Our Clinical Standards
              </p>
              <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold tracking-tight text-[#101B2D] sm:text-3xl lg:text-4xl headline-balance">
                Why Clients Choose EP Therapy Clinic
              </h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-slate-600 sm:text-sm">
              Focused, unhurried appointments built around practical assessment rather than
              one-size-fits-all routines.
            </p>
          </div>

          <div className="mt-9 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((reason) => (
              <div
                key={reason.number}
                className="rounded-2xl border border-slate-200 bg-[#F3F6FA]/60 p-5 sm:p-7"
              >
                <span className="font-display text-sm font-bold text-[#224EA2]">
                  {reason.number}.
                </span>
                <h3 className="mt-2.5 font-display text-lg font-bold text-[#101B2D]">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Introduction to Mohsin */}
      <section className="py-12 sm:py-16 md:py-20 bg-[#101B2D] text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#080B12]/70 shadow-lg">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#080B12]">
                  <img
                    src={CLINIC_INFO.specialistPhoto}
                    alt="Mohsin, Lead Specialist at EP Therapy Clinic in Preston"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="border-t border-white/10 px-5 py-4 sm:px-6 sm:py-5">
                  <p className="font-display text-xl font-bold text-white">Mohsin</p>
                  <p className="mt-1 text-sm text-[#8AB4E8]">
                    Lead Specialist &middot; EP Therapy Clinic
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-300">
                    Verified qualification details can be added directly here upon clinic owner
                    approval.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#5486C6]">
                Practitioner Introduction
              </p>
              <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold tracking-tight text-white sm:text-3xl lg:text-4xl headline-balance">
                Dedicated Hands-On Care with Mohsin
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300 sm:mt-5 sm:text-base">
                At EP Therapy Clinic, every appointment is conducted personally by Mohsin. Rather
                than rushing clients through brief standard slots, consultations focus on listening
                carefully to how discomfort affects your training, work, or daily routine.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300 sm:text-base">
                Each technique—from Wet or Dry Cupping to Graston soft tissue work, Injury
                Manipulation, and Sports Massage—is explained clearly beforehand, with realistic
                guidance on what to expect during and after your visit.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#224EA2] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#5486C6] sm:w-auto cursor-pointer"
                >
                  <span>Read About Our Clinic &amp; Values</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg border border-white/25 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto cursor-pointer"
                >
                  Request a Consultation
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Treatment Benefits */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
              How Therapy Supports Recovery
            </p>
            <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold tracking-tight text-[#101B2D] sm:text-3xl lg:text-4xl headline-balance">
              Potential Benefits of Structured Soft Tissue &amp; Manual Care
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Individual response varies between clients. Our treatments aim to support comfort,
              mobility, and sustainable physical performance alongside responsible self-care.
            </p>
          </div>

          <div className="mt-9 sm:mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {TREATMENT_BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs"
              >
                <ShieldCheck className="h-5 w-5 text-[#224EA2]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#101B2D]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Home FAQs */}
      <FaqAccordion
        items={HOME_FAQS}
        heading="Common Questions About Visiting EP Therapy Clinic"
        subheading="Essential information on first consultations, booking confirmation, and clinic location in Preston."
      />

      {/* 8. Final Appointment CTA */}
      <section className="bg-[#224EA2] py-12 sm:py-16 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-blue-100">
              Ashton-on-Ribble &middot; Preston PR2 2DP
            </p>
            <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold tracking-tight sm:text-3xl lg:text-4xl headline-balance">
              Ready to Book Your Appointment?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-blue-50/90 sm:text-base">
              Submit your preferred treatment, date, and time window online, and our clinic team
              will contact you directly to confirm availability.
            </p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#224EA2] transition-colors hover:bg-slate-100 sm:w-auto cursor-pointer"
            >
              BOOK AN APPOINTMENT
            </button>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 tabular-nums sm:w-auto"
            >
              Call {CLINIC_INFO.phone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
