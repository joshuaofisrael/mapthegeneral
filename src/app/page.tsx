import { EditorialPreview } from "@/components/EditorialPreview";
import { HomeElectionNight } from "@/components/HomeElectionNight";
import Link from "@/components/AnchorLink";
import { Byline } from "@/components/Byline";
import { CountryHero } from "@/components/CountryHero";
import { CrossLinks } from "@/components/CrossLinks";
import { EmailSignup } from "@/components/EmailSignup";
import { HomeFaq } from "@/components/HomeFaq";
import { JsonLd } from "@/components/JsonLd";
import { OfficialNotice } from "@/components/OfficialNotice";
import { SearchBox } from "@/components/SearchBox";
import { countryAccent } from "@/data/heroes";
import { homeFaqJsonLd } from "@/data/home-faq";
import { LEARN_EXTRA, learnCards } from "@/data/learn";
import { SITE } from "@/data/site";
import { MUNICIPALITY_PAGE_COUNT } from "@/data/spain/municipalities";
import { COMMUNITIES } from "@/data/spain/places";
import { ui } from "@/data/spain/ui";
import { ELECTION_WINDOWS } from "@/data/election-law";
import { isListedElection, upcomingElectionCards, utcToday } from "@/data/election-seo";
import { NIGHT_ELECTIONS } from "@/data/election-night";
import { registryCountries } from "@/lib/country-registry";
import { STAGE_BADGE, formatPollingDay, recentElections, upcomingElections } from "@/data/results-hub";
import { pageMetadata } from "@/lib/metadata";
import type { CSSProperties } from "react";

/** Distinct from the site default so the unique-meta pass leaves the homepage alone. */
const HOME_DESCRIPTION =
  "Map the General: world election maps and live results. Latest counts from Israel and New Zealand, Spain on 29 November 2026, and the next elections. Unofficial.";

export const metadata = pageMetadata({
  title: SITE.name,
  description: HOME_DESCRIPTION,
  path: "/",
});

