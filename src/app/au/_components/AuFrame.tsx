import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContentTrust } from "@/components/ContentTrust";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CrossLinks } from "@/components/CrossLinks";
import { SourceList } from "@/components/SourceList";
import { SITE } from "@/data/site";
import type { SourceRef } from "@/data/au/sources";
import { RouteHero } from "@/components/CountryHero";
import { countryAccent } from "@/data/heroes";
import { breadcrumbJsonLd } from "@/lib/metadata";
import type { CSSProperties, ReactNode } from "react";

export function AuFrame({
  path,
  crumbs,
  eyebrow,
  title,
  lede,
  officeHref,
  officeLabel,
  sources,
  updated,
  children,
}: {
  path: string;
  crumbs: { name: string; path: string }[];
  eyebrow?: string;
  title: string;
  lede?: string;
  officeHref: string;
  officeLabel: string;
  sources: SourceRef[];
  updated?: string;
  children: ReactNode;
}) {
  const crumbItems = crumbs.map((item, index) => ({
    href: index === crumbs.length - 1 ? undefined : item.path,
    label: item.name,
  }));
  return (
    <article lang="en" className="country-article" data-country="au" style={{ "--country-accent": countryAccent("au") } as CSSProperties}>
      <JsonLd data={breadcrumbJsonLd(crumbs.map((item) => ({ name: item.name, path: item.path })))} />
      <Breadcrumbs items={crumbItems} />
      <RouteHero country="au" path={path} />
      <PageHeader eyebrow={eyebrow} title={title} lede={lede} />
      <ContentTrust updated={updated ?? SITE.lastUpdated} pagePath={path} officeHref={officeHref} officeLabel={officeLabel} />
      <div className="mt-8 space-y-8">{children}</div>
      <div className="mt-8">
        <CrossLinks />
      </div>
      <SourceList sources={sources} heading="Sources" />
    </article>
  );
}
