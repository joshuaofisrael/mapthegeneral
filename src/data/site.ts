const DEFAULT_SITE_URL = "https://mapthegeneral.com";

/** 160 is the limit for both code points and UTF-8 bytes. A curly apostrophe made the old line 162 bytes. */
function homepageDescription(): string {
  const description =
    "Live election results worldwide from official sources, with dated updates, plus the calendar of next elections. Spain votes 29 November 2026. Unofficial.";
  const chars = [...description].length;
  const bytes = new TextEncoder().encode(description).length;
  if (chars > 160 || bytes > 160) {
    throw new Error(`Homepage description is ${chars} characters and ${bytes} bytes; the limit is 160.`);
  }
  return description;
}

function publicSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, "");
}

export const SITE = {
  name: "Map the General",
  tagline: "Live election results worldwide",
  description: homepageDescription(),
  url: publicSiteUrl(),
  streetAddress: "5640 W Maple Rd, Ste 101",
  locality: "West Bloomfield",
  region: "MI",
  postalCode: "48322",
  addressCountry: "US",
  location: "5640 W Maple Rd, Ste 101, West Bloomfield, MI 48322",
  officialNotUs: "Unofficial information. Confirm with your official election office.",
  lastUpdated: "October 18, 2026",
  lastUpdatedIso: "2026-10-18",
  siblingUrl: "https://mapthemidterms.com",
  siblingName: "Map the Midterms",
} as const;

export const LEGAL_NAV = [
  { href: "/terms/", label: "Terms" },
  { href: "/disclaimer/", label: "Disclaimer" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/copyright/", label: "Copyright" },
  { href: "/editorial-policy/", label: "Editorial policy" },
  { href: "/image-policy/", label: "Image policy" },
  { href: "/sources/", label: "Sources" },
  { href: "/advertising/", label: "Advertising" },
  { href: "/imprint/", label: "Legal notice" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
  { href: "/about/#editorial-methods", label: "Editorial & corrections" },
] as const;

/** Header and footer trust links, matching the sister-site pattern. */
export const TRUST_NAV = [
  { href: "/contact/", label: "Contact" },
  { href: "/privacy/", label: "Privacy" },
  { href: "/terms/", label: "Terms" },
  { href: "/disclaimer/", label: "Disclaimer" },
] as const;

export const PRIMARY_NAV = [
  { href: "/search/", label: "Search" },
  { href: "/election-calendar/", label: "Calendar" },
  { href: "/results/", label: "Results" },
  { href: "/learn/", label: "Learn" },
  { href: "/about/", label: "About" },
] as const;

/** Report-an-error target. The page path is the `url` query on /contact/. */
export function reportErrorHref(path: string): string {
  const trimmed = path.trim();
  const withSlash = trimmed === "/" ? "/" : `${trimmed.replace(/\/+$/, "")}/`;
  return `/contact/?url=${encodeURIComponent(withSlash)}`;
}

/** Apex canonical URL. Directory routes use a trailing slash for GitHub Pages. */
export function absoluteUrl(path: string = "/"): string {
  const base = SITE.url.replace(/\/+$/, "");
  if (!path || path === "/") {
    return `${base}/`;
  }
  const clean = path.replace(/^\/+|\/+$/g, "");
  return `${base}/${clean}/`;
}
