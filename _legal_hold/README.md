# Legal hold archive (reversible)

Evidence preserved during the `legal-gate-2027-01` sprint. Do not delete. Release only by flipping the matching flag in `src/data/legal-holds.ts` and restoring publication paths after rights review.

| Hold flag | What is held | Why |
|-----------|--------------|-----|
| `LEGAL_HOLD.MEDIA_ES_RESULTS` | Any Spain election results not sourced from Ministerio del Interior / Infoelectoral | RTVE aviso legal reserves reproduction without prior written authorization. El País legal pages were not readable from this environment (HTTP 403). No RTVE/El País election-result datasets or maps were found in the current repo checkout; the hold blocks adding them. Rebuild from Interior open results under Spanish public-sector reuse terms (Ley 37/2007 / datos.gob.es reuse conditions), with source citation and update date. |
| `LEGAL_HOLD.IL_EXIT_POLLS` | `il-2026-exit-polls.json` (copy below) | Structured TV seat samples copied from named media reports; attribution is not permission. |
| `LEGAL_HOLD.EZOIC` | Runtime insertion of ezojs / ezoicanalytics scripts | Scripts previously loaded before consent; no Google-certified CMP. `public/ads.txt` seller lines stay. |

Files in this folder are not served by the static export.
