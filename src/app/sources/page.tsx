import Link from "@/components/AnchorLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Byline } from "@/components/Byline";
import { JsonLd } from "@/components/JsonLd";
import { OfficialNotice } from "@/components/OfficialNotice";
import { PageHeader } from "@/components/PageHeader";
import { COUNTRY_SOURCE_HUBS } from "@/data/country-sources";
import { SITE } from "@/data/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

const PATH = "/sources/";

export const metadata = pageMetadata({
  title: "Sources and methodology",
  description: `Where ${SITE.name} reads election dates, results, and place facts, and how those sources are cited on each page.`,
  path: PATH,
});

export default function SourcesPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Sources and methodology", path: PATH },
        ])}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Sources and methodology" }]} />
      <PageHeader
        eyebrow="Sources"
        title="Where the facts come from"
        lede="Each country page names the official body its dates and results were read from. This page lists those country source hubs and the method used across the site."
      />
      <Byline className="mt-0" />
      <p className="mb-4 text-sm text-ink-muted">Last updated: 29 December 2026. Unofficial information. Confirm with your official election office.</p>
      <div className="mb-6">
        <OfficialNotice compact />
      </div>
      <div className="prose-legal">
        <h2>Method</h2>
        <p>
          A sentence is printed when an official page printed it, and the page names the date that page was read. A
          figure, a date, or a name that was not on a source read for this release is left out rather than guessed.
          Past results are copied from an official count. This site does not invent a count, does not calculate seats
          of its own, and does not call winners.
        </p>
        <p>
          Search runs in the browser against a file shipped with the site. There are no accounts. Place directories
          use official statistical or electoral geographies named on the country sources page. A municipality page
          that does not yet carry enough distinctive narrative stays available at its URL and is marked noindex.
        </p>
        <p>
          If this site and an official source differ, the official source controls. The{" "}
          <Link href="/editorial-policy/">editorial and corrections policy</Link> says how a report is checked.
        </p>
        <h2>Country source hubs</h2>
        <p>
          Open the country page for the full citation list, access dates, and any gap that release recorded. The
          office named here is the body already cited on that country’s pages.
        </p>
        <ul>
          {COUNTRY_SOURCE_HUBS.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.name} sources</Link>
              {" — "}
              {item.office}
            </li>
          ))}
        </ul>
        <h2>United States</h2>
        <p>
          US election pages, including the 2026 midterms, are on the sibling site{" "}
          <a href={SITE.siblingUrl}>{SITE.siblingName}</a>. This site does not duplicate that coverage.
        </p>
        <p>
          See also: <Link href="/about/#editorial-methods">Editorial methods</Link> ·{" "}
          <Link href="/disclaimer/">Disclaimer</Link> · <Link href="/contact/">Contact</Link>
        </p>
      </div>
    </div>
  );
}
