import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CLINIC_ROUTES,
  TREATMENT_OPTIONS,
  getGoogleMapsDirectionsUrl,
  getGoogleMapsEmbedUrl,
  resolveRouteFromPath,
  validateEnquiryInput,
} from './clinicLogic';

test('resolveRouteFromPath resolves all seven clinic pages and falls back to home', () => {
  assert.equal(CLINIC_ROUTES.length, 7);
  assert.equal(resolveRouteFromPath('/').id, 'home');
  assert.equal(resolveRouteFromPath('/about').id, 'about');
  assert.equal(resolveRouteFromPath('/cupping-therapy/').id, 'cupping-therapy');
  assert.equal(resolveRouteFromPath('/graston-therapy').id, 'graston-therapy');
  assert.equal(resolveRouteFromPath('/injury-manipulation').id, 'injury-manipulation');
  assert.equal(resolveRouteFromPath('/sports-massage').id, 'sports-massage');
  assert.equal(resolveRouteFromPath('/contact').id, 'contact');
  assert.equal(resolveRouteFromPath('/unknown-route').id, 'home');
});

test('all route defaultTreatment values exist inside TREATMENT_OPTIONS', () => {
  for (const route of CLINIC_ROUTES) {
    if (route.defaultTreatment) {
      assert.ok(
        (TREATMENT_OPTIONS as readonly string[]).includes(route.defaultTreatment),
        `${route.defaultTreatment} must be present in TREATMENT_OPTIONS`
      );
    }
  }
});

test('validateEnquiryInput rejects incomplete or invalid submissions', () => {
  const emptyResult = validateEnquiryInput(
    {
      fullName: '',
      email: 'not-an-email',
      phone: '123',
      treatment: '',
      preferredDate: '2020-01-01',
      preferredTime: '',
      message: '',
      consentAccepted: false,
    },
    '2026-12-14'
  );

  assert.equal(emptyResult.valid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.phone);
  assert.ok(emptyResult.errors.treatment);
  assert.ok(emptyResult.errors.preferredDate);
  assert.ok(emptyResult.errors.preferredTime);
  assert.ok(emptyResult.errors.consentAccepted);
});

test('validateEnquiryInput requires both first and last name', () => {
  const singleNameResult = validateEnquiryInput(
    {
      fullName: 'Mohsin',
      email: 'client@example.co.uk',
      phone: '07496237089',
      treatment: 'Graston Therapy',
      preferredDate: '2026-12-20',
      preferredTime: 'Morning (09:00 – 12:00)',
      message: 'Shoulder stiffness after training.',
      consentAccepted: true,
    },
    '2026-12-14'
  );

  assert.equal(singleNameResult.valid, false);
  assert.equal(singleNameResult.errors.fullName, 'Please include both your first and last name.');
});

test('validateEnquiryInput accepts valid UK enquiry details', () => {
  const validResult = validateEnquiryInput(
    {
      fullName: 'Oliver Bennett',
      email: 'oliver.bennett@example.co.uk',
      phone: '+44 7496 237089',
      treatment: 'Sports Massage – Post-Activity',
      preferredDate: '2026-12-21',
      preferredTime: 'Afternoon (12:00 – 15:00)',
      message: 'Tight calves following half-marathon training.',
      consentAccepted: true,
    },
    '2026-12-14'
  );

  assert.equal(validResult.valid, true);
  assert.deepEqual(validResult.errors, {});
});

test('Google Maps helper generates valid encoded Preston PR2 2DP URLs', () => {
  const addr = '14 Heatherfield Place, Ashton-on-Ribble, Preston PR2 2DP, United Kingdom';
  assert.match(getGoogleMapsEmbedUrl(addr), /Preston%20PR2%202DP/);
  assert.match(getGoogleMapsDirectionsUrl(addr), /Ashton-on-Ribble/);
});
