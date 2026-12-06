import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContentTrust } from "@/components/ContentTrust";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SourceList } from "@/components/SourceList";
import { SITE } from "@/data/site";
import { RouteHero } from "@/components/CountryHero";
import { countryAccent } from "@/data/heroes";
import { breadcrumbJsonLd } from "@/lib/metadata";
import type { CSSProperties } from "react";
import type { SourceRef, ChLang } from "../../../data/ch/types";
import { localDate, officeLabel, trustCopy, ui } from "../../../data/ch/ui";
import { ChLanguageSwitch } from "./LanguageSwitch";

export function ChFrame({
  lang,
  path,
  crumbs,
  eyebrow,
  title,
  lede,
  officeHref,
  sources,
  checkedOn,
  children,
}: {
  lang: ChLang;
  path: string;
  crumbs: { name: string; path: string }[];
  eyebrow?: string;
  title: string;
  lede?: string;
  officeHref: string;
  sources: SourceRef[];
  /** English site date, such as "December 6, 2026", when this page was checked on its own. */
  checkedOn?: string;
  children: ReactNode;
}) {
  const copy = ui(lang);
  const crumbItems = crumbs.map((item, index) => ({
    href: index === crumbs.length - 1 ? undefined : item.path,
    label: item.name,
  }));
  return (
    <article lang={lang} className="country-article" data-country="ch" style={{ "--country-accent": countryAccent("ch") } as CSSProperties}>
      <JsonLd data={breadcrumbJsonLd(crumbs.map((item) => ({ name: item.name, path: item.path })))} />
      <ChLanguageSwitch lang={lang} path={path} />
      <Breadcrumbs items={crumbItems} />
      <RouteHero country="ch" path={path} />
      <PageHeader eyebrow={eyebrow} title={title} lede={lede} />
      <ContentTrust
        updated={localDate(checkedOn ?? SITE.lastUpdated, lang)}
        pagePath={path}
        officeHref={officeHref}
        officeLabel={officeLabel(lang)}
        copy={trustCopy(lang)}
      />
      <div className="mt-8 space-y-8">{children}</div>
      <SourceList sources={sources} heading={copy.sourcesHeading} />
    </article>
  );
}
