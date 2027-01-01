/**
 * axe-core accessibility scan on home + 2 key pages from the local export.
 * Automated checks only; not a WCAG conformance claim.
 */
import { createServer } from "node:http";
import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(root, "out");
const ART = path.join(root, "legal-gate-artifacts");
mkdirSync(ART, { recursive: true });

const PAGES = ["/", "/es/en/results/", "/privacy/"];

function contentType(file) {
  if (file.endsWith(".html")) return "text/html; charset=utf-8";
  if (file.endsWith(".js")) return "application/javascript; charset=utf-8";
  if (file.endsWith(".css")) return "text/css; charset=utf-8";
  if (file.endsWith(".json")) return "application/json; charset=utf-8";
  if (file.endsWith(".svg")) return "image/svg+xml";
  if (file.endsWith(".png")) return "image/png";
  if (file.endsWith(".webp")) return "image/webp";
  return "application/octet-stream";
}

async function serveOut() {
  if (!existsSync(OUT)) throw new Error("out/ missing; build first");
  const server = createServer((req, res) => {
    let urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
    if (urlPath.endsWith("/")) urlPath += "index.html";
    const file = path.join(OUT, urlPath.replace(/^\//, ""));
    if (!file.startsWith(OUT) || !existsSync(file)) {
      res.writeHead(404);
      res.end("missing");
      return;
    }
    res.writeHead(200, { "content-type": contentType(file) });
    res.end(readFileSync(file));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  return { server, origin: `http://127.0.0.1:${port}` };
}

const { server, origin } = await serveOut();
const browser = await chromium.launch({ headless: true });
const report = [];
try {
  const page = await browser.newPage();
  await page.addInitScript({ path: axePath });
  for (const p of PAGES) {
    await page.goto(`${origin}${p}`, { waitUntil: "networkidle" });
    const result = await page.evaluate(async () => {
      // axe is loaded globally from axe.min.js
      // eslint-disable-next-line no-undef
      return await axe.run(document, {
        resultTypes: ["violations"],
        runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
      });
    });
    report.push({
      path: p,
      violations: result.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        description: v.description,
        nodes: v.nodes.length,
        helpUrl: v.helpUrl,
      })),
    });
  }
} finally {
  await browser.close();
  server.close();
}

writeFileSync(path.join(ART, "a11y-axe.json"), JSON.stringify(report, null, 2));
const serious = report.flatMap((r) =>
  r.violations
    .filter((v) => v.impact === "critical" || v.impact === "serious")
    .map((v) => `${r.path}: ${v.id} (${v.impact}) ×${v.nodes}`),
);
console.log(JSON.stringify({ pages: report.map((r) => ({ path: r.path, count: r.violations.length })), serious }, null, 2));
if (serious.length) {
  console.error("a11y: serious/critical axe findings");
  process.exit(1);
}
console.log("a11y: no serious/critical axe finding on home, /es/en/results/, /privacy/ (automation only; not a conformance claim)");
