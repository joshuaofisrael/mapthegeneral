import { GA_CONSENT_INLINE, GA_GTAG_SRC } from "@/lib/google-analytics";

export { CONSENT_STORAGE_KEY, GA_MEASUREMENT_ID } from "@/lib/google-analytics";

/**
 * Sitewide head tags. gtag.js loads on every visit. Consent defaults run in the
 * blocking script before the library, and a stored Reject is applied before config.
 * public/consent.js only updates consent when the visitor clicks Accept or Reject.
 */
export function GoogleAnalyticsHead() {
  return (
    <>
      <script data-ga-loader="1" dangerouslySetInnerHTML={{ __html: GA_CONSENT_INLINE }} />
      <script async data-ga-loader="1" src={GA_GTAG_SRC} />
      <script data-ga-loader="1" defer src="/consent.js" />
    </>
  );
}

/** Control that reopens the cookie banner (handled by public/consent.js). */
export function CookieChoicesButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className ?? "consent-link"} data-consent-open="1">
      Cookie choices
    </button>
  );
}
