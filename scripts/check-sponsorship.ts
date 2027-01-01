/**
 * Fails the build when the sponsorship slot is missing, duplicated, on the
 * wrong page, or below the main heading. The Israel results embed stays empty.
 * Advertise pages must offer a quote form and must not link to Stripe checkout.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { htmlHead, isRedirectStub } from "../src/lib/adsense";
import { isEmbedRoute, languageFromRoute, routeFromHtmlFile } from "../src/lib/house-ad";
import {
  QUOTE_CHECKBOX_LABEL,
  QUOTE_FORM_ACTION,
  ISRAEL_BANNER_QUOTE_WANT,
} from "../src/data/quote";
import {
  SPONSOR_OFFER_UNTIL,
  SPONSOR_SLOT_CSS,
  SPONSOR_SLOT_ENABLED,
  SOLD_SPONSOR,
  isSponsorSurface,
  selfCheckSponsorship,
  sponsorSlotHtml,
} from "../src/data/sponsorship";

const OUT = path.join(process.cwd(), "out");
const errors = selfCheckSponsorship();
const globals = path.join(process.cwd(), "src/app/globals.css");
if (!existsSync(globals) || !readFileSync(globals, "utf8").includes(SPONSOR_SLOT_CSS)) {
  errors.push("src/app/globals.css is missing the sponsorship slot rules");
}

if (process.argv.includes("--self")) {
  if (errors.length) {
    console.error(`sponsor-slot: ${errors.length} self-check problem(s)`);
    for (const line of errors) console.error(`  - ${line}`);
    process.exit(1);
  }
  console.log("sponsor-slot: self-check passed");
  process.exit(0);
}

if (!existsSync(OUT)) errors.push("out/ is missing");

const SLOT_RE = /data-sponsor-slot="(?:open|sold)"/g;
let surfaces = 0;
let plain = 0;

function walk(dir: string) {
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== "_next") walk(full);
      continue;
    }
    if (!name.endsWith(".html")) continue;
    const rel = path.relative(OUT, full);
    const route = routeFromHtmlFile(rel);
    const html = readFileSync(full, "utf8");
    const skip = isRedirectStub(html) || htmlHead(html) === null || isEmbedRoute(route);
    const count = html.match(SLOT_RE)?.length ?? 0;
    if (/buy\.stripe\.com|js\.stripe\.com/i.test(html)) {
      errors.push(`${rel}: Stripe checkout must not appear in the export`);
    }
    if (skip || !isSponsorSurface(route)) {
      if (count !== 0) errors.push(`${rel}: sponsorship slot on a page that should not have one`);
      plain++;
      continue;
    }
    surfaces++;
    const expected = sponsorSlotHtml(route, languageFromRoute(route));
    const found = html.split(expected).length - 1;
    if (found !== 1 || count !== 1) {
      errors.push(`${rel}: expected one slot, found markup ${found} and markers ${count}`);
      continue;
    }
    const bodyAt = html.search(/<body\b/i);
    const body = bodyAt === -1 ? html : html.slice(bodyAt);
    const adAt = body.indexOf('class="house-ad"');
    const slotAt = body.indexOf("data-sponsor-slot=");
    const h1At = body.search(/<h1\b/i);
    if (adAt === -1 || slotAt < adAt) errors.push(`${rel}: slot is not under the house-ad banner`);
    if (h1At !== -1 && slotAt > h1At) errors.push(`${rel}: slot is below the main heading`);
    if (SOLD_SPONSOR) {
      if (!expected.includes('rel="sponsored noopener"')) errors.push(`${rel}: sold banner lost rel`);
    } else if (expected.includes('rel="sponsored')) {
      errors.push(`${rel}: unsold slot is marked sponsored`);
    }
  }
}

if (existsSync(OUT)) walk(OUT);

function page(rel: string): string {
  const full = path.join(OUT, rel);
  if (!existsSync(full)) {
    errors.push(`${rel} is missing`);
    return "";
  }
  return readFileSync(full, "utf8");
}

if (existsSync(OUT)) {
  const en = page("advertise/index.html");
  const es = page("advertise/es/index.html");
  const quote = page("quote/index.html");
  const thanks = page("quote/thanks/index.html");
  const enTerms = [
    "One exclusive banner across the site during Israel election night results + 3 days, 27–30 Oct 2026, through 30 Oct 23:59 Israel time.",
    "Non-political businesses only: no candidates, parties, campaigns or issue advocacy in any country.",
    "Ads are reviewed and labelled 'Sponsored'.",
    "No payment is taken on this site.",
    "No traffic guarantees.",
    "Request a quote",
    QUOTE_FORM_ACTION,
    QUOTE_CHECKBOX_LABEL,
    ISRAEL_BANNER_QUOTE_WANT.en,
    'name="_subject"',
    "Map the General quote request",
    'name="_template"',
    'value="table"',
    'name="_honey"',
    'name="_next"',
  ];
  for (const phrase of enTerms) {
    if (!en.includes(phrase)) errors.push(`advertise: missing “${phrase}”`);
  }
  const esTerms = [
    "Un banner exclusivo en el conjunto del sitio durante los resultados de la noche electoral de Israel y los 3 días siguientes, del 27 al 30 de octubre de 2026, hasta las 23:59 hora de Israel.",
    "Solo negocios no políticos: ni candidaturas, ni partidos, ni campañas, ni defensa de causas, en ningún país.",
    "Los anuncios se revisan y se etiquetan como «Patrocinado».",
    "En este sitio no se cobra ningún pago.",
    "Sin garantías de tráfico.",
    "Solicitar presupuesto",
    QUOTE_FORM_ACTION,
    QUOTE_CHECKBOX_LABEL,
    ISRAEL_BANNER_QUOTE_WANT.es,
  ];
  for (const phrase of esTerms) {
    if (!es.includes(phrase)) errors.push(`advertise/es: missing “${phrase}”`);
  }
  if (!quote.includes(QUOTE_FORM_ACTION) || !quote.includes(QUOTE_CHECKBOX_LABEL)) {
    errors.push("quote page is missing the FormSubmit quote form");
  }
  if (!thanks.includes("price quote") || !thanks.includes("No payment is taken")) {
    errors.push("quote thanks page lost its quote-only wording");
  }
  const visible = (html: string) => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ");
  if (/joshua/i.test(visible(en)) || /\bllc\b/i.test(visible(en))) errors.push("advertise page names the owner");
  if (/joshua/i.test(visible(es)) || /\bllc\b/i.test(visible(es))) errors.push("Spanish advertise page names the owner");
  if (!/<html\b[^>]*\blang="es"/i.test(es)) errors.push("Spanish advertise page is not lang=es");
  const home = page("index.html");
  if (SPONSOR_SLOT_ENABLED) {
    if (!home.includes('data-sponsor-slot="open"') && !home.includes('data-sponsor-slot="sold"')) {
      errors.push("homepage is missing the sponsorship slot");
    }
    if (!home.includes('data-sponsor-deadline=""') || !home.includes(SPONSOR_OFFER_UNTIL)) {
      errors.push("homepage is missing the Israel-time deadline script");
    }
    if (/data-sponsor-slot="open"[^>]*\bhidden\b/.test(home)) errors.push("homepage ships the offer hidden");
  } else if (home.includes("data-sponsor-slot=")) {
    errors.push("homepage still shows a sponsorship slot while the slot is disabled");
  }
  for (const [name, html] of [
    ["homepage", home],
    ["advertise", en],
    ["advertise/es", es],
    ["quote", quote],
    ["quote/thanks", thanks],
  ] as const) {
    if (/buy\.stripe\.com|js\.stripe\.com|Pay \$1,000|Pagar \$1,000/i.test(html)) {
      errors.push(`${name} still has Stripe checkout or a fixed buy-now CTA`);
    }
  }
  const embed = page("il/embed/index.html");
  if (embed.includes("data-sponsor-slot")) errors.push("Israel embed has the sponsorship slot");
}

if (SPONSOR_SLOT_ENABLED && surfaces < 10) {
  errors.push(`only ${surfaces} sponsor surfaces; expected the homepage and country hubs`);
}
if (!SPONSOR_SLOT_ENABLED && surfaces !== 0) {
  errors.push(`expected zero sponsor surfaces while disabled; found ${surfaces}`);
}

if (errors.length) {
  console.error(`sponsor-slot: ${errors.length} problem(s)`);
  for (const line of errors.slice(0, 40)) console.error(`  - ${line}`);
  if (errors.length > 40) console.error(`  - … ${errors.length - 40} more`);
  process.exit(1);
}

console.log(
  `sponsor-slot: ${surfaces} surfaces, ${plain} other documents. quote form ${QUOTE_FORM_ACTION} (no Stripe checkout)`,
);
