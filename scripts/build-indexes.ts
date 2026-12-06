import { excludedCommuneLeafPaths } from "../data/ch/commune-quality";
import { votingEndedConfirmed } from "../src/data/release-status";
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { electionSitemapLastmod } from "../src/data/election-seo";
import { SITE, absoluteUrl } from "../src/data/site";
import { EMPTY_MUNICIPALITY_TOTAL_COUNT, MUNICIPALITY_PAGE_COUNT } from "../src/data/spain/municipalities";
import { COMMUNITIES, PROVINCES } from "../src/data/spain/places";
import { registryCountries } from "../src/lib/country-registry";
import { allPublicPaths, searchIndex } from "../src/lib/routes";
import { buildDateIso, loadGitFileDates, resolveLastmod, sourceFilesForPath } from "../src/lib/sitemap-lastmod";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const BUILD_DATE = buildDateIso();

function write(path: string, body: string) {
  const full = join(root, path);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, body);
}

/** Lastmod values already published. Kept for unchanged pages when git history is missing. */
function previousLastmods(): Map<string, string> {
  const dir = join(root, "public", "sitemaps");
  const found = new Map<string, string>();
  if (!existsSync(dir)) return found;
  const base = SITE.url.replace(/\/+$/, "");
  for (const name of readdirSync(dir)) {
    if (!name.endsWith(".xml")) continue;
    const xml = readFileSync(join(dir, name), "utf8");
    for (const match of xml.matchAll(/<loc>([^<]+)<\/loc><lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/g)) {
      const loc = match[1];
      let path = "/";
      if (loc !== base && loc !== `${base}/`) {
        const rest = loc.startsWith(base) ? loc.slice(base.length) : loc;
        path = `/${rest.replace(/^\/+|\/+$/g, "")}/`;
      }
      found.set(path, match[2]);
    }
  }
  return found;
}

