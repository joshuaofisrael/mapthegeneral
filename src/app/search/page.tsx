import { Suspense } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Byline } from "@/components/Byline";
import { CrossLinks } from "@/components/CrossLinks";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SearchPanel } from "@/components/SearchPanel";
import { ui } from "@/data/spain/ui";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Search",
  description:
    "Search countries, communities, provinces, and municipalities. Matching runs in the browser. Unofficial information.",
  path: "/search",
});

export default function SearchPage() {
  const copy = ui("en");
  return (
    <div className="mx-auto max-w-3xl">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Search", path: "/search" }])} />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Search" }]} />
      <PageHeader
        eyebrow="Search"
        title="Search the guide"
        lede="Country, community, and province names. The index file is loaded in your browser."
      />
      <Byline className="mt-0" />
      <div className="prose-legal mt-4">
        <p>
          Search is the place lookup for this site. Type a country, a community, a province, or a municipality. The
          index is a file shipped with the site, and matching runs in your browser. A search is not an official
          electoral roll, a voter-file check, or a registration lookup. Confirm a district or a polling place with
          the official election office named on the country page.
        </p>
      </div>
      <div className="mt-6">
        <Suspense fallback={<p className="text-sm text-ink-muted">Loading search.</p>}>
          <SearchPanel postcodeNote={copy.postcodeGap} />
        </Suspense>
      </div>
      <div className="mt-8">
        <CrossLinks omitHref="/search/" />
      </div>
    </div>
  );
}
