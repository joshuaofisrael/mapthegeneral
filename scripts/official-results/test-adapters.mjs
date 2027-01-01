/**
 * Adapter tests with saved sample payloads.
 *   node scripts/official-results/test-adapters.mjs
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { totalCsv, decode } from "../il-live/lib.mjs";
import { acceptOfficial } from "../election-night/fetch.mjs";
import { FEEDS } from "../election-night/feeds.mjs";
import {
  automationAllowed,
  loadOfficialResultsRegistry,
  officialSourceById,
  officialSourceLine,
} from "./registry.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");
const errors = [];

function assert(cond, msg) {
  if (!cond) errors.push(msg);
}

const registry = loadOfficialResultsRegistry();
assert(Array.isArray(registry.sources) && registry.sources.length >= 10, "registry sources missing");
assert(registry.exitPolls?.automation === "manual", "exit polls must stay manual");

for (const feed of FEEDS) {
  const row = officialSourceById(feed.id);
  assert(row, `FEEDS id ${feed.id} missing from official-results-sources.json`);
  if (!row) continue;
  assert(row.attribution.includes("official results"), `${feed.id} attribution must end with official results wording`);
  assert(row.automation === "automated" || row.automation === "manual", `${feed.id} automation flag`);
  assert(Boolean(row.robotsNotes), `${feed.id} needs robots notes`);
}

const il = officialSourceById("il-2026-knesset");
assert(il?.automation === "automated", "Israel CEC CSV adapter should be automated when reachable");
assert(officialSourceLine("il-2026-knesset") === "Source: Central Elections Committee official results", "IL source line");

const es = officialSourceById("es-2026-generales");
assert(es?.automation === "automated", "Spain Infoelectoral pull allowed for official files");
assert(automationAllowed("nz-2026-11-07") === false, "NZ must stay manual (robots/host 403)");
assert(automationAllowed("ie-2026-seanad") === false, "IE must stay manual (robots Disallow /*?)");
assert(automationAllowed("tw-2026-local") === false, "TW must stay manual (robots 403)");
assert(automationAllowed("it-2026-chieti") === false, "IT manual until JSON URL + robots confirmed");
assert(automationAllowed("pl-2026-senat-20") === false, "PL manual until JSON URL + robots confirmed");
assert(automationAllowed("ee-2027-03-07") === false, "EE manual until robots-safe file URL");
assert(automationAllowed("nl-2027-03-17") === false, "NL manual until robots confirmed");

// Israel CEC CSV sample (tiny synthetic in CEC column shape)
const tinyCsv = readFileSync(path.join(ROOT, "scripts/il-live/fixtures/cec-tiny-sample.csv"));
const tiny = totalCsv(decode(tinyCsv));
assert(tiny.valid === 2270, `tiny CEC sample valid votes expected 2270 got ${tiny.valid}`);
assert(tiny.votes["מחל"] === 800, "tiny CEC sample Likud votes");

// Full 2022 localities fixture still parses (existing golden path covered by test:il-live)
const k25Path = path.join(ROOT, "scripts/il-live/fixtures/k25-localities.csv");
const k25 = totalCsv(decode(readFileSync(k25Path)));
assert(k25.valid === 4764742, "k25 fixture valid votes");

// Spain / Ireland night schema samples
const esSample = JSON.parse(
  readFileSync(path.join(ROOT, "scripts/election-night/fixtures/es-2026-generales.sample.json"), "utf8"),
);
const esDoc = acceptOfficial("es-2026-generales", esSample);
assert(esDoc?.results?.length === 3, "Spain sample payload must parse");
assert(esDoc?.source === "https://www.infoelectoral.interior.gob.es/", "Spain doc source URL");
assert(esDoc?.sourceUpdated === "2026-11-29T22:15:00+01:00", "Spain sample keeps sourceUpdated timestamp");

const ieSample = JSON.parse(
  readFileSync(path.join(ROOT, "scripts/election-night/fixtures/ie-2026-seanad.sample.json"), "utf8"),
);
const ieDoc = acceptOfficial("ie-2026-seanad", ieSample);
assert(ieDoc?.results?.length === 2, "Ireland sample payload must parse (manual path still uses same schema)");

// Refuse HTML-shaped garbage
assert(acceptOfficial("es-2026-generales", { html: true }) === null, "must refuse non-schema payloads");

if (errors.length) {
  console.error(`official-results adapters: ${errors.length} failure(s)`);
  for (const line of errors) console.error(`  - ${line}`);
  process.exit(1);
}
console.log(
  `official-results adapters: PASS (${registry.sources.length} sources; exit-polls=${registry.exitPolls.automation})`,
);
