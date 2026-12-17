/**
 * What other pages may put in an enquiry. Links carry short codes, and the form
 * turns them into words from its own lists, so a link cannot supply text.
 */

const MBPS = 4;
export const RECORDING = {
  mbps: MBPS,
  cameras: [1, 64],
  days: [7, 90],
  hours: [1, 24],
} as const;

export const terabytes = (cameras: number, days: number, hours: number) =>
  (cameras * MBPS * 3600 * hours * days) / 8 / 1_000_000;

export const formatTerabytes = (total: number) => `${total < 10 ? total.toFixed(1) : Math.round(total)} TB`;

/** Link to the form, which opens on the form itself on small screens. */
export const enquiryHref = (params: Record<string, string | number>) =>
  `/contact?${Object.entries(params)
    .map(([key, value]) => `${key}=${value}`)
    .join("&")}#enquiry`;

/** A whole number inside the slider's range, or nothing. */
export function inRange(value: string | null, [min, max]: readonly [number, number]) {
  if (!value || !/^\d{1,3}$/.test(value)) return null;
  const number = Number(value);
  return number >= min && number <= max ? number : null;
}
