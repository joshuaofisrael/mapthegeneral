/** Insert the Ezoic header block at the start of <head> on every exported HTML page, then verify it precedes GA.
 * When LEGAL_HOLD.EZOIC is true, strip any Ezoic scripts instead and require they are absent. */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { LEGAL_HOLD } from "../src/data/legal-holds";
import { insertEzoicHead } from "../src/lib/ezoic";

const OUT = path.join(process.cwd(), "out");
let scanned = 0,
  updated = 0,
  bad = 0;
function walk(dir: string) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== "_next") walk(full);
      continue;
    }
    if (!name.endsWith(".html")) continue;
    scanned++;
    const before = readFileSync(full, "utf8");
    const after = insertEzoicHead(before);
    if (after !== before) {
      writeFileSync(full, after);
      updated++;
    }
    const ez = after.indexOf("ezojs.com/ezoic/sa.min.js");
    const analytics = after.indexOf("ezoicanalytics.com/analytics.js");
    const ga = after.indexOf("G-ZFR5N4M7PY");
    const rel = path.relative(OUT, full);
    if (LEGAL_HOLD.EZOIC) {
      if (ez >= 0 || analytics >= 0) {
        bad++;
        console.error(`ezoic: LEGAL_HOLD.EZOIC but scripts still present in ${rel}`);
      }
      continue;
    }
    if (/<head/i.test(after) && (ez < 0 || (ga >= 0 && ga < ez))) {
      bad++;
      console.error(`ezoic: missing or after GA in ${rel}`);
    }
  }
}
walk(OUT);
if (LEGAL_HOLD.EZOIC) {
  console.log(`ezoic stamp: LEGAL_HOLD.EZOIC active; stripped/withheld scripts on ${updated} of ${scanned} html files.`);
} else {
  console.log(`ezoic stamp: ${updated} updated of ${scanned} html files.`);
}
if (bad) process.exit(1);
