/**
 * Google Analytics 4 for mapthegeneral.com (Consent Mode v2, advanced).
 * gtag.js is in every HTML head. Analytics cookies are denied in the EEA,
 * the UK, Switzerland, Iceland, Liechtenstein and Norway until Accept.
 * Elsewhere analytics storage is granted unless the visitor has chosen Reject.
 * Ad storage stays denied. The measurement ID stays G-ZFR5N4M7PY.
 */
import { htmlHead } from "./adsense";

export const GA_MEASUREMENT_ID = "G-ZFR5N4M7PY";

/** localStorage key that remembers the visitor's analytics choice ("granted" or "denied"). */
export const CONSENT_STORAGE_KEY = "mtg-analytics-consent";

/** Window property set beside the tag. Must match the inline snippet. */
export const GA_WINDOW_ID = "__mtgGaId";

/**
 * EEA countries (the 27 EU member states plus Iceland, Liechtenstein and Norway),
 * then the United Kingdom and Switzerland. Region-specific consent default.
 */
export const GA_CONSENT_REGION_CODES = [
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
  "IS",
  "LI",
  "NO",
  "GB",
  "CH",
] as const;

export const GA_GTAG_SRC = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

const REGION_LIST = GA_CONSENT_REGION_CODES.map((code) => `'${code}'`).join(",");

/**
 * Blocking commands queued before gtag.js runs.
 * The region default is first. A stored Reject updates analytics to denied before config.
 */
export const GA_CONSENT_INLINE = `window.${GA_WINDOW_ID}='${GA_MEASUREMENT_ID}';
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:[${REGION_LIST}],wait_for_update:500});
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
try{var mtgConsent=localStorage.getItem('${CONSENT_STORAGE_KEY}');if(mtgConsent==='denied'){gtag('consent','update',{analytics_storage:'denied'});}else if(mtgConsent==='granted'){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}
gtag('set','ads_data_redaction',true);
gtag('set','url_passthrough',false);
gtag('js',new Date());
gtag('config','${GA_MEASUREMENT_ID}',{allow_google_signals:false,allow_ad_personalization_signals:false});`;

export const GA_INLINE_SCRIPT = `<script data-ga-loader="1">${GA_CONSENT_INLINE}</script>`;

export const GA_GTAG_SCRIPT = `<script async data-ga-loader="1" src="${GA_GTAG_SRC}"></script>`;

export const GA_CONSENT_SCRIPT = `<script data-ga-loader="1" defer src="/consent.js"></script>`;

/** Head tags for static documents, including noindex redirect stubs. Inline consent, then gtag.js. */
export const GA_HEAD_TAGS = `${GA_INLINE_SCRIPT}\n${GA_GTAG_SCRIPT}\n${GA_CONSENT_SCRIPT}`;

const SCRIPT_RE = /<script\b[^>]*>[\s\S]*?<\/script>\r?\n?/gi;
const CHARSET_RE = /<meta\b[^>]*\bcharset\b[^>]*>/i;
const EZOIC_MARK = "ezoicanalytics.com/analytics.js";

function isGaScript(tag: string): boolean {
  return (
    /data-ga-loader\s*=\s*["']1["']/i.test(tag) ||
    /googletagmanager\.com\/gtag\/js/i.test(tag) ||
    /\/consent\.js/i.test(tag) ||
    /window\.__mtgGaId\s*=/.test(tag)
  );
}

export function stripGaTags(html: string): string {
  return html.replace(SCRIPT_RE, (tag) => (isGaScript(tag) ? "" : tag));
}

function insertAt(html: string, pos: number): string {
  const prefix = html.slice(0, pos);
  const suffix = html.slice(pos);
  const lead = prefix.endsWith("\n") ? "" : "\n";
  const trail = suffix.startsWith("\n") || suffix.startsWith("\r") ? "" : "\n";
  return prefix + lead + GA_HEAD_TAGS + trail + suffix;
}

/**
 * Put the tag immediately after the charset meta, or after the Ezoic block when
 * that block is already in the head. Ezoic is stamped after this and inserts
 * itself between charset and these tags, so the measurement id stays after Ezoic.
 */
export function insertGaTags(html: string): string {
  const ezoic = html.indexOf(EZOIC_MARK);
  if (ezoic !== -1) {
    const close = html.indexOf("</script>", ezoic);
    if (close !== -1) return insertAt(html, close + "</script>".length);
  }
  const charset = CHARSET_RE.exec(html);
  if (charset) return insertAt(html, charset.index + charset[0].length);
  return html.replace(/<head\b[^>]*>/i, (match) => `${match}\n${GA_HEAD_TAGS}`);
}

/** True when the head already has the unconditional tag, both consent defaults, and consent.js. */
export function htmlHasGaLoader(html: string): boolean {
  const head = htmlHead(html);
  if (head === null) return false;
  const regionDefault = head.indexOf("analytics_storage:'denied'");
  const grantedDefault = head.indexOf("analytics_storage:'granted'");
  const storedReject = head.indexOf("mtgConsent==='denied'");
  const config = head.indexOf("gtag('config'");
  if (regionDefault < 0 || grantedDefault < 0 || storedReject < 0 || config < 0) return false;
  if (!(regionDefault < grantedDefault && grantedDefault < storedReject && storedReject < config)) return false;
  if (!head.includes("wait_for_update:500")) return false;
  if (!head.includes(GA_GTAG_SRC)) return false;
  if (!head.includes(CONSENT_STORAGE_KEY)) return false;
  for (const code of GA_CONSENT_REGION_CODES) {
    if (!head.includes(`'${code}'`)) return false;
  }
  return /<script\b[^>]*\bsrc=["']\/consent\.js["'][^>]*>/i.test(head);
}

/**
 * Insert or replace the Google tag. Files with no head (the Google verification token) are left alone.
 * Does not add or remove AdSense or Ezoic tags.
 */
export function ensureGaHead(html: string): string {
  if (htmlHead(html) === null) return html;
  const next = insertGaTags(stripGaTags(html));
  return next === html ? html : next;
}
