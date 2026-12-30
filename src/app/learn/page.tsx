import Link from "@/components/AnchorLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Byline } from "@/components/Byline";
import { CrossLinks } from "@/components/CrossLinks";
import { OfficialNotice } from "@/components/OfficialNotice";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { LEARN_EXTRA, learnCards } from "@/data/learn";
import { SITE } from "@/data/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

const PATH = "/learn/";

export const metadata = pageMetadata({
  title: "Election explainers",
  description:
    "How elections work in the countries Map the General covers. Each guide cites the official pages it describes. Unofficial.",
  path: PATH,
});

export default function LearnIndexPage() {
  const cards = learnCards();
  return (
    <div className="space-y-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Learn", path: PATH },
        ])}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Learn" }]} />
      <PageHeader
        eyebrow="Learn"
        title="How elections work in the countries we cover"
        lede={`${SITE.name} explainers describe official pages. The wording is ours. The rules belong to election authorities and to statute. Nothing here predicts a winner or tells a reader how to vote.`}
      />
      <Byline className="mt-0" />
      <p className="text-sm text-ink-muted">Last updated: 29 December 2026. Unofficial information. Confirm with your official election office.</p>
      <OfficialNotice compact />
      <div className="prose-legal max-w-3xl">
        <p>
          Each country hub already carries a practical guide drawn from official pages read for this release. This
          library gathers those guides in one place so a reader can open the Spain, Canada, or Ireland explainer
          without first hunting through the country directory. The guide text stays on the country hub, with the same
          sources and the same gaps. A fact that was not on a page read for the release is left out.
        </p>
        <p>
          The guides describe levels of government, who the official page says may vote, and how a ballot is marked
          when that page printed the rule. They do not merge different franchises into one rule, they do not name
          candidates unless an official list on that hub already names them, and they do not publish voting-intention
          figures. Where a country has no practical guide in this release, the country hub and its sources page remain
          the starting point.
        </p>
        <p>
          New Zealand’s longer election articles sit beside the country guides because they already explain the 2026
          general election, results night, and the official count. The results hub explains how this site labels a
          preliminary count and an official final. Corrections go through the contact page.
        </p>
      </div>
      <ul className="grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <li key={card.slug} className="rounded-xl border border-line border-t-4 border-t-navy bg-paper-card p-5 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy">{card.name}</p>
            <h2 className="mt-1 font-serif text-xl font-semibold">
              <Link className="hover:text-navy" href={card.href}>
                {card.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">{card.description}</p>
            <p className="mt-3 text-sm">
              <Link className="font-medium text-navy hover:underline" href={card.sourcesHref}>
                Sources for {card.name}
              </Link>
            </p>
          </li>
        ))}
      </ul>
      <section>
        <h2 className="font-serif text-2xl font-semibold">More explainers</h2>
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {LEARN_EXTRA.map((item) => (
            <li key={item.href} className="rounded-xl border border-line bg-paper-card p-5 shadow-card">
              <h3 className="font-serif text-xl font-semibold">
                <Link className="hover:text-navy" href={item.href}>
                  {item.title}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-muted">{item.description}</p>
            </li>
          ))}
        </ul>
      </section>
      <CrossLinks omitHref={PATH} />
    </div>
  );
}
