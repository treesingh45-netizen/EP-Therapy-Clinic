import { CheckCircle2, Layers, ShieldCheck, Wrench } from 'lucide-react';
import { GRASTON_CONCERNS, GRASTON_FAQS } from '../data/clinicData';
import { ClinicImage } from '../components/ClinicImage';
import { FaqAccordion } from '../components/FaqAccordion';

interface GrastonPageProps {
  onOpenBooking: (defaultTreatment?: string) => void;
}

const GRASTON_STEPS = [
  {
    number: '01',
    title: 'Warm-Up & Tissue Screening',
    description:
      'Before instrument contact, light movement or manual warming prepares local circulation while Mohsin scans for sensitive or fibrotic zones.',
  },
  {
    number: '02',
    title: 'Instrument Selection & Emollient',
    description:
      'A clean clinical emollient reduces surface friction so the bevelled stainless-steel edge glides smoothly without pinching.',
  },
  {
    number: '03',
    title: 'Controlled Multi-Directional Strokes',
    description:
      'Instruments are swept at controlled angles along tendon sheaths, muscle bellies, and fascial planes according to client tolerance.',
  },
  {
    number: '04',
    title: 'Active Mobility & Home Pointers',
    description:
      'Treatment concludes with gentle active stretching or controlled loading exercises to reinforce newly gained tissue glide.',
  },
];

export function GrastonPage({ onOpenBooking }: GrastonPageProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#101B2D] py-12 sm:py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#5486C6]">
                Instrument-Assisted Soft Tissue Mobilisation
              </p>
              <h1 className="mt-2.5 font-display text-[28px] leading-[1.16] font-extrabold tracking-tight sm:mt-3 sm:text-4xl lg:text-5xl headline-balance">
                Graston Therapy in Preston
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300 sm:mt-5 sm:text-base">
                Graston Therapy uses ergonomically shaped, bevelled stainless-steel instruments to
                help locate and treat soft tissue adhesions, thickened fascia, and stubborn tendon
                tightness with precision that fingertips alone cannot always match.
              </p>
              <div className="mt-7 sm:mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Graston Therapy')}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#224EA2] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5486C6] sm:w-auto cursor-pointer"
                >
                  BOOK GRASTON THERAPY
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ClinicImage
                src="/images/graston-tools.jpg"
                alt="Contoured stainless steel instruments used in Graston soft tissue mobilisation therapy"
                containerClassName="h-full rounded-2xl border border-white/15 bg-slate-900"
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                fallbackTitle="Stainless Steel Graston Instruments"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How the Instruments Work */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
              Biomechanics &amp; Technique
            </p>
            <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold text-[#101B2D] sm:text-3xl lg:text-4xl headline-balance">
              How Stainless-Steel Instruments Support Soft Tissue Recovery
            </h2>
            <p className="mt-3.5 text-[15px] leading-relaxed text-slate-600 sm:mt-4 sm:text-base">
              When muscles, tendons, or ligaments experience repetitive strain or previous injury,
              collagen fibres can heal in less organised, restrictive patterns. Contoured steel
              tools amplify tactile feedback for the practitioner while delivering consistent,
              focused mechanical shear across affected tissue layers.
            </p>
          </div>

          <div className="mt-9 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-[#F3F6FA] p-5 sm:p-7">
              <Wrench className="h-6 w-6 text-[#224EA2]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-bold text-[#101B2D]">
                1. Precision Tissue Detection
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Gliding the smooth steel edge across skin creates subtle resonance over granular or
                adhered fascia, helping pinpoint tight bands accurately.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F3F6FA] p-5 sm:p-7">
              <Layers className="h-6 w-6 text-[#224EA2]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-bold text-[#101B2D]">
                2. Targeted Fascial Release
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Focused directional strokes aim to break down superficial restrictions, encourage
                local micro-circulation, and restore smooth gliding between muscle layers.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F3F6FA] p-5 sm:p-7">
              <ShieldCheck className="h-6 w-6 text-[#224EA2]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-lg font-bold text-[#101B2D]">
                3. Integrated Movement Pacing
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Always paired with active movement checks and sensible aftercare so mobilised
                tissues adapt positively during everyday tasks and sport.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Common Concerns */}
      <section className="py-12 sm:py-16 md:py-24 bg-[#F3F6FA]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
              Soft Tissue Applications
            </p>
            <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold text-[#101B2D] sm:text-3xl lg:text-4xl">
              Common Soft Tissue Concerns Treated
            </h2>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {GRASTON_CONCERNS.map((concern) => (
              <div
                key={concern.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
              >
                <CheckCircle2 className="h-5 w-5 text-[#224EA2]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-[#101B2D]">
                  {concern.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{concern.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Procedures & Aftercare */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
                In the Clinic
              </p>
              <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold text-[#101B2D] sm:text-3xl">
                Step-by-Step Treatment Procedure
              </h2>
              <div className="mt-7 sm:mt-8 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2">
                {GRASTON_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-slate-200 bg-[#F3F6FA]/70 p-5 sm:p-6"
                  >
                    <span className="font-display text-sm font-bold text-[#224EA2]">
                      {step.number}.
                    </span>
                    <h3 className="mt-2 font-display text-base font-bold text-[#101B2D]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="h-full rounded-2xl border border-slate-200 bg-[#101B2D] p-5 sm:p-7 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#5486C6]">
                  Post-Treatment Care
                </p>
                <h3 className="mt-2 font-display text-[22px] leading-[1.25] font-bold sm:text-2xl">
                  Graston Therapy Aftercare &amp; Precautions
                </h3>
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5486C6]" aria-hidden="true" />
                    <span>
                      Mild skin warmth, temporary flushing, or light tenderness for 24–48 hours is a
                      normal physiological response.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5486C6]" aria-hidden="true" />
                    <span>
                      Stay well hydrated and complete any gentle mobility drills demonstrated by
                      Mohsin.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5486C6]" aria-hidden="true" />
                    <span>
                      Avoid maximal heavy eccentric loading on the treated tendon for 24 hours unless
                      advised otherwise.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5486C6]" aria-hidden="true" />
                    <span>
                      Not applied over open wounds, acute infections, uncontrolled blood-clotting
                      disorders, or unhealed fractures.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        items={GRASTON_FAQS}
        heading="Graston Therapy FAQs"
        subheading="Practical answers regarding instrument-assisted soft tissue mobilisation."
      />

      <section className="bg-[#224EA2] py-12 sm:py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-[22px] leading-[1.25] font-bold sm:text-3xl">
              Book a Graston Soft Tissue Session
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-100">
              Speak with Mohsin about stubborn tendon stiffness or soft tissue restrictions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking('Graston Therapy')}
            className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#224EA2] transition-colors hover:bg-slate-100 md:w-auto cursor-pointer"
          >
            BOOK AN APPOINTMENT
          </button>
        </div>
      </section>
    </div>
  );
}
