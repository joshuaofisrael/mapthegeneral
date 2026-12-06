/**
 * Quality gate evidence for Switzerland commune leaves.
 * Scans the committed HTML, writes archive/ch-commune-quality-audit.json
 * with --write, and with --check fails the build if a boilerplate leaf is
 * indexed or listed in a sitemap.
 *
 * A leaf needs its own electorate, result, office, or boundary. A name, a
 * BFS number, a valid from date, and a canton wide sentence are not enough.
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { COMMUNE_QUALITY_CHECKED_ON, communeHasLocalValue, excludedCommuneLeafPaths } from "../data/ch/commune-quality";
import { CANTONS } from "../data/ch/cantons";
import { COMMUNE_CANTONS, COMMUNES, type Commune } from "../data/ch/communes";
import { communePath } from "../data/ch/search";
import { CH_LANGS, type ChLang } from "../data/ch/types";

const root = process.cwd();
const writeMode = process.argv.includes("--write");
const checkMode = process.argv.includes("--check");
const SPECIAL_BFS = ["1065", "6831", "5073", "5079", "5395"];
const KNOWN_HEADERS = new Set([
  "BFS",
  "Kurzname",
  "Nom court",
  "Nome breve",
  "Short name",
  "Gültig ab",
  "Valable depuis",
  "Valido dal",
  "Valid from",
  "Nationalratswahlkreis",
  "Circonscription du Conseil national",
  "Circondario del Consiglio nazionale",
  "National Council constituency",
]);

const slugByAbbr = new Map(CANTONS.map((canton) => [canton.abbr, canton.slug]));

function pagePath(lang: ChLang, commune: Commune): string {
  const cantonSlug = slugByAbbr.get(commune.canton);
  if (!cantonSlug) throw new Error(commune.canton);
  return communePath(lang, cantonSlug, commune.districtSlug, commune.slug);
}

function htmlFile(route: string): string {
  return path.join(root, "public", route.replace(/^\/|\/$/g, ""), "index.html");
}

function textOf(html: string): string {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function paragraphs(html: string): string[] {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
  return [...main.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map((match) => textOf(match[1])).filter(Boolean);
}

function h1(html: string): string {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? html;
  return textOf(main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "");
}

function headers(html: string): string[] {
  return [...html.matchAll(/<th>([^<]*)<\/th>/gi)].map((match) => match[1].trim());
}

function robots(html: string): string {
  return html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']*)["']/i)?.[1] ?? "";
}

function isNavigation(raw: string): boolean {
  return /^(parent pages|nearby places|last updated|source:)/i.test(raw.trim());
}

function sentences(paragraph: string, name: string): { key: string; words: number; raw: string }[] {
  return paragraph.split(/(?<=[.!?])\s+/).map((raw) => {
    let key = raw.toLowerCase();
    if (name.length >= 3) key = key.split(name.toLowerCase()).join("@place");
    key = key.replace(/\d[\d.,]*/g, "#");
    return { key, words: raw.split(/\s+/).filter(Boolean).length, raw };
  });
}

function pickSample(): Commune[] {
  const picked = new Map<string, Commune>();
  for (const abbr of COMMUNE_CANTONS) {
    const list = COMMUNES.filter((commune) => commune.canton === abbr).sort((a, b) => a.name.localeCompare(b.name, "de"));
    const indexes = new Set([0, Math.floor(list.length / 3), Math.floor((2 * list.length) / 3), list.length - 1]);
    for (const index of indexes) {
      const commune = list[index];
      if (commune) picked.set(commune.bfs, commune);
    }
  }
  for (const bfs of SPECIAL_BFS) {
    const commune = COMMUNES.find((item) => item.bfs === bfs);
    if (!commune) throw new Error(`Special commune ${bfs} is missing from the register`);
    picked.set(commune.bfs, commune);
  }
  return [...picked.values()];
}

const errors: string[] = [];
const excluded = excludedCommuneLeafPaths();
if (excluded.size !== COMMUNES.length * CH_LANGS.length) {
  const withValue = COMMUNES.filter((commune) => communeHasLocalValue(commune.bfs)).length;
  if (withValue === 0) errors.push(`expected ${COMMUNES.length * CH_LANGS.length} excluded commune URLs, found ${excluded.size}`);
}

