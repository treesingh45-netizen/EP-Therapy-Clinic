import { ArrowRight, CheckCircle2, ClipboardCheck, Shield, Target } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { ClinicImage } from '../components/ClinicImage';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenBooking: (defaultTreatment?: string) => void;
}

const CARE_STEPS = [
  {
    number: '01',
    title: 'Listening & Medical Screening',
    description:
      'We begin by listening to your full symptom history, training or occupational routine, past injuries, and relevant health background.',
  },
  {
    number: '02',
    title: 'Focused Movement Assessment',
    description:
      'Gentle range-of-motion and soft-tissue palpation checks help identify tight fascia, restricted joints, and overloaded muscle chains.',
  },
  {
    number: '03',
    title: 'Targeted, Consented Therapy',
    description:
      'Every step is explained clearly before treatment starts. Techniques are adjusted dynamically based on your comfort and tissue response.',
  },
  {
    number: '04',
    title: 'Practical Recovery Guidance',
    description:
      'You leave with straightforward aftercare advice, hydration reminders, and realistic pacing guidance between sessions.',
  },
];

export function AboutPage({ onNavigate, onOpenBooking }: AboutPageProps) {
  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-[#101B2D] py-12 sm:py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#5486C6]">
                About EP Therapy Clinic
              </p>
              <h1 className="mt-2.5 font-display text-[28px] leading-[1.16] font-extrabold tracking-tight sm:mt-3 sm:text-4xl lg:text-5xl headline-balance">
                Elite Performance Therapy Built on Clinical Integrity
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-300 sm:mt-5 sm:text-base">
                Founded to serve clients across Preston and Lancashire, EP Therapy Clinic provides a
                calm, professional environment where sports recovery, manual therapy, and traditional
                decompression modalities come together under clear clinical standards.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Initial Consultation & Assessment')}
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#224EA2] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5486C6] sm:w-auto cursor-pointer"
                >
                  BOOK AN APPOINTMENT
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto cursor-pointer"
                >
                  <span>Visit Preston Clinic</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <ClinicImage
                src="/images/acl-sports-med.jpg"
                alt="Specialist conducting a structured lower-limb assessment in a clinical therapy setting"
                containerClassName="h-full rounded-2xl border border-white/15"
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[360px]"
                fallbackTitle="Clinical Assessment at EP Therapy Clinic"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-12 sm:py-16 md:py-24 bg-[#F3F6FA]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
              Purpose &amp; Principles
            </p>
            <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold text-[#101B2D] sm:text-3xl lg:text-4xl">
              Our Mission, Vision &amp; Core Values
            </h2>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <Target className="h-6 w-6 text-[#224EA2]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-bold text-[#101B2D]">Our Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                To deliver thoughtful, individualised soft tissue and manual therapy that helps
                everyday clients, gym-goers, and athletes across Preston move comfortably, recover
                responsibly, and stay active in the activities that matter to them.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <ClipboardCheck className="h-6 w-6 text-[#224EA2]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-bold text-[#101B2D]">Our Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                To be recognised across Lancashire as a trusted, approachable performance and
                recovery clinic—known equally for meticulous clinical hygiene, honest communication,
                and attentive one-to-one care.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <Shield className="h-6 w-6 text-[#224EA2]" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-bold text-[#101B2D]">Our Values</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#224EA2]" aria-hidden="true" />
                  <span>Honest clinical communication with realistic expectations</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#224EA2]" aria-hidden="true" />
                  <span>Respect for informed consent, privacy, and client comfort</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#224EA2]" aria-hidden="true" />
                  <span>Strict cleanliness and sterile protocols across every treatment</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Mohsin — Space for Photograph & Qualifications */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#101B2D] text-white shadow-sm">
                <div className="aspect-[4/5] w-full overflow-hidden bg-[#080B12]">
                  <img
                    src={CLINIC_INFO.specialistPhoto}
                    alt="Mohsin, Lead Specialist at EP Therapy Clinic in Preston"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="border-t border-white/10 px-5 py-4 sm:px-6 sm:py-5">
                  <p className="font-display text-2xl font-bold text-white">Mohsin</p>
                  <p className="mt-1 text-sm text-[#8AB4E8]">
                    Lead Specialist &middot; EP Therapy Clinic
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
                Clinic Specialist
              </p>
              <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold text-[#101B2D] sm:text-3xl lg:text-4xl">
                Meet Mohsin
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:mt-5 sm:text-base">
                Mohsin leads all consultations and hands-on sessions at EP Therapy Clinic in
                Ashton-on-Ribble, Preston. His clinical approach centres on understanding each
                person&apos;s physical demands—whether from competitive sport, structured gym
                programmes, physical trades, or desk-based work—before selecting the most
                appropriate manual modality.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:text-base">
                Clients appreciate clear explanations without confusing jargon, careful pacing
                during treatment, and transparent advice on when to progress activity or seek wider
                medical input.
              </p>

              <div className="mt-7 sm:mt-8 rounded-2xl border border-slate-200 bg-[#F3F6FA] p-5 sm:p-7">
                <h3 className="font-display text-lg font-bold text-[#101B2D]">
                  Professional Qualifications &amp; Registrations
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  This section is intentionally reserved for Mohsin&apos;s verified diplomas,
                  governing body registrations, and specialist certifications. Exact credentials will
                  be inserted verbatim once provided by the clinic owner—ensuring complete accuracy
                  and transparency.
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 text-xs text-slate-700 sm:grid-cols-2">
                  <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 leading-relaxed">
                    <span className="font-semibold text-[#101B2D]">Core Disciplines:</span>{' '}
                    Cupping Therapy, Graston Therapy, Injury Manipulation, Sports Massage
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 leading-relaxed">
                    <span className="font-semibold text-[#101B2D]">Location:</span>{' '}
                    {CLINIC_INFO.shortAddress}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personalised Approach */}
      <section className="py-12 sm:py-16 md:py-24 bg-[#F3F6FA]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
                Personalised Care Pathway
              </p>
              <h2 className="mt-2 font-display text-[25px] leading-[1.2] font-bold text-[#101B2D] sm:text-3xl lg:text-4xl headline-balance">
                How Every Appointment Is Structured
              </h2>
              <div className="mt-7 sm:mt-8 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2">
                {CARE_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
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
              <ClinicImage
                src="/images/athlete-resting.jpg"
                alt="Active individual recovering outdoors after physical training"
                containerClassName="h-full rounded-2xl border border-slate-200"
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                fallbackTitle="Supporting Sustainable Movement"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#101B2D] py-12 sm:py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-[22px] leading-[1.25] font-bold sm:text-3xl">
              Arrange an Initial Consultation with Mohsin
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {CLINIC_INFO.address} &middot; {CLINIC_INFO.phone}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking('Initial Consultation & Assessment')}
            className="inline-flex min-h-[46px] w-full shrink-0 items-center justify-center rounded-lg bg-[#224EA2] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5486C6] md:w-auto cursor-pointer"
          >
            BOOK AN APPOINTMENT
          </button>
        </div>
      </section>
    </div>
  );
}
