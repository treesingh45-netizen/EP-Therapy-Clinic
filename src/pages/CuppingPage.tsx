import { AlertTriangle, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { CUPPING_AFTERCARE, CUPPING_FAQS, CUPPING_TYPES } from '../data/clinicData';
import { ClinicImage } from '../components/ClinicImage';
import { FaqAccordion } from '../components/FaqAccordion';

interface CuppingPageProps {
  onOpenBooking: (defaultTreatment?: string) => void;
}

export function CuppingPage({ onOpenBooking }: CuppingPageProps) {
  return (
    <div>
      {/* Page Hero */}
      <section className="bg-[#101B2D] py-12 sm:py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#5486C6]">
                Specialist Decompression Therapy
              </p>
              <h1 className="mt-2.5 font-display text-[28px] leading-[1.16] font-extrabold tracking-tight sm:mt-3 sm:text-4xl lg:text-5xl headline-balance">
                Cupping Therapy in Preston
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300 sm:mt-5 sm:text-base">
                EP Therapy Clinic provides four distinct cupping approaches—Wet Cupping (Hijama),
                Dry Cupping, Glass Cupping, and Bamboo Cupping—performed in a calm, hygienic
                clinical setting tailored to your comfort and health screening.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Cupping Therapy – Dry Cupping')}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#224EA2] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5486C6] sm:w-auto cursor-pointer"
                >
                  BOOK CUPPING THERAPY
                </button>
                <a
                  href="#cupping-modalities"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
                >
                  <span>Compare All 4 Types</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ClinicImage
                src="/images/spa-wellness-cups.jpg"
                alt="Clean clinical preparation with fresh towels, natural bamboo stalks, and treatment stones"
                containerClassName="h-full rounded-2xl border border-white/15"
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[360px]"
                fallbackTitle="Cupping Therapy Clinical Environment"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Four Types of Cupping */}
      <section id="cupping-modalities" className="py-12 sm:py-16 md:py-24 bg-[#F3F6FA]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
              Four Cupping Modalities
            </p>
            <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold text-[#101B2D] sm:text-3xl lg:text-4xl headline-balance">
              Wet (Hijama), Dry, Glass &amp; Bamboo Cupping Explained
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
              Each method applies controlled negative pressure to gently lift superficial skin and
              fascial layers. Mohsin helps determine the safest and most appropriate method during
              your initial consultation.
            </p>
          </div>

          <div className="mt-9 sm:mt-12 space-y-6 sm:space-y-8">
            {CUPPING_TYPES.map((type) => (
              <article
                key={type.id}
                id={type.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-9 shadow-xs"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:pb-6 md:flex-row md:items-center">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#5486C6]">
                      {type.number}. Cupping Modality
                    </span>
                    <h3 className="mt-1 font-display text-[22px] leading-[1.2] font-bold text-[#101B2D] sm:text-3xl">
                      {type.name}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium leading-snug text-[#224EA2]">
                      {type.tagline}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(`Cupping Therapy – ${type.name}`)}
                    className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center rounded-lg bg-[#224EA2] px-5 py-2.5 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#193b7d] md:w-auto cursor-pointer"
                  >
                    Request {type.name}
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-6">
                    <div>
                      <h4 className="font-display text-sm font-bold uppercase tracking-wide text-[#101B2D]">
                        Overview &amp; How It Works
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                        {type.overview}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                        {type.howItWorks}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-display text-sm font-bold uppercase tracking-wide text-[#101B2D]">
                        Potential Benefits
                      </h4>
                      <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                        {type.potentialBenefits.map((benefit) => (
                          <li key={benefit} className="flex items-start gap-2">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#224EA2]"
                              aria-hidden="true"
                            />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-5 lg:col-span-6">
                    <div className="rounded-xl border border-slate-200 bg-[#F3F6FA] p-5">
                      <h4 className="font-display text-sm font-bold uppercase tracking-wide text-[#101B2D]">
                        Treatment Procedure
                      </h4>
                      <ol className="mt-3 space-y-2 text-sm text-slate-700">
                        {type.procedureSteps.map((step, index) => (
                          <li key={step} className="flex items-start gap-2.5">
                            <span className="font-display text-xs font-bold text-[#224EA2] mt-0.5 tabular-nums">
                              0{index + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-xl border border-slate-200 p-4">
                        <h4 className="font-display text-xs font-bold uppercase tracking-wide text-[#224EA2]">
                          Suitability
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                          {type.suitability}
                        </p>
                      </div>
                      <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                        <h4 className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-wide text-amber-900">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Safety Precautions</span>
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-amber-950/85 sm:text-sm">
                          {type.precautions}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bamboo & Hygiene Spotlight + Aftercare */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <ClinicImage
                src="/images/stocksnap-bamboo-wood.jpg"
                alt="Natural seasoned bamboo stalks used as traditional reference for gentle bamboo cupping therapy"
                containerClassName="h-full rounded-2xl border border-slate-200"
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[360px]"
                fallbackTitle="Traditional Bamboo & Clinical Hygiene"
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
                Safety &amp; Post-Session Care
              </p>
              <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold text-[#101B2D] sm:text-3xl lg:text-4xl">
                Hygiene Standards &amp; Cupping Aftercare
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:text-base">
                Strict infection-control practice underpins every cupping appointment—especially Wet
                Cupping (Hijama). Single-use sterile blades, medical-grade gloves, antiseptic skin
                prep, and regulated sharps disposal are maintained as standard.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F3F6FA] p-5 sm:p-6">
                <h3 className="inline-flex items-center gap-2 font-display text-base font-bold text-[#101B2D]">
                  <ShieldCheck className="h-5 w-5 text-[#224EA2]" aria-hidden="true" />
                  <span>Essential Aftercare Checklist</span>
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {CUPPING_AFTERCARE.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#224EA2]"
                        aria-hidden="true"
                      />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        items={CUPPING_FAQS}
        heading="Cupping Therapy FAQs"
        subheading="Answers to common questions about sensations, marks, hygiene, and combining cupping with massage."
      />

      <section className="bg-[#224EA2] py-12 sm:py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-[22px] leading-[1.25] font-bold sm:text-3xl">
              Interested in Cupping Therapy in Preston?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-100">
              Select Wet (Hijama), Dry, Glass, or Bamboo Cupping in your booking enquiry.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking('Cupping Therapy – Dry Cupping')}
            className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#224EA2] transition-colors hover:bg-slate-100 md:w-auto cursor-pointer"
          >
            BOOK AN APPOINTMENT
          </button>
        </div>
      </section>
    </div>
  );
}
