import { validateEnquiryInput } from '../src/utils/clinicLogic.ts';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  let rawBody: Record<string, unknown> = {};
  if (typeof req.body === 'string') {
    try {
      rawBody = JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON request payload.' });
    }
  } else if (req.body && typeof req.body === 'object') {
    rawBody = req.body as Record<string, unknown>;
  }

  const payload = {
    fullName: typeof rawBody.fullName === 'string' ? rawBody.fullName : '',
    email: typeof rawBody.email === 'string' ? rawBody.email : '',
    phone: typeof rawBody.phone === 'string' ? rawBody.phone : '',
    treatment: typeof rawBody.treatment === 'string' ? rawBody.treatment : '',
    preferredDate: typeof rawBody.preferredDate === 'string' ? rawBody.preferredDate : '',
    preferredTime: typeof rawBody.preferredTime === 'string' ? rawBody.preferredTime : '',
    message: typeof rawBody.message === 'string' ? rawBody.message : '',
    consentAccepted: Boolean(rawBody.consentAccepted),
  };

  const validation = validateEnquiryInput(payload);
  if (!validation.valid) {
    return res.status(400).json({
      ok: false,
      error: 'Please check the highlighted fields before submitting your request.',
      fieldErrors: validation.errors,
    });
  }

  const referenceId = `EP-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const submittedAt = new Date().toISOString();

  return res.status(201).json({
    ok: true,
    referenceId,
    submittedAt,
    summary: {
      fullName: payload.fullName.trim(),
      treatment: payload.treatment.trim(),
      preferredDate: payload.preferredDate.trim(),
      preferredTime: payload.preferredTime.trim(),
    },
    notice:
      'Your appointment request has been received by EP Therapy Clinic. A member of our clinic team will contact you to confirm appointment availability.',
  });
}
