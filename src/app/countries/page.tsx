import Link from "@/components/AnchorLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Byline } from "@/components/Byline";
import { CrossLinks } from "@/components/CrossLinks";
import { JsonLd } from "@/components/JsonLd";
import { OfficialNotice } from "@/components/OfficialNotice";
import { PageHeader } from "@/components/PageHeader";
import { SITE, absoluteUrl } from "@/data/site";
import { countryHubs } from "@/lib/country-hubs";
import { registryCountries } from "@/lib/country-registry";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

const PATH = "/countries/";

export const metadata = pageMetadata({
  title: "Country hubs",
  description:
    "Country hubs on Map the General: national guides, election pages, and sources for each country this site covers. Unofficial information.",
  path: PATH,
});

const SPAIN = {
  code: "es",
  name: "Spain",
  href: "/es/",
  summary:
    "General election for the Congreso de los Diputados and the Senado, called by Real Decreto 806/2026. National page, autonomous communities, provinces and municipalities, in Spanish and English.",
};

export default function CountriesPage() {
  const hubs = countryHubs();
  const cards = [
    SPAIN,
    ...registryCountries()
      .filter((country) => country.code !== "es")
      .map((country) => ({
        code: country.code,
        name: country.name,
        href: country.href.endsWith("/") ? country.href : `${country.href}/`,
        summary: country.summary,
      })),
  ].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="space-y-8">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Country hubs", path: PATH },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Country hubs",
            url: absoluteUrl(PATH),
            isPartOf: { "@type": "WebSite", name: SITE.name, url: absoluteUrl("/") },
            mainEntity: {
              "@type": "ItemList",
              itemListElement: cards.map((card, index) => ({
                "@type": "ListItem",
                position: index + 1,
                name: card.name,
                url: absoluteUrl(card.href),
              })),
            },
          },
        ]}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Country hubs" }]} />
      <PageHeader
        eyebrow="Countries"
        title="Country hubs"
        lede={`${SITE.name} covers ${cards.length} countries. Each hub names the election, the official source, and the pages in this release. Municipality directories stay on the country pages. This list is the same set of hubs already linked from the homepage.`}
      />
      <Byline className="mt-0" />
      <p className="text-sm text-ink-muted">Last updated: 29 December 2026. Unofficial information. Confirm with your official election office.</p>
      <OfficialNotice compact />
      <ul className="grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <li key={card.code} className="rounded-xl border border-line border-t-4 border-t-navy bg-paper-card p-5 shadow-card">
            <h2 className="font-serif text-xl font-semibold">
              <Link className="hover:text-navy" href={card.href}>
                {card.name}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">{card.summary}</p>
            <p className="mt-3 text-sm">
              <Link className="font-medium text-navy hover:underline" href={card.href}>
                Open the {card.name} hub
              </Link>
            </p>
          </li>
        ))}
      </ul>
      <p className="text-sm text-ink-muted">
        Native names used in the header menu: {hubs.map((hub) => hub.name).join(", ")}.
      </p>
      <CrossLinks omitHref={PATH} />
    </div>
  );
}
