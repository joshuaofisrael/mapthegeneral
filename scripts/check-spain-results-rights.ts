/**
 * Fails when Spain results data names a non-Interior source while
 * LEGAL_HOLD.MEDIA_ES_RESULTS is active, or when RTVE/El País URLs appear
 * as links/sources in Spain results modules.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { isAllowedSpainResultsUrl, LEGAL_HOLD } from "../src/data/legal-holds";
import { ES_2026_RESULTS } from "../src/data/results/es-2026-generales";

const MEDIA_URL =
  /https?:\/\/[^\s"'`)]*(?:rtve\.es|elpais\.com|epimgs\.com|prisamedia|cadenaser\.com)/i;

const errors: string[] = [];

function checkNoMediaUrls(rel: string) {
  const text = readFileSync(path.join(process.cwd(), rel), "utf8");
  if (MEDIA_URL.test(text)) {
    errors.push(`${rel}: contains RTVE/El País (or related) URL while Spain media results are under rights review`);
  }
}

checkNoMediaUrls("src/data/results/es-2026-generales.ts");
checkNoMediaUrls("src/app/es/[lang]/results/page.tsx");

if (LEGAL_HOLD.MEDIA_ES_RESULTS) {
  if (!isAllowedSpainResultsUrl(ES_2026_RESULTS.source.url)) {
    errors.push(
      `ES_2026_RESULTS.source.url is not an allowed Interior/open-data host: ${ES_2026_RESULTS.source.url}`,
    );
  }
  for (const entry of ES_2026_RESULTS.log) {
    if (!isAllowedSpainResultsUrl(entry.source.url)) {
      errors.push(`ES_2026_RESULTS.log source not allowed: ${entry.source.url}`);
    }
  }
  // While the hold is on, refuse publishing rows without an Interior read time.
  if (ES_2026_RESULTS.rows.length > 0 && !ES_2026_RESULTS.readAt) {
    errors.push("ES_2026_RESULTS has rows but no readAt; refuse publish under MEDIA_ES_RESULTS hold");
  }
}

if (errors.length) {
  console.error(`spain-results-rights: ${errors.length} problem(s)`);
  for (const line of errors) console.error(`  - ${line}`);
  process.exit(1);
}

console.log(
  `spain-results-rights: OK (MEDIA_ES_RESULTS hold=${LEGAL_HOLD.MEDIA_ES_RESULTS}; source=${ES_2026_RESULTS.source.url}; rows=${ES_2026_RESULTS.rows.length})`,
);
