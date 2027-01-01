import Link from "@/components/AnchorLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { QuoteForm } from "@/components/QuoteForm";
import { ISRAEL_BANNER_QUOTE_WANT } from "@/data/quote";
import { SITE } from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/metadata";

const COPY = {
  en: {
    eyebrow: "Sponsorship",
    title: "Request a quote for the banner",
    lede: "One exclusive sponsor on the homepage and every country hub during Israel election night results + 3 days, 27–30 Oct 2026. Guide price from $1,000 — quoted on request.",
    termsTitle: "Terms",
    where:
      "shows the banner on the homepage and on each country hub during Israel election night results and the next 3 days. It does not appear in the Israel results embed. One sponsor occupies the slot through 30 Oct 2026 at 23:59 Israel time.",
    terms: [
      "One exclusive banner across the site during Israel election night results + 3 days, 27–30 Oct 2026, through 30 Oct 23:59 Israel time.",
      "Non-political businesses only: no candidates, parties, campaigns or issue advocacy in any country.",
      "Ads are reviewed and labelled 'Sponsored'.",
      "No payment is taken on this site. You receive a price quote by email; if you accept, payment is by manual invoice. The banner runs only after the ad is approved and the quote is accepted.",
      "No traffic guarantees. A guide of from $1,000 is not a fixed buy-now price.",
    ],
    after:
      "Submit the quote form below. We reply by email with a price and handle payment manually off this site. The fee, once quoted and accepted, is for the placement. It is not a promise of visits.",
    cta: "Request a quote",
    formTitle: "Quote form",
    home: "Home",
    crumb: "Advertise",
  },
  es: {
    eyebrow: "Patrocinio",
    title: "Solicitar presupuesto del banner",
    lede: "Un patrocinador exclusivo en la portada y en cada portal de país durante los resultados de la noche electoral de Israel y los 3 días siguientes, 27–30 oct 2026. Precio orientativo desde $1,000 — presupuesto bajo solicitud.",
    termsTitle: "Condiciones",
    where:
      "muestra el banner en la portada y en cada portal de país durante los resultados de la noche electoral de Israel y los 3 días siguientes. No aparece en el widget de resultados de Israel. Un solo patrocinador ocupa el espacio hasta el 30 de octubre de 2026 a las 23:59, hora de Israel.",
    terms: [
      "Un banner exclusivo en el conjunto del sitio durante los resultados de la noche electoral de Israel y los 3 días siguientes, del 27 al 30 de octubre de 2026, hasta las 23:59 hora de Israel.",
      "Solo negocios no políticos: ni candidaturas, ni partidos, ni campañas, ni defensa de causas, en ningún país.",
      "Los anuncios se revisan y se etiquetan como «Patrocinado».",
      "En este sitio no se cobra ningún pago. Recibe un presupuesto por correo; si lo acepta, el pago es por factura manual. El banner se publica solo si el anuncio se aprueba y se acepta el presupuesto.",
      "Sin garantías de tráfico. La guía «desde $1,000» no es un precio fijo de compra inmediata.",
    ],
    after:
      "Envíe el formulario de presupuesto. Respondemos por correo con un precio y gestionamos el pago fuera de este sitio. La tarifa, una vez presupuestada y aceptada, es por el espacio. No es una promesa de visitas.",
    cta: "Solicitar presupuesto",
    formTitle: "Formulario de presupuesto",
    home: "Inicio",
    crumb: "Anunciar",
  },
} as const;

export function AdvertiseOffer({ lang }: { lang: "en" | "es" }) {
  const copy = COPY[lang];
  const path = lang === "es" ? "/advertise/es" : "/advertise";
  return (
    <div className="mx-auto max-w-3xl">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: copy.home, path: "/" },
          { name: copy.crumb, path },
        ])}
      />
      <p className="mb-4 text-sm text-ink-muted">
        <Link className={lang === "es" ? "font-semibold text-ink" : "text-navy underline"} href="/advertise/es/">
          Español
        </Link>
        <span aria-hidden="true"> · </span>
        <Link className={lang === "en" ? "font-semibold text-ink" : "text-navy underline"} href="/advertise/">
          English
        </Link>
      </p>
      <Breadcrumbs items={[{ href: "/", label: copy.home }, { label: copy.crumb }]} />
      <PageHeader eyebrow={copy.eyebrow} title={copy.title} lede={copy.lede} />
      <div className="prose-legal">
        <p>
          {SITE.name} {copy.where}
        </p>
        <h2>{copy.termsTitle}</h2>
        <ul>
          {copy.terms.map((term) => (
            <li key={term}>{term}</li>
          ))}
        </ul>
        <p>{copy.after}</p>
        <p>
          <a className="sponsor-pay" href="#quote-form">
            {copy.cta}
          </a>
        </p>
        <h2>{copy.formTitle}</h2>
        <QuoteForm lang={lang} defaultWant={ISRAEL_BANNER_QUOTE_WANT[lang]} />
      </div>
    </div>
  );
}
