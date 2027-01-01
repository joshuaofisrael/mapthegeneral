import Link from "@/components/AnchorLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/data/legal-entity";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Quote request sent",
  description: `Thank you. Your quote request was sent to the ${SITE.name} team. We will reply by email with a price quote.`,
  path: "/quote/thanks",
});

export default function QuoteThanksPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Request a quote", path: "/quote" },
          { name: "Quote request sent", path: "/quote/thanks" },
        ])}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/quote", label: "Request a quote" },
          { label: "Quote request sent" },
        ]}
      />
      <PageHeader eyebrow="Quotes" title="Thank you" lede="Your quote request was sent." />
      <div className="prose-legal">
        <p>
          Thank you. Your request was delivered to the {SITE.name} team. We will reply by email with
          a price quote. No payment is taken on this site. If you accept the quote, payment is
          arranged manually by invoice.
        </p>
        <p>
          If you need to add anything, use the <Link href="/quote/">quote form</Link> again, or the{" "}
          <Link href="/contact/">contact form</Link> for other messages.
        </p>
        <p>
          <Link href="/">Back to the home page</Link>
        </p>
      </div>
    </div>
  );
}
