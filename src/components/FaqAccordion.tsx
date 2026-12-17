import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/clinicData';

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  subheading?: string;
}

export function FaqAccordion({
  items,
  heading = 'Frequently Asked Questions',
  subheading = 'Clear answers to help you prepare for your session at EP Therapy Clinic.',
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-[#F3F6FA]">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="mb-8 sm:mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#224EA2]">
            Clinical Guidance
          </p>
          <h2 className="mt-2 font-display text-[24px] leading-[1.2] font-bold tracking-tight text-[#080B12] sm:text-3xl headline-balance">
            {heading}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-600 max-w-xl sm:max-w-2xl mx-auto sm:text-base">
            {subheading}
          </p>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-xl border border-slate-200/90 bg-white transition-colors"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-4 sm:px-6 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224EA2] rounded-xl cursor-pointer"
                >
                  <span className="font-display text-[15px] leading-snug font-semibold text-[#101B2D] sm:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#224EA2] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-100 px-4 pb-5 pt-3 sm:px-6 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    {item.answer}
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
