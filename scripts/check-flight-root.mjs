/**
 * Next hydrates every App Router page from the inline flight payload.
 * The root row is `0:{"P":...}`. Without it the client throws
 * "Connection closed" and replaces the server HTML with an empty document.
 * Static HTML that is not a Next page (no __next_f) is skipped.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");
const ROOT = '0:{"P":';
const ROOT_ESCAPED = '0:{\\"P\\":';

if (!existsSync(OUT)) {
  console.error("flight-root: out/ is missing. Run next build first.");
  process.exit(1);
}

const missing = [];
let nextPages = 0;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== "_next") walk(full);
      continue;
    }
    if (!name.endsWith(".html")) continue;
    const html = readFileSync(full, "utf8");
    if (!html.includes("__next_f")) continue;
    nextPages++;
    if (!html.includes(ROOT) && !html.includes(ROOT_ESCAPED)) {
      missing.push(path.relative(OUT, full));
    }
  }
}

walk(OUT);

if (!nextPages) {
  console.error("flight-root: no Next.js HTML pages found in out/.");
  process.exit(1);
}

if (missing.length) {
  console.error(`flight-root: ${missing.length} page(s) are missing the flight root row`);
  for (const file of missing.slice(0, 20)) console.error(`  - ${file}`);
  process.exit(1);
}

console.log(`flight-root: ${nextPages} Next pages include the root flight row.`);
