import { LEGAL_HOLD } from "@/data/legal-holds";

/**
 * Ezoic JavaScript integration (same header block as mapthemidterms.com PR #88).
 * Inserted at the very start of <head> on every exported HTML page, before the
 * GA4 tag, only when LEGAL_HOLD.EZOIC is false. No Ezoic ad placeholders are
 * added. Ezoic's Gatekeeper CMP is not loaded by this site.
 *
 * While LEGAL_HOLD.EZOIC is true, scripts are withheld (ads.txt seller lines stay).
 * Releasing the hold still needs a Google-certified CMP for EEA/UK/CH personalised ads.
 */
export const EZOIC_HEAD_BLOCK = `<script async src="//www.ezojs.com/ezoic/sa.min.js"></script>
<script>
    window.ezstandalone = window.ezstandalone || {};
    ezstandalone.cmd = ezstandalone.cmd || [];
</script>
<script async src="//ezoicanalytics.com/analytics.js"></script>`;

const EZOIC_SCRIPT_RE =
  /\s*<script\b[^>]*\bsrc=["']\/\/(?:www\.)?ezojs\.com\/ezoic\/sa\.min\.js["'][^>]*>\s*<\/script>\s*/gi;
const EZOIC_ANALYTICS_RE =
  /\s*<script\b[^>]*\bsrc=["']\/\/ezoicanalytics\.com\/analytics\.js["'][^>]*>\s*<\/script>\s*/gi;
const EZOIC_INLINE_RE =
  /\s*<script>\s*window\.ezstandalone\s*=\s*window\.ezstandalone\s*\|\|\s*\{\};[\s\S]*?<\/script>\s*/gi;

/** Remove previously stamped Ezoic blocks (reversible hold). */
export function stripEzoicHead(html: string): string {
  return html.replace(EZOIC_SCRIPT_RE, "").replace(EZOIC_ANALYTICS_RE, "").replace(EZOIC_INLINE_RE, "");
}

export function insertEzoicHead(html: string): string {
  if (LEGAL_HOLD.EZOIC) return stripEzoicHead(html);
  if (html.includes("ezojs.com/ezoic/sa.min.js")) return html;
  const m = /<head[^>]*>/i.exec(html);
  if (!m) return html;
  const at = m.index + m[0].length;
  // Keep <meta charset> first if it opens <head>.
  const rest = html.slice(at);
  const cs = /^\s*<meta charset="[^"]*"\s*\/?>/i.exec(rest);
  const pos = cs ? at + cs[0].length : at;
  return html.slice(0, pos) + EZOIC_HEAD_BLOCK + html.slice(pos);
}
