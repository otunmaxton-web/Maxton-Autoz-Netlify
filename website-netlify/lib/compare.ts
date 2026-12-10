/**
 * Side-by-side vehicle comparison.
 *
 * The vehicles being compared are carried in the page address
 * (for example /compare?ids=rdx-2016,escape-2014), so a comparison can be
 * shared as a link and nothing is stored in the visitor's browser.
 */
export const MAX_COMPARE = 3;

/** Keeps known vehicle ids only, without repeats, up to the maximum. */
export function cleanCompareIds(ids: string[], knownIds: string[]): string[] {
  return Array.from(new Set(ids))
    .filter((id) => knownIds.includes(id))
    .slice(0, MAX_COMPARE);
}

/** "/compare?ids=rdx-2016,escape-2014" */
export function compareHref(ids: string[]): string {
  return ids.length > 0 ? `/compare?ids=${ids.join(",")}` : "/compare";
}
