export type PageId =
  | 'home'
  | 'about'
  | 'cupping-therapy'
  | 'graston-therapy'
  | 'injury-manipulation'
  | 'sports-massage'
  | 'contact';

export interface RouteInfo {
  id: PageId;
  path: string;
  label: string;
  title: string;
  defaultTreatment?: string;
}

export const CLINIC_ROUTES: RouteInfo[] = [
  {
    id: 'home',
    path: '/',
    label: 'Home',
    title: 'EP Therapy Clinic – Elite Performance Therapy | Preston, UK',
  },
  {
    id: 'about',
    path: '/about',
    label: 'About',
    title: 'About Us | EP Therapy Clinic – Preston',
  },
  {
    id: 'cupping-therapy',
    path: '/cupping-therapy',
    label: 'Cupping Therapy',
    title: 'Cupping Therapy (Hijama, Dry, Glass & Bamboo) | EP Therapy Clinic',
    defaultTreatment: 'Cupping Therapy – Dry Cupping',
  },
  {
    id: 'graston-therapy',
    path: '/graston-therapy',
    label: 'Graston Therapy',
    title: 'Graston Therapy (IASTM Soft Tissue Mobilisation) | EP Therapy Clinic',
    defaultTreatment: 'Graston Therapy',
  },
  {
    id: 'injury-manipulation',
    path: '/injury-manipulation',
    label: 'Injury Manipulation',
    title: 'Injury Manipulation & Manual Therapy | EP Therapy Clinic',
    defaultTreatment: 'Injury Manipulation',
  },
  {
    id: 'sports-massage',
    path: '/sports-massage',
    label: 'Sports Massage',
    title: 'Sports Massage & Performance Recovery | EP Therapy Clinic',
    defaultTreatment: 'Sports Massage – Maintenance',
  },
  {
    id: 'contact',
    path: '/contact',
    label: 'Contact',
    title: 'Contact & Booking | EP Therapy Clinic – Preston PR2 2DP',
  },
];

export const TREATMENT_OPTIONS = [
  'Cupping Therapy – Wet Cupping (Hijama)',
  'Cupping Therapy – Dry Cupping',
  'Cupping Therapy – Glass Cupping',
  'Cupping Therapy – Bamboo Cupping',
  'Graston Therapy',
  'Injury Manipulation',
  'Sports Massage – Pre-Activity',
  'Sports Massage – Post-Activity',
  'Sports Massage – Maintenance',
  'Initial Consultation & Assessment',
] as const;

export const PREFERRED_TIME_SLOTS = [
  'Morning (09:00 – 12:00)',
  'Early Afternoon (12:00 – 15:00)',
  'Late Afternoon (15:00 – 18:00)',
  'Evening (18:00 – 20:00)',
  'Flexible / First Available',
] as const;

export function resolveRouteFromPath(pathname: string): RouteInfo {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  const match = CLINIC_ROUTES.find((route) => route.path === cleaned);
  return match ?? CLINIC_ROUTES[0];
}

export interface EnquiryFormInput {
  fullName: string;
  email: string;
  phone: string;
  treatment: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  consentAccepted: boolean;
}

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryFormInput, string>>;

export interface EnquiryValidationResult {
  valid: boolean;
  errors: EnquiryFieldErrors;
}

export function validateEnquiryInput(
  input: EnquiryFormInput,
  referenceDateIso?: string
): EnquiryValidationResult {
  const errors: EnquiryFieldErrors = {};

  const fullName = input.fullName.trim();
  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Please enter your first and last name.';
  } else if (!fullName.includes(' ')) {
    errors.fullName = 'Please include both your first and last name.';
  }

  const email = input.email.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  const phoneDigits = input.phone.replace(/[\s\-()+]/g, '');
  if (!input.phone.trim()) {
    errors.phone = 'Please enter a contact telephone number.';
  } else if (!/^\d{9,15}$/.test(phoneDigits)) {
    errors.phone = 'Please enter a valid UK or international telephone number.';
  }

  if (!input.treatment.trim()) {
    errors.treatment = 'Please select your preferred treatment.';
  }

  const dateVal = input.preferredDate.trim();
  if (!dateVal) {
    errors.preferredDate = 'Please select a preferred appointment date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(dateVal)) {
    errors.preferredDate = 'Please enter a valid date (YYYY-MM-DD).';
  } else {
    const todayStr = referenceDateIso ?? new Date().toISOString().slice(0, 10);
    if (dateVal < todayStr) {
      errors.preferredDate = 'Preferred date cannot be in the past.';
    }
  }

  if (!input.preferredTime.trim()) {
    errors.preferredTime = 'Please select a preferred time window.';
  }

  if (input.message.trim().length > 1500) {
    errors.message = 'Please keep your message under 1,500 characters.';
  }

  if (!input.consentAccepted) {
    errors.consentAccepted =
      'Please confirm that you have reviewed the enquiry consent and privacy terms.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function getGoogleMapsEmbedUrl(address: string): string {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}

export function getGoogleMapsDirectionsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}