const frequencies = new Map<string, number>();
let englishScanned = 0;
for (const commune of COMMUNES) {
  const route = pagePath("en", commune);
  const file = htmlFile(route);
  if (!existsSync(file)) {
    errors.push(`missing ${route}`);
    continue;
  }
  englishScanned += 1;
  const html = readFileSync(file, "utf8");
  const name = h1(html);
  for (const paragraph of paragraphs(html)) {
    if (isNavigation(paragraph)) continue;
    for (const sentence of sentences(paragraph, name)) {
      if (sentence.words < 12) continue;
      frequencies.set(sentence.key, (frequencies.get(sentence.key) ?? 0) + 1);
    }
  }
}
// Second pass: a sentence is unique to the page when it appears at most 3 times.
const englishUniqueCount = new Map<string, number>();
const uniqueExamples: { bfs: string; name: string; sentence: string }[] = [];
let sharedOnly = 0;
let withUniqueSentence = 0;
for (const commune of COMMUNES) {
  const file = htmlFile(pagePath("en", commune));
  if (!existsSync(file)) continue;
  const html = readFileSync(file, "utf8");
  const name = h1(html);
  let unique = 0;
  let example = "";
  for (const paragraph of paragraphs(html)) {
    if (isNavigation(paragraph)) continue;
    for (const sentence of sentences(paragraph, name)) {
      if (sentence.words < 12) continue;
      // Once only. A sentence shared by a small canton still is not this commune's own fact.
      if ((frequencies.get(sentence.key) ?? 0) !== 1) continue;
      unique += 1;
      if (!example) example = sentence.raw.slice(0, 220);
    }
  }
  englishUniqueCount.set(commune.bfs, unique);
  if (unique === 0) sharedOnly += 1;
  else {
    withUniqueSentence += 1;
    if (uniqueExamples.length < 30) uniqueExamples.push({ bfs: commune.bfs, name: commune.name, sentence: example });
  }
}

const sampleCommunes = pickSample();
const sample: {
  route: string;
  lang: ChLang;
  bfs: string;
  canton: string;
  name: string;
  robotsInSourceHtml: string;
  unexpectedHeaders: string[];
  uniqueLongSentences: number;
  localValueStored: boolean;
}[] = [];

for (const commune of sampleCommunes) {
  for (const lang of CH_LANGS) {
    if (lang !== "en") {
      const first = sampleCommunes.find((item) => item.canton === commune.canton);
      if (commune.bfs !== first?.bfs && !SPECIAL_BFS.includes(commune.bfs)) continue;
    }
    const route = pagePath(lang, commune);
    const file = htmlFile(route);
    if (!existsSync(file)) {
      errors.push(`missing ${route}`);
      continue;
    }
    const html = readFileSync(file, "utf8");
    const unknown = headers(html).filter((header) => !KNOWN_HEADERS.has(header));
    if (unknown.length) errors.push(`${route} has an unexpected field: ${unknown.join(", ")}`);
    sample.push({
      route,
      lang,
      bfs: commune.bfs,
      canton: commune.canton,
      name: commune.name,
      robotsInSourceHtml: robots(html),
      unexpectedHeaders: unknown,
      uniqueLongSentences: lang === "en" ? (englishUniqueCount.get(commune.bfs) ?? 0) : 0,
      localValueStored: communeHasLocalValue(commune.bfs),
    });
  }
}

if (sample.length < 100) errors.push(`sample is ${sample.length}, need at least 100`);
if (COMMUNES.length !== 2110) errors.push(`register has ${COMMUNES.length} communes, expected 2110`);

