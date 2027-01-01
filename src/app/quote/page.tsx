import Link from "@/components/AnchorLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { QuoteForm } from "@/components/QuoteForm";
import { SITE } from "@/data/legal-entity";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Request a quote",
  description: `Request a price quote from ${SITE.name}. No payment is taken on this site; we reply by email with a quote and invoice.`,
  path: "/quote",
});

export default function QuotePage() {
  return (
    <div className="mx-auto max-w-3xl">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Request a quote", path: "/quote" },
        ])}
      />
      <Breadcrumbs items={[{ href: "/", label: "Home" }, { label: "Request a quote" }]} />
      <PageHeader
        eyebrow="Quotes"
        title="Request a quote"
        lede={`Tell us what you need. ${SITE.name} replies by email with a price quote. No payment is taken on this site.`}
      />
      <div className="prose-legal">
        <p>
          Use this form for sponsorship, advertise-with-us placements, or other paid work. Prices may
          be shown elsewhere as a guide (for example “from $1,000”) or as “quoted on request.” A
          submitted form is a quote request only. If you accept the emailed quote, payment is handled
          manually by invoice off this site.
        </p>
        <p>
          For the Israel election-night banner terms, see <Link href="/advertise/">Advertise</Link>.
          General questions belong on the <Link href="/contact/">contact page</Link>.
        </p>
        <h2>Quote form</h2>
        <QuoteForm />
      </div>
    </div>
  );
}
