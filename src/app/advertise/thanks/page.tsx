import Link from "@/components/AnchorLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { SITE } from "@/data/legal-entity";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Quote request sent",
  description: `Thank you for your ${SITE.name} quote request. We reply by email with a price quote. No payment is taken on this site.`,
  path: "/advertise/thanks",
});

export default function AdvertiseThanksPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Advertise", path: "/advertise" },
          { name: "Quote request sent", path: "/advertise/thanks" },
        ])}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: "/advertise", label: "Advertise" },
          { label: "Quote request sent" },
        ]}
      />
      <PageHeader eyebrow="Advertise" title="Thank you" lede="Your quote request was sent." />
      <div className="prose-legal">
        <p>
          Thank you for contacting {SITE.name}. Your quote request was delivered to the {SITE.name}{" "}
          team. We reply by email with a price quote. No payment is taken on this site; if we proceed,
          payment is arranged manually by invoice off-site.
        </p>
        <p>
          If you need to add anything, use the <Link href="/advertise/">quote request form</Link>{" "}
          again, or the <Link href="/contact/">contact form</Link>.
        </p>
        <p>
          <Link href="/">Back to the home page</Link>
        </p>
      </div>
    </div>
  );
}
