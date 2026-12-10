export const LINKEDIN_URL = "https://www.linkedin.com/company/qgritai/";
export const CONTACT_PATH = "/contact";

/** Accepts only an https booking page (Cal.com, Calendly, Google Calendar and similar). */
export function resolveBookingUrl(value: string | undefined): string {
  if (!value) return CONTACT_PATH;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" ? url.toString() : CONTACT_PATH;
  } catch {
    return CONTACT_PATH;
  }
}

export const BOOKING_URL = resolveBookingUrl(process.env.NEXT_PUBLIC_BOOKING_URL);
export const isExternalBooking = BOOKING_URL !== CONTACT_PATH;

const GA_ID = /^G-[A-Z0-9]{4,16}$/;
const LINKEDIN_PARTNER_ID = /^\d{4,12}$/;

export function analyticsIds(env: { ga?: string; linkedin?: string }) {
  return {
    ga: env.ga && GA_ID.test(env.ga.trim()) ? env.ga.trim() : undefined,
    linkedin: env.linkedin && LINKEDIN_PARTNER_ID.test(env.linkedin.trim()) ? env.linkedin.trim() : undefined,
  };
}
