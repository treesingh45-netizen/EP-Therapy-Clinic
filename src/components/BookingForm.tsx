import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import {
  PREFERRED_TIME_SLOTS,
  TREATMENT_OPTIONS,
  validateEnquiryInput,
  type EnquiryFieldErrors,
} from '../utils/clinicLogic';

interface BookingFormProps {
  defaultTreatment?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

interface SubmissionReceipt {
  referenceId: string;
  submittedAt: string;
  summary: {
    fullName: string;
    treatment: string;
    preferredDate: string;
    preferredTime: string;
  };
  notice: string;
}

export function BookingForm({
  defaultTreatment = '',
  compact = false,
  onSuccess,
}: BookingFormProps) {
  const todayIso = new Date().toISOString().slice(0, 10);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(defaultTreatment || '');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [message, setMessage] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<EnquiryFieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    if (defaultTreatment) {
      setTreatment(defaultTreatment);
    }
  }, [defaultTreatment]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const payload = {
      fullName,
      email,
      phone,
      treatment,
      preferredDate,
      preferredTime,
      message,
      consentAccepted,
    };

    const clientCheck = validateEnquiryInput(payload, todayIso);
    if (!clientCheck.valid) {
      setFieldErrors(clientCheck.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(
          data.error || 'Unable to submit your enquiry right now. Please try again or call 07496237089.'
        );
        return;
      }

      setReceipt(data as SubmissionReceipt);
      onSuccess?.();
    } catch {
      setServerError(
        'A network issue prevented your request from being sent. Please try again or telephone 07496237089.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setReceipt(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setTreatment(defaultTreatment || '');
    setPreferredDate('');
    setPreferredTime('');
    setMessage('');
    setConsentAccepted(false);
    setFieldErrors({});
    setServerError(null);
  };

  if (receipt) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-[#224EA2]/25 bg-[#F3F6FA] p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#224EA2]" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#224EA2]">
              Appointment Request Received
            </p>
            <h3 className="mt-1 font-display text-xl font-bold text-[#101B2D]">
              Thank you, {receipt.summary.fullName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{receipt.notice}</p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-slate-500">Enquiry Reference</dt>
            <dd className="mt-0.5 font-semibold text-[#101B2D] tabular-nums">
              {receipt.referenceId}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Selected Treatment</dt>
            <dd className="mt-0.5 font-semibold text-[#101B2D]">{receipt.summary.treatment}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Preferred Date</dt>
            <dd className="mt-0.5 font-semibold text-[#101B2D] tabular-nums">
              {receipt.summary.preferredDate}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Preferred Time</dt>
            <dd className="mt-0.5 font-semibold text-[#101B2D]">{receipt.summary.preferredTime}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            Please note: your slot is provisional until confirmed directly by EP Therapy Clinic.
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#101B2D] transition-colors hover:bg-slate-50 cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor={compact ? 'modal-full-name' : 'contact-full-name'}
            className="block text-xs font-semibold uppercase tracking-wide text-[#101B2D]"
          >
            First and Last Name <span className="text-red-600">*</span>
          </label>
          <input
            id={compact ? 'modal-full-name' : 'contact-full-name'}
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g. James Hargreaves"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#080B12] placeholder:text-slate-400 focus:border-[#224EA2] focus:outline-none focus:ring-2 focus:ring-[#224EA2]/20"
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={compact ? 'modal-email' : 'contact-email'}
            className="block text-xs font-semibold uppercase tracking-wide text-[#101B2D]"
          >
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id={compact ? 'modal-email' : 'contact-email'}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.co.uk"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#080B12] placeholder:text-slate-400 focus:border-[#224EA2] focus:outline-none focus:ring-2 focus:ring-[#224EA2]/20"
          />
          {fieldErrors.email && <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>}
        </div>

        <div>
          <label
            htmlFor={compact ? 'modal-phone' : 'contact-phone'}
            className="block text-xs font-semibold uppercase tracking-wide text-[#101B2D]"
          >
            Phone Number <span className="text-red-600">*</span>
          </label>
          <input
            id={compact ? 'modal-phone' : 'contact-phone'}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="07496 237089"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#080B12] placeholder:text-slate-400 focus:border-[#224EA2] focus:outline-none focus:ring-2 focus:ring-[#224EA2]/20"
          />
          {fieldErrors.phone && <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={compact ? 'modal-treatment' : 'contact-treatment'}
            className="block text-xs font-semibold uppercase tracking-wide text-[#101B2D]"
          >
            Treatment Selection <span className="text-red-600">*</span>
          </label>
          <select
            id={compact ? 'modal-treatment' : 'contact-treatment'}
            name="treatment"
            value={treatment}
            onChange={(e) => setTreatment(e.target.value)}
            aria-invalid={Boolean(fieldErrors.treatment)}
            className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#080B12] focus:border-[#224EA2] focus:outline-none focus:ring-2 focus:ring-[#224EA2]/20"
          >
            <option value="">Select a treatment or consultation...</option>
            {TREATMENT_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.treatment && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.treatment}</p>
          )}
        </div>

        <div className="min-w-0">
          <label
            htmlFor={compact ? 'modal-date' : 'contact-date'}
            className="block text-xs font-semibold uppercase tracking-wide text-[#101B2D]"
          >
            Preferred Date <span className="text-red-600">*</span>
          </label>
          <input
            id={compact ? 'modal-date' : 'contact-date'}
            name="preferredDate"
            type="date"
            min={todayIso}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            aria-invalid={Boolean(fieldErrors.preferredDate)}
            className="mt-1.5 min-h-[44px] w-full min-w-0 appearance-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#080B12] focus:border-[#224EA2] focus:outline-none focus:ring-2 focus:ring-[#224EA2]/20 tabular-nums"
          />
          {fieldErrors.preferredDate && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.preferredDate}</p>
          )}
        </div>