const report = {
  checkedOn: COMMUNE_QUALITY_CHECKED_ON,
  communeLeaves: COMMUNES.length,
  languageVersions: CH_LANGS.length,
  excludedPaths: excluded.size,
  englishPagesScanned: englishScanned,
  englishPagesWithOnlySharedProse: sharedOnly,
  englishPagesWithAUniqueSentence: withUniqueSentence,
  uniqueSentenceExamples: uniqueExamples,
  sampleSize: sample.length,
  sampleWithUnexpectedFields: sample.filter((row) => row.unexpectedHeaders.length > 0).length,
  sampleWithStoredLocalValue: sample.filter((row) => row.localValueStored).length,
  decision:
    "noindex,follow for every commune leaf that has no electorate, result, office, or boundary of its own. Neighbor lists and the alphabetical index are not that value. The HTML stays in public/. The four language URLs leave the sitemap and IndexNow. Fill COMMUNE_LOCAL_VALUES from a source that was read and the next build puts that commune back.",
  stillNeeded:
    "No commune electorate, result, office holder, or boundary is stored. Cantonal National Council filing Mondays are not stored either. CANTON_FILING_MONDAYS stays empty until the notice due by 1 March 2027 is read.",
  specialCases: SPECIAL_BFS.map((bfs) => ({
    bfs,
    name: COMMUNES.find((commune) => commune.bfs === bfs)?.name ?? "",
    uniqueLongSentencesInEnglish: englishUniqueCount.get(bfs) ?? 0,
    note: "A sentence that is not shared with the rest of the canton is still not an electorate, a result, an office, or a boundary.",
  })),
  sample,
};

const auditPath = path.join(root, "archive", "ch-commune-quality-audit.json");
if (writeMode) {
  mkdirSync(path.dirname(auditPath), { recursive: true });
  writeFileSync(auditPath, JSON.stringify(report, null, 2));
  console.log(`commune audit: wrote ${auditPath} (${sample.length} sample rows, ${englishScanned} English pages scanned)`);
}

if (checkMode) {
  if (!existsSync(auditPath)) errors.push("archive/ch-commune-quality-audit.json is missing; run with --write");
  else {
    const saved = JSON.parse(readFileSync(auditPath, "utf8")) as { sampleSize?: number; excludedPaths?: number };
    if ((saved.sampleSize ?? 0) < 100) errors.push("saved audit sample is under 100");
    if (saved.excludedPaths !== excluded.size) errors.push("saved audit exclusion count does not match the gate");
  }
  const sitemapDir = path.join(root, "public", "sitemaps");
  if (existsSync(sitemapDir)) {
    for (const name of readdirSync(sitemapDir)) {
      if (!name.endsWith(".xml")) continue;
      const xml = readFileSync(path.join(sitemapDir, name), "utf8");
      for (const match of xml.matchAll(/<loc>https:\/\/mapthegeneral\.com([^<]*)<\/loc>/g)) {
        const route = match[1] || "/";
        if (excluded.has(route)) errors.push(`${route} is in ${name}`);
        if (errors.length > 30) break;
      }
    }
    const segmented = readdirSync(sitemapDir).filter((name) => name.endsWith(".xml"));
    const typed = segmented.filter((name) => name.split("-").length >= 3);
    if (typed.length < 4) errors.push("sitemaps are not split by country, language, and page type");
  }
  const indexNowFile = path.join(root, "public", "search", "indexnow-urls.json");
  if (existsSync(indexNowFile)) {
    const urls: string[] = JSON.parse(readFileSync(indexNowFile, "utf8"));
    const hit = urls.find((url) => excluded.has(new URL(url).pathname));
    if (hit) errors.push(`IndexNow still lists ${hit}`);
  }
  const publisherReport = path.join(root, ".publisher-audit", "report.json");
  const outDir = path.join(root, "out");
  if (existsSync(publisherReport) && existsSync(outDir)) {
    const published = JSON.parse(readFileSync(publisherReport, "utf8")) as { pages: { route: string; excluded?: boolean }[] };
    const byRoute = new Map(published.pages.map((row) => [row.route, row]));
    let seen = 0;
    for (const route of excluded) {
      const row = byRoute.get(route);
      if (!row) continue;
      seen += 1;
      if (!row.excluded) errors.push(`${route} was kept indexable`);
      if (errors.length > 40) break;
    }
    if (seen < 2000) errors.push(`publisher report only covers ${seen} commune leaves`);
  }
}

if (errors.length) {
  console.error(`commune audit: ${errors.length} problem(s)`);
  for (const line of errors.slice(0, 30)) console.error(`  - ${line}`);
  process.exit(1);
}

console.log(
  `commune audit: ${sample.length} sampled URLs, ${englishScanned} English pages, ${sharedOnly} shared prose, ${withUniqueSentence} with a unique sentence, ${excluded.size} noindex paths.`,
);
