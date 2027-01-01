# Legal hold archive (reversible)

Evidence preserved during the `legal-gate-2027-01` sprint. Do not delete. Release only by flipping the matching flag in `src/data/legal-holds.ts` and restoring publication paths after rights review.

Owner policy (1 Jan 2027): **public facts stay** (seat numbers, who leads, dates, results) in this site’s own layout with attribution and a link. Take down only clearly owned/protected material: copied images/graphics, word-for-word article text, distinctive written analysis, or data under terms that **explicitly prohibit reuse** (cite the clause).

| Hold flag | Status | What is held / not held | Why |
|-----------|--------|-------------------------|-----|
| `LEGAL_HOLD.MEDIA_ES_RESULTS` | **ON** | RTVE / El País (and similar media) results packaging — graphics, article text, media-hosted tables. Interior public figures remain the publish path. | **Cite:** RTVE aviso legal (`https://www.rtve.es/comunes/aviso_legal.html`) reserves reproduction, modification, and public communication of website content and requires prior written authorization. El País legal page returned HTTP 403 here; hold remains preventive. No RTVE/El País election-result datasets or maps were found in the current repo checkout. Rebuild seat/vote facts from Interior Infoelectoral under Ley 37/2007 / datos.gob.es reuse conditions, with source citation and update date. |
| `LEGAL_HOLD.IL_EXIT_POLLS` | **OFF** (released 1 Jan 2027) | Seat-number facts in `src/data/il-2026-exit-polls.json` are published again in `IlExitPolls` as attributed facts (e.g. “Channel 12 exit poll”) with source links in this site’s own table/chart. Archive copy below kept as evidence only. | Owner policy: facts are not owned. Broadcaster graphics and article prose are still not reproduced. |
| `LEGAL_HOLD.EZOIC` | **ON** | Runtime insertion of ezojs / ezoicanalytics scripts | Scripts previously loaded before consent; no Google-certified CMP. `public/ads.txt` seller lines stay. |

Files in this folder are not served by the static export.
