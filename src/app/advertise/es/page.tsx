import type { Metadata } from "next";
import { AdvertiseOffer } from "@/components/AdvertiseOffer";
import { SITE, absoluteUrl } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";

const description =
  "Solicite una cotización para un banner exclusivo. Desde $1,000, cotizado a solicitud. Sin pago en este sitio. Solo negocios no políticos.";

const base = pageMetadata({
  title: "Anunciar",
  description,
  path: "/advertise/es",
  lang: "es",
  alternatePath: "/advertise",
});

export const metadata: Metadata = {
  ...base,
  description,
  alternates: {
    canonical: absoluteUrl("/advertise/es"),
    languages: {
      en: absoluteUrl("/advertise"),
      es: absoluteUrl("/advertise/es"),
      "x-default": absoluteUrl("/advertise"),
    },
  },
  openGraph: {
    ...base.openGraph,
    description,
    title: `Anunciar · ${SITE.name}`,
  },
};

export default function AdvertiseSpanishPage() {
  return <AdvertiseOffer lang="es" />;
}
