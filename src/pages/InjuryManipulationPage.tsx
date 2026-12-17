import { Activity, AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { MANIPULATION_CONDITIONS, MANIPULATION_FAQS } from '../data/clinicData';
import { ClinicImage } from '../components/ClinicImage';
import { FaqAccordion } from '../components/FaqAccordion';

interface InjuryManipulationPageProps {
  onOpenBooking: (defaultTreatment?: string) => void;
}

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Clinical Screening & Red-Flag Checks',
    description:
      'Every appointment starts with thorough symptom history, movement screening, and safety checks to ensure manual joint therapy is appropriate.',
  },
  {
    number: '02',
    title: 'Targeted Joint & Soft Tissue Assessment',
    description:
      'Palpation and gentle passive testing identify specific joint restrictions, protective muscle spasm, or compensatory load patterns.',
  },
  {
    number: '03',
    title: 'Mobilisation or Controlled Manipulation',
    description:
      'Depending on your comfort and presentation, Mohsin applies rhythmic graded mobilisation or, with explicit consent, targeted manipulation.',
  },
  {
    number: '04',
    title: 'Movement Re-Test & Pacing Advice',
    description:
      'Range of motion is re-checked after treatment and paired with sensible day-to-day movement pointers to help sustain progress.',
  },
];

const SUITABILITY_NOTES = [
  'Careful screening is completed before any cervical, thoracic, lumbar, or peripheral joint technique.',
  'Gentle, non-thrust mobilisation is always available if you prefer not to have high-velocity manipulation.',
  'Where neurological symptoms such as progressive weakness, severe radiating pain, or systemic red flags are identified, we refer promptly for GP or NHS medical evaluation.',
  'Never applied over acute fractures, unstable joints, active infection, or severe bone-density compromise.',
];

const POTENTIAL_BENEFITS = [
  {
    title: 'Supports Joint Range of Motion',
    description:
      'Targeted manual glide and rhythmic mobilisation aim to reduce feelings of mechanical locking or joint stiffness.',
  },
  {
    title: 'Eases Protective Muscle Guarding',
    description:
      'Combining soft tissue release with joint work helps calm surrounding muscle tension around irritated areas.',
  },
  {
    title: 'Aids Return to Everyday Function',
    description:
      'Structured progression helps active adults and workers move more comfortably during daily tasks, lifting, and sport.',
  },
];

export function InjuryManipulationPage({ onOpenBooking }: InjuryManipulationPageProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#101B2D] py-12 text-white sm:py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#5486C6]">
                Manual &amp; Joint Therapy
              </p>
              <h1 className="mt-3 font-display text-[28px] font-extrabold leading-[1.16] tracking-tight sm:text-4xl lg:text-5xl headline-balance">
                Injury Manipulation in Preston
              </h1>
              <p className="mt-4 sm:mt-5 text-[15px] leading-[1.65] sm:text-base sm:leading-relaxed text-slate-300">
                Thoughtful, safety-led manual therapy addressing mechanical back discomfort, neck
                stiffness, shoulder restriction, limb conditions, and sports-related injuries—always
                matched to your tolerance and clinical screening.
              </p>
              <div className="mt-7 sm:mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Injury Manipulation')}
                  className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center rounded-lg bg-[#224EA2] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5486C6] cursor-pointer"
                >
                  BOOK INJURY MANIPULATION
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ClinicImage
                src="/images/neck-stretch.jpg"
                alt="Individual gently supporting and stretching the neck and upper shoulder area"
                containerClassName="h-full rounded-2xl border border-white/15"
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                fallbackTitle="Manual Joint & Soft Tissue Assessment"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Common Concerns Covered */}
      <section className="py-12 sm:py-16 md:py-24 bg-[#F3F6FA]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
              Conditions &amp; Presentations
            </p>
            <h2 className="mt-2 font-display text-[25px] font-bold leading-[1.2] text-[#101B2D] sm:text-3xl lg:text-4xl headline-balance">
              Common Concerns Addressed with Manual Therapy
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] sm:text-base sm:leading-relaxed text-slate-600">
              Below are the primary musculoskeletal concerns supported at EP Therapy Clinic. Every
              appointment begins with an individual assessment to confirm whether manual therapy is
              safe and appropriate for your specific symptoms.
            </p>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MANIPULATION_CONDITIONS.map((condition) => (
              <article
                key={condition.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5486C6]">
                    {condition.area}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#101B2D]">
                    {condition.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {condition.description}
                  </p>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#224EA2]">
                    Clinical Approach
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    {condition.approach}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Process & Lower-Limb Spotlight */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
                Step-by-Step Care
              </p>
              <h2 className="mt-2 font-display text-[25px] font-bold leading-[1.2] text-[#101B2D] sm:text-3xl lg:text-4xl">
                Our Manual Therapy Process
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] sm:text-base sm:leading-relaxed text-slate-600">
                Hands-on manipulation and mobilisation should never feel rushed or unpredictable. We
                walk through each stage openly with you.
              </p>

              <div className="mt-8 space-y-4">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-xl border border-slate-200 bg-[#F3F6FA]/70 p-5"
                  >
                    <div className="flex items-start gap-4">
                      <span className="font-display text-sm font-bold text-[#224EA2] pt-0.5">
                        {step.number}.
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#101B2D]">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8 lg:col-span-6">
              <ClinicImage
                src="/images/foot-stretch.jpg"
                alt="Foot and plantar fascia mobility stretch supporting ankle and heel recovery"
                containerClassName="rounded-2xl border border-slate-200"
                aspectClassName="aspect-[16/10]"
                fallbackTitle="Lower Limb & Plantar Mobility Support"
              />

              <div className="rounded-2xl border border-slate-200 bg-[#101B2D] p-5 sm:p-7 text-white">
                <div className="flex items-center gap-2.5 text-[#5486C6]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em]">
                    Suitability &amp; Safety Standards
                  </p>
                </div>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold">
                  Careful Screening Comes First
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                  {SUITABILITY_NOTES.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#5486C6]"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Potential Benefits */}
      <section className="py-12 sm:py-16 md:py-20 bg-[#F3F6FA]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
              Realistic Expectations
            </p>
            <h2 className="mt-2 font-display text-[25px] font-bold leading-[1.2] text-[#101B2D] sm:text-3xl">
              Potential Benefits of Structured Manual Therapy
            </h2>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
            {POTENTIAL_BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
              >
                <div className="flex items-center gap-2 text-[#224EA2]">
                  <Activity className="h-5 w-5" aria-hidden="true" />
                  <CheckCircle2 className="h-4 w-4 text-[#5486C6]" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#101B2D]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        items={MANIPULATION_FAQS}
        heading="Injury Manipulation FAQs"
        subheading="Clear answers on screening, joint mobilisation, and what to expect during your visit."
      />

      <section className="bg-[#224EA2] py-12 sm:py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold leading-snug sm:text-3xl">
              Book an Injury Assessment in Preston
            </h2>
            <p className="mt-2 text-sm text-blue-100">
              Request an appointment with Mohsin to discuss persistent stiffness or sports injury
              concerns.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking('Injury Manipulation')}
            className="inline-flex min-h-[46px] w-full md:w-auto shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#224EA2] transition-colors hover:bg-slate-100 cursor-pointer"
          >
            BOOK AN APPOINTMENT
          </button>
        </div>
      </section>
    </div>
  );
}
