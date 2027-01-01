/**
 * Reversible legal holds for the 2027-01 legal-gate sprint.
 * Owner policy (1 Jan 2027): public facts (seat numbers, who leads, dates, results)
 * may stay up in our own layout with attribution and a link. Take down only clearly
 * owned/protected material: copied images/graphics, word-for-word article text,
 * distinctive written analysis, or data under terms that explicitly prohibit reuse.
 * Flip a flag to false to release a hold. Do not deploy from this branch without
 * owner approval.
 */
export const LEGAL_HOLD = {
  /**
   * Ezoic ad/analytics scripts. No Google-certified CMP is configured on this site.
   * Keep ads.txt and IDs; withhold script insertion until consent + CMP review.
   */
  EZOIC: true,
  /**
   * Spain election results copied from RTVE, El País, or similar media.
   * RTVE aviso legal (https://www.rtve.es/comunes/aviso_legal.html) reserves
   * reproduction, modification, and public communication of website content and
   * requires prior written authorization — that is an explicit reuse prohibition.
   * Publish figures only from Ministerio del Interior / Infoelectoral under
   * public-sector reuse terms, with required attribution. Public seat/vote facts
   * from Interior are fine; media article prose and graphics stay down.
   */
  MEDIA_ES_RESULTS: true,
  /**
   * Israel TV exit-poll seat numbers as attributed facts in our own table.
   * Owner policy 1 Jan 2027: facts are not owned; keep numbers with attribution
   * (e.g. “Channel 12 exit poll”) and a source link. Do not reproduce broadcaster
   * graphics or article text. Hold released.
   */
  IL_EXIT_POLLS: false,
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
