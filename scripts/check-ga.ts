/**
 * Fails the build when an HTML page lacks the unconditional Google tag.
 * gtag.js is in the head. public/consent.js must not inject it, and must not
 * set a ga-disable flag. Noindex pages and redirect stubs are included.
 * Files with no <head> (the Google site-verification token) are not pages.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { htmlHead } from "../src/lib/adsense";
import {
  CONSENT_STORAGE_KEY,
  GA_CONSENT_REGION_CODES,
  GA_MEASUREMENT_ID,
  GA_WINDOW_ID,
  htmlHasGaLoader,
} from "../src/lib/google-analytics";

const OUT = path.join(process.cwd(), "out");
const GTAG_SRC = "googletagmanager.com/gtag/js";
const errors: string[] = [];

let pages = 0;
let noindex = 0;
let nonDocuments = 0;

function walk(dir: string) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== "_next") walk(full);
      continue;
    }
    if (!name.endsWith(".html")) continue;
    const html = readFileSync(full, "utf8");
    if (htmlHead(html) === null) {
      nonDocuments++;
      continue;
    }
    pages++;
    const rel = path.relative(OUT, full);
    const unindexed = /noindex/i.test(html);
    if (unindexed) noindex++;
    if (!htmlHasGaLoader(html)) {
      errors.push(`${rel}: missing unconditional GA tag (${GA_MEASUREMENT_ID}, consent defaults, /consent.js)`);
    }
    if (html.includes("ga-disable-")) {
      errors.push(`${rel}: sets a ga-disable flag`);
    }
    if (/type\s*=\s*["']text\/plain["']/i.test(html) && html.includes(GTAG_SRC)) {
      errors.push(`${rel}: gtag.js is behind a text/plain loader`);
    }
    if (/ad_storage\s*:\s*['"]granted['"]/.test(html)) {
      errors.push(`${rel}: grants ad_storage`);
    }
  }
}

if (!existsSync(OUT)) {
  console.error("ga: out/ is missing. Run next build first.");
  process.exit(1);
}

if (new Set(GA_CONSENT_REGION_CODES).size !== GA_CONSENT_REGION_CODES.length) {
  errors.push("duplicate consent region codes");
}

walk(OUT);

const consentPath = path.join(OUT, "consent.js");
if (!existsSync(consentPath)) {
  errors.push("consent.js is missing from out/");
} else {
  const js = readFileSync(consentPath, "utf8");
  if (!js.includes(CONSENT_STORAGE_KEY)) errors.push("consent.js does not use the consent storage key");
  if (!js.includes("analytics_storage")) errors.push("consent.js does not update analytics_storage");
  if (!js.includes("consent") || !js.includes("update")) errors.push("consent.js does not call consent update");
  if (js.includes(GTAG_SRC)) errors.push("consent.js still injects gtag.js");
  if (js.includes("ga-disable-")) errors.push("consent.js sets a ga-disable flag");
  if (js.includes("text/plain")) errors.push("consent.js uses a text/plain loader");
  if (js.includes(GA_MEASUREMENT_ID)) {
    errors.push("consent.js hard-codes the measurement id; pages must supply it");
  }
  if (!js.includes(GA_WINDOW_ID) && !js.includes("gtag")) {
    errors.push("consent.js does not call gtag");
  }
  if (/ad_storage['"]?\s*:\s*['"]granted/.test(js)) errors.push("consent.js grants ad storage");
  if (/joshua israel/i.test(js)) errors.push("consent.js names the owner");
}

if (errors.length) {
  console.error(`ga: ${errors.length} problem(s)`);
  for (const line of errors.slice(0, 40)) console.error(`  - ${line}`);
  process.exit(1);
}

console.log(
  `ga: ${pages} pages include the unconditional tag (${GA_MEASUREMENT_ID}, consent defaults, /consent.js), including ${noindex} noindex pages; ${nonDocuments} non-documents skipped.`,
);
