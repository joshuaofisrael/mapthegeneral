/**
 * Reversible legal holds for the 2027-01 legal-gate sprint.
 * Flip a flag to false (and restore any `_legal_hold/` file) to release a hold.
 * Do not delete evidence; do not deploy from this branch without owner approval.
 */
export const LEGAL_HOLD = {
  /**
   * Ezoic ad/analytics scripts. No Google-certified CMP is configured on this site.
   * Keep ads.txt and IDs; withhold script insertion until consent + CMP review.
   */
  EZOIC: true,
  /**
   * Spain election results copied from media (RTVE, El País, or similar).
   * Publish only figures read from Ministerio del Interior / Infoelectoral under
   * public-sector reuse terms, with required attribution.
   */
  MEDIA_ES_RESULTS: true,
  /**
   * Israel TV seat-sample tables copied from broadcaster reports via secondary media.
   * No written commercial reuse rights found; withhold until rights review.
   */
  IL_EXIT_POLLS: true,
} as const;

export type LegalHoldKey = keyof typeof LEGAL_HOLD;

/** Hosts allowed as Spain live-results sources while MEDIA_ES_RESULTS is held. */
export const SPAIN_RESULTS_ALLOWED_HOSTS = [
  "infoelectoral.interior.gob.es",
  "resultados.interior.gob.es",
  "elecciones.mir.es",
  "www.interior.gob.es",
  "interior.gob.es",
  "datos.gob.es",
] as const;

export function isAllowedSpainResultsUrl(url: string): boolean {
  try {
    const host = new URL(url).hostname.toLowerCase();
    return SPAIN_RESULTS_ALLOWED_HOSTS.some((allowed) => host === allowed || host.endsWith(`.${allowed}`));
  } catch {
    return false;
  }
}
