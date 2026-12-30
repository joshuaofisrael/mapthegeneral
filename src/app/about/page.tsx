import Link from "@/components/AnchorLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Byline } from "@/components/Byline";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/data/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description: `About ${SITE.name}, an unofficial, independent site for live election results worldwide and election guides.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "About" }]} />
      <PageHeader
        eyebrow="About"
        title={SITE.name}
        lede="An unofficial, independent site for live election results worldwide, with guides to each election it covers. Figures are copied from official sources, with the time they were read."
      />
      <Byline />
      <div className="prose-legal mt-6">
        <h2>What this site is</h2>
        <p>
          {SITE.name} publishes live election results worldwide and sourced guides to each election it covers.
          Results pages copy counts from the official election authority, or a named outlet carrying its data, and
          label each figure with its stage (preliminary or official final), its source and the time it was read. The{" "}
          <Link href="/results/">results hub</Link> lists every covered election and the next polling days. This site
          does not calculate seats and does not call winners. Pages name the official source and the date that source
          was read. Where a fact was not on a source read for
          this release, the page says so. Ireland, Norway and Sweden are national hubs added from official
          pages read on 23 October 2026. They have no municipality pages, no candidate names and no live tracker.
        </p>
        <h2>Images</h2>
        <p>
          The photographs on the home-page country cards, on each country hub, and at the top of election pages are
          AI-generated images. Every one is captioned “AI-generated image”. They show a public building or place
          connected with that country. They are not photographs of a real event, they contain no real people, and they
          are not official election pictures. Municipality pages do not carry them. Pages for a country without one of
          these images use the plain site card instead.
        </p>
        <h2 id="editorial-methods">Editorial methods and sources</h2>
        <p>
          <strong>Last updated: 7 November 2026.</strong> Map the General Editorial Team writes the previews on the
          homepage, on each country hub, and on the election pages that carry one. The byline is the team. A personal
          name is not used on those pages.
        </p>
        <p>
          A preview states what an official page printed, and the date that page was read. A figure, a date, or a name
          that was not on a page read for the release is left out. The preview does not endorse a candidate, a party, or
          a list, and it does not tell a reader how to vote.
        </p>
        <p>
          Past results are copied from an official count. A party’s programme is that party’s own text. A preview names
          a party when an official register, an official count, or a calling instrument names it. It does not rewrite a
          programme that was not read, and it does not rank parties.
        </p>
        <p>
          These pages do not publish voting-intention figures, samples of voters leaving stations, or seat forecasts,
          including during a legal blackout. The dated windows are in the election-law table: Israel until the polls
          close on 27 October 2026, Italy from 31 October 2026 for the Chieti by-election, Spain’s five-day rule before
          29 November 2026, and the other rows in that table. When a rule is unclear, the page still prints no such
          figure.
        </p>
        <p>
          Sources are linked at the end of each preview and on the country sources page. A correction goes through the{" "}
          <Link href="/contact/">contact page</Link>. Who operates the site is stated on the{" "}
          <Link href="/imprint/">legal notice</Link>.
        </p>
        <p>
          Our compilation and drafting are AI-assisted. Dates, candidate eligibility and results must be
          checked against the linked election authority; preliminary counts are not certified results.
          We do not manufacture missing local officeholders or treat a population directory as election reporting.
        </p>
        <p>
          To request a correction, send the page URL, the disputed statement and an authoritative source
          through <Link href="/contact/">Contact</Link>. We review the evidence, correct material errors,
          and record substantive changes in the <Link href="/copyright/#corrections">corrections log</Link>.
          Advertising partners have no role in editorial decisions. This independently operated site is
          published from the United States; the operator is identified in our <Link href="/imprint/">legal notice</Link>.
        </p>
        <h2>Who runs this site</h2>
        <p>
          Who operates this site is stated on the <Link href="/imprint/">legal notice</Link>. Questions, corrections,
          and business inquiries go through the <Link href="/contact/">contact form</Link>. Our standards are on the{" "}
          <Link href="/editorial-policy/">editorial and corrections policy</Link> and{" "}
          <Link href="/image-policy/">image policy</Link> pages. The country source hubs are listed on the{" "}
          <Link href="/sources/">sources and methodology</Link> page.
        </p>
        <h2>How the site is funded</h2>
        <p>
          Display advertising, when shown, is described on the <Link href="/advertising/">advertising disclosure</Link>.
          We take no money or advertising from candidates, campaigns, parties, or political committees. Ads do not
          affect what we cover or how we describe it. The site does not sell political advertising or endorsements.
        </p>
        <h2>What this site is not</h2>
        <ul>
          <li>Not an official election website and not affiliated with any government or party</li>
          <li>Not legal, voting, or election-administration advice, and not a how-to</li>
          <li>Not an endorsement of any candidate, party, or list</li>
          <li>Not a political committee and not a place to give money to a campaign</li>
          <li>Not a certified-results service</li>
        </ul>
        <p>
          The United States 2026 midterm pages are on{" "}
          <a href={SITE.siblingUrl}>{SITE.siblingName}</a>.
        </p>
        <p>
          Who operates this site is stated on the <Link href="/imprint/">legal notice</Link>. Use the{" "}
          <Link href="/contact/">contact page</Link> to write in. This site does not publish a personal
          email address.
        </p>
        <p>
          Read the <Link href="/disclaimer/">disclaimer</Link>, <Link href="/privacy/">privacy policy</Link>,{" "}
          <Link href="/terms/">terms of use</Link>, <Link href="/copyright/">copyright and corrections</Link>,{" "}
          <Link href="/editorial-policy/">editorial policy</Link>, <Link href="/sources/">sources</Link>,
          and <Link href="/advertising/">advertising disclosure</Link>.
        </p>
      </div>
    </div>
  );
}
