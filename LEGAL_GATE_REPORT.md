# Legal gate report — mapthegeneral.com (2027-01-01)

Branch: `legal-gate-2027-01` (draft PR only; do not merge; do not deploy).  
Operator: Joshua Israel Ventures LLC. Domain: mapthegeneral.com.  
This report does **not** claim zero risk or legal compliance.

## Overlapping open PRs (listed; not merged)

| PR | Branch | Relevance |
|----|--------|-----------|
| [#262](https://github.com/joshuaofisrael/mapthegeneral/pull/262) | `cursor/ga4-consent-mode-340e` | Overlaps consent: loads gtag before Accept with cookieless pings. This gate keeps the more conservative “no gtag until Accept” model and does not adopt #262. |
| [#265](https://github.com/joshuaofisrael/mapthegeneral/pull/265) | `cursor/mirror-midterms-architecture-925a` | Navigation/trust pages; low direct overlap. |
| [#264](https://github.com/joshuaofisrael/mapthegeneral/pull/264) | `cursor/next-elections-lead-e88a` | Homepage calendar lead; no rights overlap. |
| [#263](https://github.com/joshuaofisrael/mapthegeneral/pull/263) | `cursor/fix-blank-hydration-24a4` | Hydration blanking; related to observed React #418 wiping early consent banner DOM. |
| [#261](https://github.com/joshuaofisrael/mapthegeneral/pull/261) | `cursor/gsc-canonical-redirects-6c6a` | Redirects only. |
| [#260](https://github.com/joshuaofisrael/mapthegeneral/pull/260) | `cursor/ch-content-quality-25e0` | Switzerland content; no Spain rights overlap. |

## Live vs repo

Automated HTTPS fetches to `https://mapthegeneral.com/*` returned Cloudflare managed-challenge HTML (HTTP 403) from this environment. Live HTML could not be diffed here. Repo-side holds and consent changes are in this branch. If live-only content exists ahead of the repo, port these holds after approve/deploy.

## Issue table

| domain | exact URL | observed issue | priority | current evidence | fix made | test results | unresolved requirement / owner |
|--------|-----------|----------------|----------|------------------|----------|--------------|--------------------------------|
| mapthegeneral.com | `/es/en/results/`, `/es/es/results/` | P0 rights check: RTVE/El País election results data | P0 | Repo checkout has **no** RTVE/El País results datasets, maps, or image assets. `src/data/results/es-2026-generales.ts` is `awaiting` with empty `rows`, source `https://www.infoelectoral.interior.gob.es/`. RTVE aviso legal (fetched 2027-01-01) reserves reproduction without prior written authorization. El País aviso-legal URL returned HTTP 403 here. | `LEGAL_HOLD.MEDIA_ES_RESULTS=true`; Spain results allowlist + `scripts/check-spain-results-rights.ts` in postbuild; page copy states Interior-only / no RTVE or El País figures; rebuild path = Interior Infoelectoral under Ley 37/2007 reuse (cite source + update date). Evidence folder `_legal_hold/README.md`. | `spain-results-rights: OK`; build green | Counsel: confirm Interior reuse citation wording before first live count. Joshua: if live site ever published RTVE/El País-derived tables, port hold + rebuild from Interior. |
| mapthegeneral.com | Spain map/image assets | Copied RTVE/El País maps or photos | P0 | `public/images/heroes/es*` and `public/images/og/es.webp` are AI-generated first-party heroes (`data/review/asset-rights.json`); `CountryHero` figcaption “AI-generated image”. No third-party Spain election map images found. | no finding for copied RTVE/El País maps/images in repo; AI label already present | license-manifest rows; visual caption present in component | Monitor live-only assets when CF access available. |
| mapthegeneral.com | `/il/en/results/`, `/il/he/results/` | Media-copied TV seat-sample tables without written reuse rights | P0 | `src/data/il-2026-exit-polls.json` copies Kan/Ch12/Ch13 seat maps via Times of Israel / Israel Hayom URLs; attribution ≠ permission. | `LEGAL_HOLD.IL_EXIT_POLLS=true`; UI withholds tables, keeps required bilingual disclaimer; archive `_legal_hold/il-2026-exit-polls.json` | election-law check passes with hold UI | Counsel/Joshua: written license or delete permanently; prefer CEC-only figures. |
| mapthegeneral.com | sitewide HTML head | Ezoic `ezojs` / `ezoicanalytics` loaded before consent; no Google-certified CMP | P0 (EEA/ePrivacy, Spain audience) | `src/lib/ezoic.ts` previously inserted scripts on every export; privacy said scripts load on every page; Gatekeeper CMP not loaded. | `LEGAL_HOLD.EZOIC=true`; stamp strips/withholds scripts; `ads.txt` kept; privacy + advertising updated 1 Jan 2027; banner notes ads scripts stay off | consent-test: no Ezoic requests on first load / reject / GPC / Accept; ezoic stamp hold active | Joshua: certified CMP before releasing Ezoic; until then keep hold. Non-personalized-only config still needs CMP review for EEA ads. |
| mapthegeneral.com | `/consent.js` | GPC and query stripping incomplete; withdraw label | P0/P1 | Prior consent.js: no GPC; gtag `config` lacked `page_location` strip; EN footer said “Cookie choices”. | GPC → denied; `page_location`/`page_path` without query; EN “Cookie settings”; Consent Mode defaults denied until Accept; gtag still only after Accept | consent-test PASS (local); source checks for GPC/page_location/Cookie settings | Live consent retest after CF access. Hydration #418 can remove early banner DOM (see #263); footer reopen may need hardening — owner engineer. |
| mapthegeneral.com | `/privacy/`, `/advertising/` | Policy said Ezoic loads on every page while CMP absent | P0 | Privacy Advertising section previously: “loads scripts … on every page”. | Text updated to describe hold + CMP gap; advertising page same | legal-pages: no finding | Counsel: review EEA wording after CMP choice. |
| mapthegeneral.com | `/`, `/privacy/`, `/terms/`, `/imprint/`, `/copyright/`, `/disclaimer/`, `/advertising/`, `/contact/` | Legal pages / operator naming / ads.txt | P1 | LLC named on imprint/privacy/terms; ads.txt present | no finding (left intact; ads gated not deleted) | `check-legal-pages.mjs`: no finding | none for this sprint |
| mapthegeneral.com | `/`, `/es/en/results/`, `/privacy/` | WCAG 2.2 AA target (automated) | P1 | axe-core on three pages | no serious/critical axe finding | `test-a11y.mjs`: 0 serious/critical | Manual keyboard/screenreader still required — qualified a11y review. Automation ≠ conformance. |
| mapthegeneral.com | Cloudflare Web Analytics beacon | Always-on cookieless beacon | monitor | `layout.tsx` beacon token present; disclosed as cookieless | left intact per brief (keep CF beacon IDs) | observed in export | Counsel: confirm necessity classification for EEA if challenged. |
| mapthegeneral.com | `src/data/us-2026-live-updates.json` | Editorial summaries of AP/Guardian race calls | monitor | Attributed media reporting, not Spain P0 | not held this sprint (out of Spain P0 focus); recorded in license-adjacent notes | n/a | Counsel if US midterms pages are re-exposed heavily. |

## Tests actually run

| test | command / method | result |
|------|------------------|--------|
| Build + postbuild gates | `npm run build` | PASS (incl. spain-results-rights, ga loader without inline gtag, ezoic hold, election-law, legal-hold) |
| Consent (US + EEA-like + GPC + Accept) | `node scripts/test-consent.mjs` against local `out/` | PASS — no gtag/Ezoic before consent or after reject/GPC; gtag after Accept; Ezoic withheld; consent.js has Cookie settings / GPC / page_location strip. Live CF-blocked. |
| Accessibility | `node scripts/test-a11y.mjs` (axe-core: `/`, `/es/en/results/`, `/privacy/`) | no serious/critical finding |
| Legal pages | `node scripts/check-legal-pages.mjs` | no finding |
| License manifest | `license-manifest.csv` | completed for outside/first-party assets reviewed |

## Unresolved (owners)

1. **Joshua** — Google-certified CMP before any EEA/UK/CH personalized (or scripted) ads; keep `LEGAL_HOLD.EZOIC` until then.  
2. **Counsel** — Interior reuse attribution text for first Spain count; RTVE/El País if any live-only copies surface; IL exit-poll license vs permanent removal.  
3. **Qualified engineer** — consent banner survival under React hydration #418 on static export; live consent retest once Cloudflare challenge is passable.  
4. **This agent** — could not verify live HTML vs repo (CF 403); could not read El País legal page (403).

## Reversible holds

Flip flags in `src/data/legal-holds.ts` (`EZOIC`, `MEDIA_ES_RESULTS`, `IL_EXIT_POLLS`). Archives under `_legal_hold/`. No destructive deletion of evidence.