        <div className="min-w-0">
          <label
            htmlFor={compact ? 'modal-time' : 'contact-time'}
            className="block text-xs font-semibold uppercase tracking-wide text-[#101B2D]"
          >
            Preferred Time <span className="text-red-600">*</span>
          </label>
          <select
            id={compact ? 'modal-time' : 'contact-time'}
            name="preferredTime"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            aria-invalid={Boolean(fieldErrors.preferredTime)}
            className="mt-1.5 min-h-[44px] w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#080B12] focus:border-[#224EA2] focus:outline-none focus:ring-2 focus:ring-[#224EA2]/20"
          >
            <option value="">Select a time window...</option>
            {PREFERRED_TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
          {fieldErrors.preferredTime && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.preferredTime}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor={compact ? 'modal-message' : 'contact-message'}
            className="block text-xs font-semibold uppercase tracking-wide text-[#101B2D]"
          >
            Message / Areas of Concern
          </label>
          <textarea
            id={compact ? 'modal-message' : 'contact-message'}
            name="message"
            rows={compact ? 3 : 4}
            placeholder="Briefly describe your symptoms, sport or activity goals, or any questions for Mohsin."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#080B12] placeholder:text-slate-400 focus:border-[#224EA2] focus:outline-none focus:ring-2 focus:ring-[#224EA2]/20"
          />
          {fieldErrors.message && (
            <p className="mt-1 text-xs text-red-600">{fieldErrors.message}</p>
          )}
        </div>
      </div>

      <div>
        <label className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-600 cursor-pointer">
          <input
            type="checkbox"
            checked={consentAccepted}
            onChange={(e) => setConsentAccepted(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#224EA2] focus:ring-[#224EA2]"
          />
          <span>
            I understand that this form submits an appointment request and that availability will be
            confirmed by EP Therapy Clinic. I accept the draft Privacy Policy and 24-hour
            cancellation terms.
          </span>
        </label>
        {fieldErrors.consentAccepted && (
          <p className="mt-1 text-xs text-red-600">{fieldErrors.consentAccepted}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#224EA2] px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-xs transition-colors duration-150 hover:bg-[#193b7d] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#224EA2] cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending Appointment Request...</span>
          </>
        ) : (
          <span>Request Appointment</span>
        )}
      </button>
    </form>
  );
}
