/**
 * Link and presence checks for legal pages after export (or against out/).
 * Reports missing pages, broken internal links on those pages, and operator naming.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(root, "out");

const PAGES = [
  "/privacy/",
  "/terms/",
  "/copyright/",
  "/disclaimer/",
  "/advertising/",
  "/imprint/",
  "/contact/",
  "/es/en/results/",
  "/es/es/results/",
];

const errors = [];
const notes = [];

function pageFile(urlPath) {
  const cleaned = urlPath.replace(/\/$/, "") || "";
  const indexed = path.join(OUT, cleaned, "index.html");
  if (existsSync(indexed)) return indexed;
  const html = path.join(OUT, `${cleaned}.html`);
  if (existsSync(html)) return html;
  return null;
}

if (!existsSync(OUT)) {
  console.error("legal-pages: out/ missing; run npm run build first");
  process.exit(1);
}

for (const p of PAGES) {
  const file = pageFile(p);
  if (!file) {
    errors.push(`missing page ${p}`);
    continue;
  }
  const html = readFileSync(file, "utf8");
  notes.push(`${p} ok (${path.relative(OUT, file)}, ${html.length} bytes)`);
  if (p === "/privacy/" || p === "/imprint/" || p === "/terms/") {
    if (!/Joshua Israel Ventures LLC/i.test(html)) {
      errors.push(`${p}: operator LLC name not found`);
    }
  }
  if (p === "/privacy/") {
    if (!/LEGAL_HOLD|withheld|held/i.test(html) && /ezojs\.com\/ezoic\/sa\.min\.js/.test(html)) {
      errors.push(`${p}: Ezoic script present while hold text missing`);
    }
    if (/loads scripts from Ezoic Inc\.[^<]*on every page/i.test(html)) {
      errors.push(`${p}: still claims Ezoic loads on every page`);
    }
  }
  const hrefs = [...html.matchAll(/href="(\/[^"#?]*)"/g)].map((m) => m[1]);
  for (const href of hrefs) {
    if (href.startsWith("//")) continue;
    const target = pageFile(href.endsWith("/") ? href : `${href}/`) || pageFile(href);
    if (!target && !href.startsWith("/images/") && !href.endsWith(".xml") && !href.endsWith(".txt") && !href.endsWith(".css") && !href.endsWith(".js") && !href.endsWith(".png") && !href.endsWith(".webp") && !href.endsWith(".svg")) {
      // Only fail legal-ish destinations from the legal set
      if (PAGES.some((known) => href === known || href + "/" === known || known.startsWith(href))) {
        errors.push(`${p}: broken internal link ${href}`);
      }
    }
  }
}

// Consent / ads artifacts
for (const rel of ["consent.js", "ads.txt"]) {
  if (!existsSync(path.join(OUT, rel))) errors.push(`missing ${rel} in out/`);
  else notes.push(`${rel} present`);
}

console.log("legal-pages check");
for (const n of notes) console.log(`  ok: ${n}`);
if (errors.length) {
  console.error(`legal-pages: ${errors.length} problem(s)`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log("legal-pages: no finding (pages present, operator named, ads.txt/consent.js intact)");