export default function HomePage() {
  const copy = ui("en");
  const extraCountries = registryCountries().filter((country) => country.code !== "es");
  const upcoming = upcomingElectionCards();
  const listed = new Set(upcoming.map((item) => item.href));
  const nightCards = NIGHT_ELECTIONS.flatMap((item) => {
    const href = item.links.find((link) => link.lang === "en")?.href ?? item.links[0]?.href;
    const pollingDay = ELECTION_WINDOWS.find((window) => window.id === item.id)?.pollingDay;
    if (!href || listed.has(href) || !pollingDay || !isListedElection(pollingDay, utcToday())) return [];
    return [{ href, label: item.title, detail: item.detail, recent: false }];
  });
  const homeElections = [...nightCards, ...upcoming].sort((a, b) => a.label.localeCompare(b.label));
  const latest = recentElections().filter((item) => item.resultsPath).slice(0, 3);
  const nextUp = upcomingElections().slice(0, 8);
  const explainers = learnCards().slice(0, 6);
  const startCards = [
    {
      href: "/search/",
      title: "Search places",
      body: "Find a country, community, province, or municipality. Matching runs in the browser against a file shipped with the site.",
    },
    {
      href: "/election-calendar/",
      title: "Election calendar",
      body: "Upcoming polling days in date order, each tied to the election authority or legal instrument cited on that election’s guide.",
    },
    {
      href: "/countries/",
      title: "Country hubs",
      body: "Open a country guide for the elections, maps, and sources in this release. US midterm pages stay on Map the Midterms.",
    },
    {
      href: "/results/",
      title: "Election results",
      body: "Latest counts copied from official election authorities, labelled preliminary or official final, with the time each figure was read.",
    },
    {
      href: "/learn/",
      title: "Explainers",
      body: "How elections work in the countries this site covers. The wording is ours. The rules belong to the official pages cited on each guide.",
    },
  ];
  return (
    <div className="space-y-12">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: SITE.name,
          url: `${SITE.url}/`,
          description: HOME_DESCRIPTION,
          isPartOf: { "@type": "WebSite", name: SITE.name, url: `${SITE.url}/` },
        }}
      />
      <JsonLd data={homeFaqJsonLd} />
      <section className="overflow-hidden rounded-2xl border border-navy-deep bg-navy-deep text-white shadow-card">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
          <div className="order-2 px-5 py-8 sm:px-8 sm:py-10 lg:order-1 lg:py-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-soft">
              World election maps and live results
            </p>
            <h1 className="mt-3 max-w-xl font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Map the General: world election maps and live results
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-white/85">
              Election results as they are counted, copied from official election authorities with the time each
              figure was read, plus guides to{" "}
              <a className="font-medium text-white underline" href="#countries">
                the countries covered so far
              </a>
              . {SITE.name} is unofficial and
              independent. It is not affiliated with any government or election authority, it does not call winners,
              and it does not tell you how to vote.
            </p>
            <p className="mt-3 text-sm leading-6 text-white/75">{SITE.officialNotUs}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {startCards.map((cta) => (
                <Link
                  key={cta.href}
                  href={cta.href}
                  className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-navy hover:bg-navy-soft"
                >
                  {cta.title}
                </Link>
              ))}
            </div>
          </div>
          <div className="home-hero-visual order-1 bg-navy-deep lg:order-2">
            <CountryHero code="es" priority sizes="(min-width: 1024px) 28rem, 100vw" framed={false} />
          </div>
        </div>
      </section>
      <Byline className="mt-0" />
      <OfficialNotice />
      <CrossLinks omitHref="/" />
      <section className="max-w-3xl">
        <HomeElectionNight />
        <section className="mt-8" aria-labelledby="home-latest-results">
          <h2 id="home-latest-results" className="font-serif text-2xl font-semibold">
            Latest election results
          </h2>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {latest.map((item) => (
              <li key={item.id} className="rounded-xl border-2 border-navy/30 bg-paper-card p-5 shadow-card">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                  {STAGE_BADGE[item.stage]} · {formatPollingDay(item.pollingDay)}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold">
                  <Link className="hover:text-navy" href={item.resultsPath!}>
                    {item.searchLabel}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{item.stageNote}</p>
              </li>
            ))}
            <li className="rounded-xl border border-line bg-paper-card p-5 shadow-card">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">United States · 3 November 2026</p>
              <h3 className="mt-1 font-serif text-xl font-semibold">
                <a className="hover:text-navy" href={`${SITE.siblingUrl}/results/2026/`}>
                  US midterm results
                </a>
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-muted">US results are on the sibling site {SITE.siblingName}.</p>
            </li>
          </ul>
        </section>
        <section className="mt-8" aria-labelledby="home-next-elections">
          <h2 id="home-next-elections" className="font-serif text-2xl font-semibold">
            Next elections
          </h2>
          <ul className="mt-3 divide-y divide-line rounded-xl border border-line bg-paper-card text-sm">
            {nextUp.map((item) => (
              <li key={item.id} className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3">
                <Link className="font-semibold text-navy underline" href={item.resultsPath ?? item.guidePath}>
                  {item.resultsPath ? item.searchLabel : `${item.countryName}: ${item.name}`}
                </Link>
                <time className="text-ink-muted" dateTime={item.pollingDay}>
                  {formatPollingDay(item.pollingDay)}
                </time>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm">
            <Link className="text-navy underline" href="/results/">
              All election results
            </Link>
            {" · "}
            <Link className="text-navy underline" href="/results/#calendar">
              Full election calendar
            </Link>
          </p>
        </section>
        <EditorialPreview path="/" />
      </section>

      <section>
        <h2 className="font-serif text-2xl font-semibold">Where to start</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {startCards.map((cta) => (
            <article key={cta.href} className="rounded-xl border border-line border-t-4 border-t-navy bg-paper-card p-5 shadow-card">
              <h3 className="font-serif text-xl font-semibold">
                <Link className="hover:text-navy" href={cta.href}>
                  {cta.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-muted">{cta.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-semibold">Search</h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          The index is a file shipped with the site. Matching runs in your browser.
        </p>
        <div className="mt-4 max-w-2xl">
          <SearchBox
            placeholder="Country, community, province, or municipality"
            postcodeNote={copy.postcodeGap}
          />
        </div>
      </section>

      {homeElections.length > 0 ? (
        <section id="upcoming-elections">
          <h2 className="font-serif text-2xl font-semibold">Upcoming and recent elections</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-muted">
            Polling days in the next 60 days, elections held in the last 14 days, and the New South Wales state
            election of 13 March 2027, from the election registry. A recently held election stays on this list for 14
            days after polling day, then drops off. Each card links to that election’s page.
          </p>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {homeElections.map((item) => (
              <li key={item.href} className="rounded-xl border border-line bg-paper-card p-5 shadow-card">
                {item.recent ? (
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">Recently held</p>
                ) : null}
                <h3 className="font-serif text-xl font-semibold">
                  <Link className="hover:text-navy" href={item.href}>
                    {item.label}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{item.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section id="countries">
        <h2 className="font-serif text-2xl font-semibold">Countries</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-muted">
          Each card opens that country’s guide. Where a card shows a photograph, it is an AI-generated image of a public
          place, and the country page captions it “AI-generated image”. Those images are not placed on municipality
          pages. Ireland, Norway, Sweden, Brazil, Serbia, Israel, New Zealand, Taiwan, Estonia, the Netherlands and Finland have no photograph in this release.
        </p>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          <li
            className="country-card overflow-hidden rounded-xl border border-line bg-paper-card shadow-card"
            style={{ "--country-accent": countryAccent("es"), borderTopColor: countryAccent("es") } as CSSProperties}
          >
            <CountryHero code="es" priority={false} sizes="(min-width: 768px) 34rem, 100vw" framed={false} />
            <div className="p-5">
              <h3 className="font-serif text-2xl font-semibold">
                <Link className="hover:text-navy" href="/es/">
                  Spain
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-muted">
                General election for the Congreso de los Diputados and the Senado, Sunday, 29 November
                2026, called by Real Decreto 806/2026. This release has the national page,{" "}
                {COMMUNITIES.length} autonomous communities and cities, 50 provinces, and{" "}
                {MUNICIPALITY_PAGE_COUNT.toLocaleString("en-US")} municipalities, in Spanish and English.
              </p>
              <p className="mt-3 flex flex-wrap gap-4 text-sm">
                <Link className="font-medium text-navy hover:underline" href="/es/en/">
                  English
                </Link>
                <Link className="font-medium text-navy hover:underline" href="/es/es/">
                  Español
                </Link>
                <Link className="font-medium text-navy hover:underline" href="/es/en/elections/cortes-generales-2026/">
                  29 November 2026
                </Link>
              </p>
            </div>
          </li>
          {extraCountries.map((country) => (
            <li
              key={country.code}
              className="country-card overflow-hidden rounded-xl border border-line bg-paper-card shadow-card"
              style={
                {
                  "--country-accent": countryAccent(country.code),
                  borderTopColor: countryAccent(country.code),
                } as CSSProperties
              }
            >
              <CountryHero code={country.code} priority={false} sizes="(min-width: 768px) 34rem, 100vw" framed={false} />
              <div className="p-5">
                <h3 className="font-serif text-2xl font-semibold">
                  <Link className="hover:text-navy" href={country.href}>
                    {country.name}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{country.summary}</p>
                <p className="mt-3 flex flex-wrap gap-4 text-sm">
                  {country.links.map((link) => (
                    <Link key={link.href} className="font-medium text-navy hover:underline" href={link.href}>
                      {link.label}
                    </Link>
                  ))}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-serif text-2xl font-semibold">How elections work</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-muted">
          Practical guides already published on the country hubs. Each one describes official pages. They do not
          predict a winner.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {explainers.map((card) => (
            <li key={card.slug}>
              <Link className="font-medium text-navy hover:underline" href={card.href}>
                {card.title}
              </Link>
            </li>
          ))}
          {LEARN_EXTRA.slice(0, 2).map((item) => (
            <li key={item.href}>
              <Link className="font-medium text-navy hover:underline" href={item.href}>
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm">
          <Link className="font-medium text-navy hover:underline" href="/learn/">
            All explainers
          </Link>
        </p>
      </section>

      <section className="rounded-xl border border-line bg-paper-card p-5">
        <h2 className="font-serif text-2xl font-semibold">United States midterms</h2>
        <p className="mt-2 text-sm leading-6 text-ink-muted">
          The 2026 U.S. midterm pages are on the sibling site {SITE.siblingName}.
        </p>
        <p className="mt-3">
          <a className="font-medium text-navy underline" href={SITE.siblingUrl}>
            {SITE.siblingUrl}
          </a>
        </p>
      </section>

      <EmailSignup />
      <HomeFaq />
    </div>
  );
}
