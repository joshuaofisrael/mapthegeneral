/**
 * Official electoral-body registry (terms + robots classification).
 * Shared by election-night / il-live fetchers and adapter tests.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "../..");
const REGISTRY_PATH = path.join(ROOT, "src/data/official-results-sources.json");

export function loadOfficialResultsRegistry() {
  return JSON.parse(readFileSync(REGISTRY_PATH, "utf8"));
}

export function officialSourceById(id) {
  return loadOfficialResultsRegistry().sources.find((row) => row.id === id) ?? null;
}

export function automationAllowed(id) {
  const row = officialSourceById(id);
  return row?.automation === "automated";
}

export function attributionFor(id) {
  const row = officialSourceById(id);
  return row?.attribution ?? null;
}

export function allowCacheBusterQuery(id) {
  const row = officialSourceById(id);
  return row?.cacheBusterQuery !== false;
}

export function officialSourceLine(id) {
  const label = attributionFor(id);
  return label ? `Source: ${label}` : null;
}
