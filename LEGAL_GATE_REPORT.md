# Legal gate report — mapthegeneral.com (2027-01-01)

Branch: `legal-gate-2027-01` (draft PR only; do not merge; do not deploy).  
Operator: Joshua Israel Ventures LLC. Domain: mapthegeneral.com.  
This report does **not** claim zero risk or legal compliance.

## Owner policy revision (1 Jan 2027)

1. **Public facts stay up** — exit-poll seat numbers, results, who leads, dates — in this site’s own layout with attribution (e.g. “Channel 12 exit poll”) and a link. Facts are not owned. Do not reproduce broadcaster graphics or article text.
2. **Take down only clearly owned/protected material** — copied images/graphics, word-for-word article text, distinctive written analysis, or data under terms that explicitly prohibit reuse (**cite the clause**).
3. **Corrections and takedown requests** — `/copyright/#takedown` states that disputed content is reviewed and removed promptly via the contact form.
4. **Ezoic / consent** — unchanged from the original gate (scripts held; Consent Mode + banner keep).
5. **Official results only** — ingest from official electoral bodies; check terms/robots before automation; exit-poll seats stay manual attributed facts (never scraped).

## Official results sources — automated vs manual (checked 1 Jan 2027)

Registry: `src/data/official-results-sources.json`. Fetcher skips `automation=manual`. UI line: `Source: <official body> official results` + link + timestamp.

| id | Official body | Mode | Why |
|----|---------------|------|-----|
| `il-2026-knesset` | Central Elections Committee | **Automated** (CSV) + manual fallback | Official `expc.csv` on `*.bechirot.gov.il`; robots 404/TLS here with no Disallow of `/files/expc.csv`. Live CSV often WAF-blocked outside Israel → hand copy from Committee (`MANUAL.md`). |
| `es-2026-generales` | Ministerio del Interior, Infoelectoral | **Automated** (JSON file only) | robots `Allow: /`; Content-Signal `use=reference`, `ai-train=no`. Ley 37/2007 public-sector reuse. HTML/media packaging still held (`MEDIA_ES_RESULTS`). |
| `au-vic-2026` | Victorian Electoral Commission | **Automated** (JSON file only) | robots Disallow is CMS paths; `/results` not disallowed. No HTML scrape. |
| `ch-2026-11-29` | Federal Statistical Office | **Automated** (JSON file only) | robots empty Disallow. |
| `fi-2027-04-18` | Ministry of Justice (vaalit.fi) | **Automated** (JSON file only) | robots.txt 404 (no crawl ban found). |
| `nz-2026-11-07` | Electoral Commission | **Manual** | robots/host HTTP 403; prior 403 on results host. |
| `ie-2026-seanad` | Houses of the Oireachtas | **Manual** | robots `Disallow: /*?` (cache-buster queries forbidden); no stable official JSON URL. |
| `it-2026-chieti` | Ministero dell’Interno (Eligendo) | **Manual** | robots.txt returned HTML; no JSON URL configured. |
| `pl-2026-senat-20` | Państwowa Komisja Wyborcza | **Manual** | robots.txt returned HTML; no JSON URL configured. |
| `tw-2026-local` | Central Election Commission | **Manual** | robots.txt HTTP 403. |
| `ee-2027-03-07` | National Electoral Service | **Manual** | Drupal robots Disallow set; no robots-safe JSON URL listed. |
| `nl-2027-03-17` | Kiesraad | **Manual** | robots fetch failed SSL verification here. |
| IL exit polls | Broadcasters (seat facts only) | **Manual** | Entered/restated seat numbers with “Channel 12 exit poll”-style attribution; **not scraped**. |

### Stays up (this revision)

| Content | Why it stays |
|---------|--------------|
| Israeli broadcaster exit-poll **seat numbers** in `IlExitPolls` (own table/SVG bars) | Public facts; attributed with “{Channel} exit poll” labels + source links; no broadcaster graphics/text |
| Spain **Interior / Infoelectoral** results path (empty awaiting table) | Official public-sector figures under Ley 37/2007 reuse when published |
| First-party AI heroes / OG art with “AI-generated image” caption | Not third-party election graphics |
| Consent gating (gtag after Accept, GPC, Cookie settings, `page_location` strip) | EEA/ePrivacy remediation kept |
| Legal pages, ads.txt seller lines, CF beacon (as disclosed) | Brief: keep IDs; gate scripts not delete authorization |

### Comes down / stays withheld (this revision)

| Content | Why |
|---------|-----|
| RTVE / El País (and similar) **copied results packaging** — graphics, article prose, media-hosted tables if ever added | **Cite:** RTVE aviso legal (`https://www.rtve.es/comunes/aviso_legal.html`) reserves reproduction, modification, and public communication of website content and requires **prior written authorization**. Preventive `LEGAL_HOLD.MEDIA_ES_RESULTS=true` (no such assets found in repo). |
| Ezoic **runtime scripts** (`ezojs` / `ezoicanalytics`) | No Google-certified CMP; ePrivacy/consent risk. ads.txt kept. `LEGAL_HOLD.EZOIC=true`. |
| Broadcaster **graphics** and **word-for-word article text** for IL exit polls | Owned/protected presentation — not reproduced; only seat facts + attribution |

### Minimized deletions