function dirtyFiles(): Set<string> {
  const listed = execSync("git diff --name-only HEAD && git ls-files --others --exclude-standard", {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  return new Set(listed.split("\n").map((line) => line.trim()).filter(Boolean));
}

function appPageFiles(dir: string, prefix: string): string[] {
  const found: string[] = [];
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const rel = `${prefix}${name.name}`;
    const full = join(dir, name.name);
    if (name.isDirectory()) found.push(...appPageFiles(full, `${rel}/`));
    else if (name.name === "page.tsx") found.push(rel);
  }
  return found;
}

const pageFiles = appPageFiles(join(root, "src", "app"), "src/app/");
const history = loadGitFileDates(root);
const dates = history.dates;
const dirty = dirtyFiles();
const previous = history.available ? new Map<string, string>() : previousLastmods();
const lastmodByPath = new Map<string, string>();
let missingSources = 0;

if (!history.available) {
  console.log(
    `indexes: git history is shallow or missing; lastmod uses an explicit election date, the build date for pages generated or changed, or the previous sitemap date (${previous.size} urls)`,
  );
}

function lastmodFor(path: string): string {
  const cached = lastmodByPath.get(path);
  if (cached) return cached;
  const files = sourceFilesForPath(path, pageFiles, (rel) => existsSync(join(root, rel)));
  if (files.length === 0) missingSources += 1;
  const value = resolveLastmod({
    files,
    gitDates: dates,
    dirty,
    buildDate: BUILD_DATE,
    historyAvailable: history.available,
    explicit: electionSitemapLastmod(path),
    previous: previous.get(path),
  });
  lastmodByPath.set(path, value);
  return value;
}

function urlset(paths: string[]): string {
  const rows = paths
    .map((path) => `  <url><loc>${absoluteUrl(path)}</loc><lastmod>${lastmodFor(path)}</lastmod></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rows}\n</urlset>\n`;
}

const allPaths = allPublicPaths();
// Commune leaves with no commune level electorate, result, office, or boundary
// stay on the site and in on site search, and stay out of the sitemap.
const hiddenCommunes = excludedCommuneLeafPaths();
const paths = allPaths.filter((path) => !hiddenCommunes.has(path));
const kindByPath = new Map(searchIndex().map((item) => [item.path, item.kind]));

function bucketKey(path: string): string {
  const kind = (kindByPath.get(path) ?? "page").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "page";
  const match = path.match(/^\/([a-z]{2})\/([a-z]{2})\//);
  return match ? `${match[1]}-${match[2]}-${kind}` : `global-${kind}`;
}

const buckets = new Map<string, string[]>();
for (const path of paths) {
  const key = bucketKey(path);
  const list = buckets.get(key) ?? [];
  list.push(path);
  buckets.set(key, list);
}
const bucketNames = [...buckets.keys()].sort((a, b) => (a === "global" ? -1 : b === "global" ? 1 : a.localeCompare(b)));
for (const name of bucketNames) {
  const list = buckets.get(name) ?? [];
  if (list.length > 50000) throw new Error(`${name} sitemap exceeds 50,000 URLs`);
  write(`public/sitemaps/${name}.xml`, urlset(list));
}

const index = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${bucketNames
  .map((name) => `  <sitemap><loc>${SITE.url}/sitemaps/${name}.xml</loc><lastmod>${BUILD_DATE}</lastmod></sitemap>`)
  .join("\n")}
</sitemapindex>
`;
write("public/sitemap.xml", index);

const sitemapDir = join(root, "public", "sitemaps");
const keepSitemaps = new Set(bucketNames.map((name) => `${name}.xml`));
for (const name of readdirSync(sitemapDir)) {
  if (!name.endsWith(".xml") || keepSitemaps.has(name)) continue;
  unlinkSync(join(sitemapDir, name));
  console.log(`indexes: removed stale sitemap ${name}`);
}

write("public/search/index.json", JSON.stringify(searchIndex()));
// Chieti poll-publication hold: the committed IndexNow list carries no Italian URL until
// it-2026-chieti.votingEnded is true (the deploy job pings from this committed file).
// Bulgaria runoff blackout: no /bg/ URL is pinged from the start of the art. 205 survey ban
// until the CEC confirms voting has ended (polls close 20:00 Bulgaria time, 1 Nov).
const bgBlackout = Date.now() >= Date.parse("2026-10-30T22:00:00Z") && !votingEndedConfirmed("bg-2026-11-01");
const indexNowPaths = paths
  .filter((path) => votingEndedConfirmed("it-2026-chieti") || !(path === "/it/" || path.startsWith("/it/")))
  .filter((path) => !bgBlackout || !(path === "/bg/" || path.startsWith("/bg/")));
write("public/search/indexnow-urls.json", JSON.stringify(indexNowPaths.map((path) => absoluteUrl(path))));

const indexed = searchIndex();
const byPath = new Map(indexed.map((item) => [item.path, item]));
const lines = [
  `# ${SITE.name}`,
  "",
  `> ${SITE.description} Publisher: ${SITE.name}. Business address: ${SITE.location}. ${SITE.officialNotUs}`,
  "",
  "## Pages",
  "",
  ...paths.map((path) => {
    const entry = byPath.get(path);
    return `- [${entry?.title ?? path}](${absoluteUrl(path)})`;
  }),
  "",
  `Spain: ${COMMUNITIES.length} autonomous communities and cities, ${PROVINCES.length} provinces, ${MUNICIPALITY_PAGE_COUNT} municipalities with a 2025 Total in INE table 29005. Ceuta and Melilla are the city pages. ${EMPTY_MUNICIPALITY_TOTAL_COUNT} codes with an empty 2025 Total have no page.`,
  "",
  ...registryCountries().flatMap((country) => [`${country.name} (${SITE.url}${country.href}): ${country.summary}`, ""]),
  `Sitemap index: ${SITE.url}/sitemap.xml`,
  "",
];
write("public/llms.txt", lines.join("\n"));

const distinct = new Set(lastmodByPath.values());
if (missingSources > 0) {
  console.log(`indexes: ${missingSources} paths had no source file; lastmod fell back to ${BUILD_DATE}`);
}
const countryAfter = new Map<string, number>();
for (const name of bucketNames) {
  const country = name.startsWith("global") ? "global" : name.slice(0, 2);
  countryAfter.set(country, (countryAfter.get(country) ?? 0) + (buckets.get(name)?.length ?? 0));
}
const largest = bucketNames.reduce(
  (best, name) => {
    const count = buckets.get(name)?.length ?? 0;
    return count > best.count ? { name, count } : best;
  },
  { name: "", count: 0 },
);
console.log(
  `indexes: ${paths.length} sitemap URLs after omitting ${hiddenCommunes.size} Switzerland commune leaves; publisher-quality prunes other non-substantive pages after export.`,
);
console.log(`indexes: per country ${[...countryAfter.keys()].sort().map((country) => `${country} ${countryAfter.get(country)}`).join(", ")}`);
console.log(`indexes: ${bucketNames.length} files by country, language, and page type; largest ${largest.name} ${largest.count}; lastmod days ${distinct.size}; index ${BUILD_DATE}`);
