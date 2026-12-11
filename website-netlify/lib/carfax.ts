/**
 * CARFAX Canada report links.
 *
 * A report is only offered to shoppers when its link is a secure (https)
 * address on CARFAX Canada's own website. Anything else is treated as "no
 * report", so a mistyped or unofficial link can never appear behind a
 * "View CARFAX Report" button. The website links to the official report and
 * never copies or reproduces its contents.
 */
const CARFAX_HOST = /(^|\.)carfax\.ca$/i;

/** Returns the cleaned-up link, or null when it is not an official CARFAX Canada address. */
export function validCarfaxUrl(value: string | null | undefined): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || !CARFAX_HOST.test(url.hostname) || url.username || url.password) return null;
    return url.toString();
  } catch {
    return null;
  }
}
