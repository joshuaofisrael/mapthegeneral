/**
 * Fails the build when advertise quote copy drifts, Stripe payment links return,
 * or (when the open offer is enabled) the sponsorship slot is missing/duplicated.
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { htmlHead, isRedirectStub } from "../src/lib/adsense";
import { isEmbedRoute, languageFromRoute, routeFromHtmlFile } from "../src/lib/house-ad";
import {
  CONTACT_FORM_ACTION,
} from "../src/data/contact";
import {
  SPONSOR_OFFER_UNTIL,
  SPONSOR_QUOTE_PATH,
  SPONSOR_QUOTE_WANT,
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
  const thanks = page("advertise/thanks/index.html");
  const enTerms = [
    "Request a quote",
    "Guide price from $1,000; final price is quoted on request.",
    "No payment is taken on this site. If the placement is a fit, we reply by email with a price quote and invoice.",
    "This is a quote request, not a purchase. No payment is taken on this site.",
    CONTACT_FORM_ACTION,
    `${SPONSOR_QUOTE_WANT}`,
    'name="_subject"',
    "Map the General quote request",
    'name="_template"',
    'value="table"',
    'name="_honey"',
    "/advertise/thanks",
  ];
  for (const phrase of enTerms) {
    if (!en.includes(phrase)) errors.push(`advertise: missing “${phrase}”`);
  }
  const esTerms = [
    "Solicitar una cotización",
    "Precio orientativo desde $1,000; el precio final se cotiza a solicitud.",
    "En este sitio no se cobra ningún pago. Si el espacio encaja, respondemos por correo con una cotización y una factura.",
    "This is a quote request, not a purchase. No payment is taken on this site.",
    CONTACT_FORM_ACTION,
    "/advertise/thanks",
  ];
  for (const phrase of esTerms) {
    if (!es.includes(phrase)) errors.push(`advertise/es: missing “${phrase}”`);
  }
  if (!thanks.includes("reply by email with a price quote")) {
    errors.push("advertise/thanks: missing quote follow-up wording");
  }
  const banned = [/buy\.stripe\.com/i, /js\.stripe\.com/i, /\bstripe\b/i, /Pay \$1,000/, /Pagar \$1,000/];
  for (const [name, html] of [
    ["homepage", page("index.html")],
    ["advertise", en],
    ["advertise/es", es],
    ["advertise/thanks", thanks],
  ] as const) {
    for (const pattern of banned) {
      if (pattern.test(html)) errors.push(`${name} still has ${pattern}`);
    }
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
    errors.push("homepage still has a retired sponsorship slot");
  }
  const embed = page("il/embed/index.html");
  if (embed.includes("data-sponsor-slot")) errors.push("Israel embed has the sponsorship slot");
}

if (SPONSOR_SLOT_ENABLED && surfaces < 10) {
  errors.push(`only ${surfaces} sponsor surfaces; expected the homepage and country hubs`);
}
if (!SPONSOR_SLOT_ENABLED && surfaces !== 0) {
  errors.push(`retired offer still stamped ${surfaces} surfaces`);
}

if (errors.length) {
  console.error(`sponsor-slot: ${errors.length} problem(s)`);
  for (const line of errors.slice(0, 40)) console.error(`  - ${line}`);
  if (errors.length > 40) console.error(`  - … ${errors.length - 40} more`);
  process.exit(1);
}

console.log(
  `sponsor-slot: ${surfaces} surfaces, ${plain} other documents. quote ${SPONSOR_QUOTE_PATH} (enabled=${SPONSOR_SLOT_ENABLED})`,
);
