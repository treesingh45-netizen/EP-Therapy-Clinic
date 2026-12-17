import { CheckCircle2, Clock, Sparkles, Target } from 'lucide-react';
import {
  SPORTS_MASSAGE_APPROACHES,
  SPORTS_MASSAGE_AREAS,
  SPORTS_MASSAGE_FAQS,
  SPORTS_MASSAGE_PROFILES,
} from '../data/clinicData';
import { ClinicImage } from '../components/ClinicImage';
import { FaqAccordion } from '../components/FaqAccordion';

interface SportsMassagePageProps {
  onOpenBooking: (defaultTreatment?: string) => void;
}

const APPROACH_BOOKING_MAP: Record<string, string> = {
  '01': 'Sports Massage – Pre-Activity',
  '02': 'Sports Massage – Post-Activity',
  '03': 'Sports Massage – Maintenance',
};

const MASSAGE_AFTERCARE = [
  'Drink plenty of water over the 24 hours following treatment to stay comfortably hydrated.',
  'Allow 24 hours of lighter activity after deep maintenance bodywork so muscles settle well.',
  'Mild post-treatment soreness lasting 24 to 36 hours can occur after deep trigger-point release.',
  'Apply gentle warmth or light walking rather than intense maximal training immediately afterwards.',
];

export function SportsMassagePage({ onOpenBooking }: SportsMassagePageProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-[#101B2D] py-12 text-white sm:py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#5486C6]">
                Preparation, Recovery &amp; Maintenance
              </p>
              <h1 className="mt-3 font-display text-[28px] font-extrabold leading-[1.16] tracking-tight sm:text-4xl lg:text-5xl headline-balance">
                Sports Massage in Preston
              </h1>
              <p className="mt-4 sm:mt-5 text-[15px] leading-[1.65] sm:text-base sm:leading-relaxed text-slate-300">
                Purpose-focused soft tissue massage designed for competitive athletes, gym members,
                runners, and active individuals looking to reduce muscular tension, support recovery,
                and maintain confident movement throughout the year.
              </p>
              <div className="mt-7 sm:mt-8 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Sports Massage – Maintenance')}
                  className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center rounded-lg bg-[#224EA2] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5486C6] cursor-pointer"
                >
                  BOOK SPORTS MASSAGE
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ClinicImage
                src="/images/massage-shoulder-2.jpg"
                alt="Sports therapist applying targeted upper shoulder and neck soft tissue release"
                containerClassName="h-full rounded-2xl border border-white/15"
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]"
                fallbackTitle="Targeted Upper-Body Sports Massage"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Structured Approaches */}
      <section className="py-12 sm:py-16 md:py-24 bg-[#F3F6FA]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
              Tailored to Your Schedule
            </p>
            <h2 className="mt-2 font-display text-[25px] font-bold leading-[1.2] text-[#101B2D] sm:text-3xl lg:text-4xl headline-balance">
              Pre-Activity, Post-Activity &amp; Maintenance Approaches
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] sm:text-base sm:leading-relaxed text-slate-600">
              Sports massage is not one-size-fits-all. Technique speed, depth, and rhythm adapt
              depending on whether you have an upcoming event, recently completed heavy effort, or
              are maintaining mobility between training blocks.
            </p>
          </div>

          <div className="mt-8 sm:mt-12 grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-3">
            {SPORTS_MASSAGE_APPROACHES.map((approach) => {
              const bookingValue =
                APPROACH_BOOKING_MAP[approach.number] || 'Sports Massage – Maintenance';
              return (
                <article
                  key={approach.number}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
                >
                  <div>
                    <div className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                      <span className="font-display text-sm font-bold text-[#224EA2]">
                        {approach.number}.
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5486C6]">
                        <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{approach.timing}</span>
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#101B2D]">
                      {approach.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {approach.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                      {approach.focusPoints.map((point) => (
                        <li key={point} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#224EA2]"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenBooking(bookingValue)}
                    className="mt-7 inline-flex min-h-[42px] w-full items-center justify-center rounded-lg bg-[#224EA2] px-4 py-2 text-xs font-semibold tracking-wide text-white transition-colors hover:bg-[#193b7d] cursor-pointer"
                  >
                    Request {approach.title}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who Benefits */}
      <section className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
              Who We Support
            </p>
            <h2 className="mt-2 font-display text-[25px] font-bold leading-[1.2] text-[#101B2D] sm:text-3xl lg:text-4xl">
              Athletes, Gym Members, Runners &amp; Active Adults
            </h2>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2">
            {SPORTS_MASSAGE_PROFILES.map((profile) => (
              <article
                key={profile.title}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F3F6FA]/60"
              >
                <ClinicImage
                  src={profile.image}
                  alt={profile.imageAlt}
                  aspectClassName="aspect-[16/10]"
                  fallbackTitle={profile.title}
                />
                <div className="p-5 sm:p-7">
                  <h3 className="font-display text-xl font-bold text-[#101B2D]">{profile.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {profile.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Areas & Aftercare */}
      <section className="py-12 sm:py-16 md:py-24 bg-[#101B2D] text-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 text-[#5486C6]">
                <Target className="h-5 w-5" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em]">
                  Anatomical Coverage
                </p>
              </div>
              <h2 className="mt-2 font-display text-[25px] font-bold leading-[1.2] sm:text-3xl lg:text-4xl">
                Common Treatment Areas
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Sessions can target a specific high-tension area—such as tight calves or upper
                shoulders—or provide full-chain work linking hips, spine, and limbs.
              </p>

              <ul className="mt-6 sm:mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {SPORTS_MASSAGE_AREAS.map((area) => (
                  <li
                    key={area}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-white/5 px-4 py-3 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5486C6]" aria-hidden="true" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full rounded-2xl border border-slate-800 bg-white/5 p-5 sm:p-7 md:p-9">
                <div className="flex items-center gap-2 text-[#5486C6]">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em]">
                    Post-Session Guidance
                  </p>
                </div>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold">
                  Sports Massage Aftercare
                </h3>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-300">
                  {MASSAGE_AFTERCARE.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#5486C6]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion
        items={SPORTS_MASSAGE_FAQS}
        heading="Sports Massage FAQs"
        subheading="Helpful answers covering pressure levels, clothing, and training timing."
      />

      <section className="bg-[#224EA2] py-12 sm:py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold leading-snug sm:text-3xl">
              Book Your Sports Massage Session
            </h2>
            <p className="mt-2 text-sm text-blue-100">
              Choose Pre-Activity, Post-Activity, or Maintenance support tailored to your goals.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenBooking('Sports Massage – Maintenance')}
            className="inline-flex min-h-[46px] w-full md:w-auto shrink-0 items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#224EA2] transition-colors hover:bg-slate-100 cursor-pointer"
          >
            BOOK AN APPOINTMENT
          </button>
        </div>
      </section>
    </div>
  );
}
