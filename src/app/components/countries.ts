// Country dial codes + national-number length rules used to sanity-check the
// phone number a visitor enters. `min`/`max` are the expected number of digits
// in the *national* part (after the dial code, ignoring a leading trunk 0).
// This is a pragmatic anti-spam check, not full carrier validation.
export interface Country {
  name: string;
  iso: string; // ISO 3166-1 alpha-2 (used for the flag emoji)
  dial: string; // e.g. "+91"
  min: number;
  max: number;
  example: string;
}

// Ordered so the site's core audience sits at the top; the rest are alphabetical.
export const COUNTRIES: Country[] = [
  { name: 'India', iso: 'IN', dial: '+91', min: 10, max: 10, example: '98765 43210' },
  { name: 'United Arab Emirates', iso: 'AE', dial: '+971', min: 8, max: 9, example: '50 123 4567' },
  { name: 'Qatar', iso: 'QA', dial: '+974', min: 8, max: 8, example: '3312 3456' },
  { name: 'Saudi Arabia', iso: 'SA', dial: '+966', min: 9, max: 9, example: '51 234 5678' },
  { name: 'United Kingdom', iso: 'GB', dial: '+44', min: 10, max: 10, example: '7123 456789' },
  { name: 'United States', iso: 'US', dial: '+1', min: 10, max: 10, example: '(201) 555-0123' },
  { name: 'Australia', iso: 'AU', dial: '+61', min: 9, max: 9, example: '412 345 678' },
  { name: 'Germany', iso: 'DE', dial: '+49', min: 10, max: 11, example: '1512 3456789' },
  { name: 'Austria', iso: 'AT', dial: '+43', min: 7, max: 13, example: '664 123456' },
  { name: 'Canada', iso: 'CA', dial: '+1', min: 10, max: 10, example: '(416) 555-0123' },
  // --- others, alphabetical ---
  { name: 'Bahrain', iso: 'BH', dial: '+973', min: 8, max: 8, example: '3600 1234' },
  { name: 'Bangladesh', iso: 'BD', dial: '+880', min: 10, max: 10, example: '1812 345678' },
  { name: 'France', iso: 'FR', dial: '+33', min: 9, max: 9, example: '6 12 34 56 78' },
  { name: 'Ireland', iso: 'IE', dial: '+353', min: 7, max: 9, example: '85 123 4567' },
  { name: 'Italy', iso: 'IT', dial: '+39', min: 9, max: 10, example: '312 345 6789' },
  { name: 'Kuwait', iso: 'KW', dial: '+965', min: 8, max: 8, example: '5012 3456' },
  { name: 'Malaysia', iso: 'MY', dial: '+60', min: 9, max: 10, example: '12 345 6789' },
  { name: 'Nepal', iso: 'NP', dial: '+977', min: 10, max: 10, example: '98 1234 5678' },
  { name: 'Netherlands', iso: 'NL', dial: '+31', min: 9, max: 9, example: '6 12345678' },
  { name: 'New Zealand', iso: 'NZ', dial: '+64', min: 8, max: 10, example: '21 123 4567' },
  { name: 'Nigeria', iso: 'NG', dial: '+234', min: 10, max: 10, example: '802 123 4567' },
  { name: 'Oman', iso: 'OM', dial: '+968', min: 8, max: 8, example: '9212 3456' },
  { name: 'Pakistan', iso: 'PK', dial: '+92', min: 10, max: 10, example: '301 2345678' },
  { name: 'Singapore', iso: 'SG', dial: '+65', min: 8, max: 8, example: '8123 4567' },
  { name: 'South Africa', iso: 'ZA', dial: '+27', min: 9, max: 9, example: '71 123 4567' },
  { name: 'Spain', iso: 'ES', dial: '+34', min: 9, max: 9, example: '612 34 56 78' },
  { name: 'Sri Lanka', iso: 'LK', dial: '+94', min: 9, max: 9, example: '71 234 5678' },
  { name: 'Switzerland', iso: 'CH', dial: '+41', min: 9, max: 9, example: '78 123 45 67' },
];

export const DEFAULT_COUNTRY = COUNTRIES[0];

/**
 * Validate the national number for a given country. Strips spaces, dashes,
 * brackets and a single leading trunk "0", then checks the digit count against
 * the country's expected range.
 */
export function validatePhone(country: Country, raw: string): { ok: boolean; message?: string } {
  const digits = raw.replace(/[^\d]/g, '').replace(/^0+/, '');
  if (!digits) return { ok: false, message: 'Please enter your phone number.' };
  if (digits.length < country.min || digits.length > country.max) {
    const expected =
      country.min === country.max
        ? `${country.min} digits`
        : `${country.min}–${country.max} digits`;
    return {
      ok: false,
      message: `A ${country.name} number should be ${expected} (e.g. ${country.dial} ${country.example}).`,
    };
  }
  return { ok: true };
}