`LEGAL_HOLD.IL_EXIT_POLLS` flipped **false**; hold UI removed; factual seat tables restored. Archive under `_legal_hold/` retained as evidence only (not served).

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
| mapthegeneral.com | `/es/en/results/`, `/es/es/results/` | P0 rights: RTVE/El País owned packaging vs Interior facts | P0 | Repo has **no** RTVE/El País results datasets, maps, or image assets. `es-2026-generales.ts` awaiting Interior. RTVE aviso legal (fetched 2027-01-01) requires prior written authorization for site content reuse. El País aviso-legal URL HTTP 403 here. | Keep `LEGAL_HOLD.MEDIA_ES_RESULTS=true` citing RTVE clause; allowlist + `check-spain-results-rights.ts`; Interior-only publish path | `spain-results-rights: OK` | Counsel: Interior citation wording before first live count. |
| mapthegeneral.com | Spain map/image assets | Copied RTVE/El País maps or photos | P0 | Heroes/OG are first-party AI (`asset-rights.json`); no third-party Spain election maps found | no finding for copied media maps/images | license-manifest | Monitor live-only assets when CF access available. |
| mapthegeneral.com | `/il/en/results/`, `/il/he/results/` | Exit-poll seat facts previously over-held | P0 → revised | Seat numbers are public facts; JSON attributes Kan/Ch12/Ch13 via source URLs | **Un-hold:** `LEGAL_HOLD.IL_EXIT_POLLS=false`; restore own table/chart; labels like “Channel 12 exit poll” + links; **manual entry only** (`ingestion: manual`); no scrape/graphics/article text | election-law + official-adapters | Monitor takedown requests via `/copyright/#takedown`. |
| mapthegeneral.com | results feeds | Must use official bodies; terms/robots before automation | P0 | See official-results table above | Registry + fetcher gate; attribution `Source: … official results` + timestamp; NZ source re-pointed to Electoral Commission (RNZ path dropped) | `test:official-adapters` PASS | Re-check robots when enabling a currently-manual host. |
| mapthegeneral.com | `/copyright/#takedown` | Need clear corrections/takedown contact | P1 | Contact form existed; heading was not explicit | Added **Corrections and takedown requests** (`#takedown`); prompt review/removal; facts-vs-owned framing | legal-pages check | none for this sprint |
| mapthegeneral.com | sitewide HTML head | Ezoic scripts before consent; no CMP | P0 (EEA/ePrivacy) | Prior every-page script stamp | Keep `LEGAL_HOLD.EZOIC=true`; ads.txt kept; privacy/advertising updated | consent-test: no Ezoic requests | Joshua: certified CMP before releasing Ezoic |
| mapthegeneral.com | `/consent.js` | GPC / query strip / withdraw label | P0/P1 | Prior gaps | GPC denied; `page_location` strip; “Cookie settings”; gtag after Accept only | consent-test PASS (local) | Live retest after CF access; hydration #418 — see #263 |
| mapthegeneral.com | `/privacy/`, `/advertising/` | Policy said Ezoic loads every page | P0 | Text vs hold mismatch | Hold + CMP gap described | legal-pages | Counsel after CMP choice |
| mapthegeneral.com | Trust / legal pages | Operator naming / ads.txt | P1 | LLC named; ads.txt present | left intact | `check-legal-pages.mjs` | none |
| mapthegeneral.com | `/`, `/es/en/results/`, `/privacy/` | WCAG 2.2 AA target (automated) | P1 | axe-core | no serious/critical | `test-a11y.mjs` | Manual review still required |
| mapthegeneral.com | CF Web Analytics beacon | Always-on cookieless | monitor | Disclosed | left intact | export | Counsel if necessity challenged |
| mapthegeneral.com | US live-update editorial summaries | Media reporting summaries | monitor | Attributed; not Spain P0 | not held | n/a | Counsel if heavily re-exposed |

## Tests actually run (after 1 Jan 2027 policy revision)

| test | command / method | result |
|------|------------------|--------|
| Build + postbuild gates | `npm run build` (Next export + stamps); `npx tsx scripts/check-spain-results-rights.ts`; `npx tsx scripts/check-election-law.ts` | PASS — spain-results-rights OK; election-law OK with restored IL exit-poll UI; Ezoic hold stamp active |
| Consent | `node scripts/test-consent.mjs` against local `out/` | PASS — no gtag/Ezoic before consent or after reject/GPC; gtag after Accept; Ezoic withheld. Live CF-blocked. |
| Accessibility | `node scripts/test-a11y.mjs` (axe-core: `/`, `/es/en/results/`, `/privacy/`) | no serious/critical finding |
| Legal pages | `node scripts/check-legal-pages.mjs` | no finding; `/copyright/` includes Corrections and takedown requests |
| License manifest | `license-manifest.csv` | updated for IL facts release + RTVE clause cite + official-sources registry |
| Official adapters | `npm run test:official-adapters` | PASS — CEC CSV sample + k25 fixture; ES/IE schema-1 sample payloads; automation flags |

## Unresolved (owners)

1. **Joshua** — Google-certified CMP before any EEA/UK/CH personalized (or scripted) ads; keep `LEGAL_HOLD.EZOIC` until then.  
2. **Counsel** — Interior reuse attribution text for first Spain count; confirm RTVE clause application if live-only media copies surface.  
3. **Qualified engineer** — consent banner survival under React hydration #418 on static export; live consent retest once Cloudflare challenge is passable.  
4. **This agent** — could not verify live HTML vs repo (CF 403); could not read El País legal page (403).

## Reversible holds

Flip flags in `src/data/legal-holds.ts` (`EZOIC`, `MEDIA_ES_RESULTS`, `IL_EXIT_POLLS`). Archives under `_legal_hold/`. No destructive deletion of evidence.
