import { ChevronDown, FileText } from 'lucide-react';
import { CLINIC_POLICIES } from '../data/clinicData';

interface PoliciesSectionProps {
  activePolicyId: string | null;
  onTogglePolicy: (policyId: string) => void;
}

export function PoliciesSection({ activePolicyId, onTogglePolicy }: PoliciesSectionProps) {
  return (
    <section
      id="clinic-policies"
      aria-labelledby="policies-heading"
      className="py-12 sm:py-16 md:py-20 bg-[#F3F6FA] border-t border-slate-200/80"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="rounded-2xl border border-[#224EA2]/20 bg-white p-5 sm:p-8 mb-7 sm:mb-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#224EA2]">
                Draft Governance &amp; Clinic Policies
              </p>
              <h2
                id="policies-heading"
                className="mt-1.5 font-display text-[23px] leading-[1.2] font-bold text-[#101B2D] sm:text-3xl"
              >
                Booking, Cancellation &amp; Website Policies
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 max-w-3xl">
                The nine policies below have been drafted specifically for EP Therapy Clinic –
                Elite Performance Therapy. Please review and approve all terms, cancellation
                windows, payment notes, and health disclaimers prior to final publication.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-lg bg-[#F3F6FA] px-3 py-1.5 text-xs font-semibold text-[#224EA2]">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Draft for Owner Approval</span>
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {CLINIC_POLICIES.map((policy) => {
            const isOpen = activePolicyId === policy.id;
            return (
              <div
                key={policy.id}
                id={`policy-${policy.id}`}
                className="rounded-xl border border-slate-200 bg-white overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => onTogglePolicy(policy.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-4 sm:px-6 text-left transition-colors hover:bg-slate-50/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224EA2] cursor-pointer"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5486C6]">
                      {policy.category}
                    </span>
                    <h3 className="mt-0.5 font-display text-[15px] leading-snug font-bold text-[#101B2D] sm:text-base">
                      {policy.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500">{policy.summary}</p>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#224EA2] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 bg-[#F3F6FA]/40 px-4 py-4 sm:px-6 sm:py-5">
                    <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 list-disc pl-5">
                      {policy.clauses.map((clause) => (
                        <li key={clause}>{clause}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
