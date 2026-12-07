/**
 * Checks the redirect rules against the published map and the cases seen on the live host.
 */
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { decide, foldTarget } from "../functions/canonical-redirects.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const raw = JSON.parse(readFileSync(join(root, "public/__mtg-special-redirects.json"), "utf8"));
const map = { kept: new Set(raw.kept), special: raw.special };
const errors = [];

function expectRedirect(path, to) {
  const decision = decide(path, map);
  if (decision.type !== "redirect" || decision.to !== to) {
    errors.push(`${path} decided ${JSON.stringify(decision)}, expected redirect ${to}`);
  }
}

function expectNextThenFold(path, to) {
  const decision = decide(path, map);
  if (decision.type !== "next") errors.push(`${path} should be served or folded after a miss, got ${JSON.stringify(decision)}`);
  const folded = foldTarget(path, map);
  if (folded !== to) errors.push(`${path} folds to ${folded}, expected ${to}`);
}

function expectStay(path) {
  const decision = decide(path, map);
  if (decision.type !== "next") errors.push(`${path} should stay, got ${JSON.stringify(decision)}`);
  if (foldTarget(path, map)) errors.push(`${path} should not fold`);
}

expectRedirect("/index.html", "/");
expectRedirect("/INDEX.HTML", "/");
expectRedirect("/il/en/results.html", "/il/en/results/");
expectRedirect("/il/en/results/index.html", "/il/en/results/");
expectRedirect("/il/en/results", "/il/en/results/");
expectRedirect("/il/EN/results/", "/il/en/results/");
expectRedirect("/Il/en/results/", "/il/en/results/");
expectRedirect("/ES/", "/es/");
expectRedirect("/es.html", "/es/");
expectRedirect("/404.html", "/404");
expectRedirect("/404/", "/404");
expectRedirect("/privacy-policy/", "/privacy/");
expectRedirect("/corrections/", "/copyright/#corrections");
expectRedirect(
  "/au/en/new-south-wales/assembly/coffs-harbor/",
  "/au/en/new-south-wales/assembly/coffs-harbour/",
);
expectRedirect(
  "/au/en/new-south-wales/assembly/coffs-harbor.html",
  "/au/en/new-south-wales/assembly/coffs-harbour/",
);

expectNextThenFold("/es/", "/");
expectNextThenFold("/es/es/andalucia/", "/es/es/");
expectNextThenFold("/ch/it/be/jura-bernois/roches-be/", "/ch/it/");
expectNextThenFold("/au/en/new-south-wales/assembly/coffs-harbour/", "/au/en/new-south-wales/");
expectNextThenFold("/contact/thanks/", "/contact/");
expectNextThenFold("/contact/foo/", "/contact/");
expectNextThenFold("/search/", "/");
expectNextThenFold("/search/foo/", "/");
expectNextThenFold("/updates/thanks/", "/");
expectNextThenFold("/mx/es/jalisco/guadalajara/", "/mx/es/");
expectNextThenFold("/it/it/lazio/roma/roma/", "/it/it/");
expectNextThenFold("/pl/pl/mazowieckie/warszawa/", "/pl/pl/");
expectNextThenFold("/gb/en/england/nope/", "/gb/en/");
expectNextThenFold("/br/pt/nope/", "/");
expectNextThenFold("/il/", "/");
expectNextThenFold("/au/", "/");

expectStay("/");
expectStay("/es/es/");
expectStay("/il/en/results/");
expectStay("/ch/de/");
expectStay("/us/en/live/");
expectStay("/about/");
expectStay("/about/foo/");
expectStay("/foo/");
expectStay("/il-live/");
expectStay("/us/");
expectStay("/us/en/nope/");
expectStay("/us/en/live/extra/");
expectStay("/google4e121eec3fdeca39.html");
expectStay("/sitemap.xml");
expectStay("/robots.txt");
expectStay("/__mtg-special-redirects.json");
expectStay("/404");

const sitemapDir = join(root, "public/sitemaps");
const livePaths = new Set();
for (const name of readdirSync(sitemapDir)) {
  if (!name.endsWith(".xml")) continue;
  const xml = readFileSync(join(sitemapDir, name), "utf8");
  for (const match of xml.matchAll(/<loc>https:\/\/mapthegeneral\.com([^<]*)<\/loc>/g)) {
    const path = match[1] === "" ? "/" : match[1];
    livePaths.add(path);
    if (!map.kept.has(path)) errors.push(`sitemap URL is not kept: ${path}`);
    if (decide(path, map).type !== "next") errors.push(`sitemap URL would redirect: ${path}`);
    if (foldTarget(path, map)) errors.push(`sitemap URL would fold: ${path}`);
  }
}

const blocked = ["/search/", "/contact/thanks/", "/updates/thanks/", "/404", "/il/embed/"];
for (const path of blocked) {
  if (livePaths.has(path)) errors.push(`thin page is in a sitemap: ${path}`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`canonical redirects: ${raw.kept.length} kept, ${Object.keys(raw.special).length} spelling targets, ${livePaths.size} sitemap URLs stay.`);
