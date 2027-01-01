import Link from "@/components/AnchorLink";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { CONTACT_FORM_ACTION } from "@/data/contact";
import { SPONSOR_QUOTE_WANT } from "@/data/sponsorship";
import { SITE, absoluteUrl } from "@/data/site";
import { breadcrumbJsonLd } from "@/lib/metadata";

const inputClass = "mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-ink";

const COPY = {
  en: {
    eyebrow: "Sponsorship",
    title: "Request a quote",
    lede: "One exclusive sponsor on the homepage and every country hub during Israel election night results + 3 days, 27–30 Oct 2026. Guide price from $1,000; final price is quoted on request.",
    termsTitle: "Terms",
    where:
      "shows the banner on the homepage and on each country hub during Israel election night results and the next 3 days. It does not appear in the Israel results embed. One sponsor occupies the slot through 30 Oct 2026 at 23:59 Israel time.",
    terms: [
      "One exclusive banner across the site during Israel election night results + 3 days, 27–30 Oct 2026, through 30 Oct 23:59 Israel time.",
      "Non-political businesses only: no candidates, parties, campaigns or issue advocacy in any country.",
      "Ads are reviewed and labelled 'Sponsored'.",
      "No payment is taken on this site. If the placement is a fit, we reply by email with a price quote and invoice.",
      "No traffic guarantees.",
    ],
    after:
      "Submit the quote request below. We reply by email with a quoted price and handle payment manually off-site. The banner runs only after the ad is approved. The fee is for the placement. It is not a promise of visits.",
    formTitle: "Quote request",
    name: "Name",
    email: "Email",
    want: "What you want",
    notes: "Details / notes",
    notesHint: "Company, creative link, preferred dates, or anything else we should know.",
    ack: "This is a quote request, not a purchase. No payment is taken on this site.",
    submit: "Request a quote",
    privacy:
      "Messages are delivered by email through FormSubmit. See the privacy policy. Please do not include payment card numbers in this form.",
    home: "Home",
    crumb: "Advertise",
  },
  es: {
    eyebrow: "Patrocinio",
    title: "Solicitar una cotización",
    lede: "Un patrocinador exclusivo en la portada y en cada portal de país durante los resultados de la noche electoral de Israel y los 3 días siguientes, 27–30 oct 2026. Precio orientativo desde $1,000; el precio final se cotiza a solicitud.",
    termsTitle: "Condiciones",
    where:
      "muestra el banner en la portada y en cada portal de país durante los resultados de la noche electoral de Israel y los 3 días siguientes. No aparece en el widget de resultados de Israel. Un solo patrocinador ocupa el espacio hasta el 30 de octubre de 2026 a las 23:59, hora de Israel.",
    terms: [
      "Un banner exclusivo en el conjunto del sitio durante los resultados de la noche electoral de Israel y los 3 días siguientes, del 27 al 30 de octubre de 2026, hasta las 23:59 hora de Israel.",
      "Solo negocios no políticos: ni candidaturas, ni partidos, ni campañas, ni defensa de causas, en ningún país.",
      "Los anuncios se revisan y se etiquetan como «Patrocinado».",
      "En este sitio no se cobra ningún pago. Si el espacio encaja, respondemos por correo con una cotización y una factura.",
      "Sin garantías de tráfico.",
    ],
    after:
      "Envíe la solicitud de cotización a continuación. Respondemos por correo con un precio cotizado y el pago se gestiona manualmente fuera del sitio. El banner se publica solo si el anuncio se aprueba. La tarifa es por el espacio. No es una promesa de visitas.",
    formTitle: "Solicitud de cotización",
    name: "Nombre",
    email: "Correo electrónico",
    want: "Qué desea",
    notes: "Detalles / notas",
    notesHint: "Empresa, enlace creativo, fechas preferidas u otra información útil.",
    ack: "This is a quote request, not a purchase. No payment is taken on this site.",
    submit: "Solicitar una cotización",
    privacy:
      "Los mensajes se entregan por correo mediante FormSubmit. Consulte la política de privacidad. No incluya números de tarjeta de pago en este formulario.",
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
      </div>
      <form
        action={CONTACT_FORM_ACTION}
        method="POST"
        className="relative not-prose my-6 rounded-xl border border-line bg-paper-card p-5 shadow-card"
      >
        <input type="hidden" name="_subject" value={`${SITE.name} quote request`} />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_next" value={absoluteUrl("/advertise/thanks")} />
        <input type="hidden" name="Site" value={SITE.name} />
        <input type="hidden" name="Language" value={lang} />
        <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
          <label>
            Company
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>
        <h2 className="text-lg font-semibold text-ink">{copy.formTitle}</h2>
        <div className="mt-4 grid gap-4">
          <label className="block text-sm">
            <span className="font-medium text-ink">{copy.name}</span>
            <input type="text" name="name" required maxLength={200} autoComplete="name" className={inputClass} />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-ink">{copy.email}</span>
            <input type="email" name="email" required maxLength={320} autoComplete="email" className={inputClass} />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-ink">{copy.want}</span>
            <input
              type="text"
              name="what_they_want"
              required
              maxLength={500}
              defaultValue={SPONSOR_QUOTE_WANT}
              className={inputClass}
            />
          </label>
          <label className="block text-sm">
            <span className="font-medium text-ink">{copy.notes}</span>
            <textarea
              name="details"
              rows={5}
              maxLength={5000}
              placeholder={copy.notesHint}
              className={inputClass}
            />
          </label>
          <label className="flex items-start gap-3 text-sm text-ink">
            <input
              type="checkbox"
              name="quote_ack"
              value="yes"
              required
              className="mt-1 h-4 w-4 shrink-0 rounded border-line"
            />
            <span>{copy.ack}</span>
          </label>
          <div>
            <button
              type="submit"
              className="sponsor-pay rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-deep"
            >
              {copy.submit}
            </button>
          </div>
        </div>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          {copy.privacy}{" "}
          <a className="underline" href="/privacy/#contact-form">
            {lang === "es" ? "Política de privacidad" : "Privacy policy"}
          </a>
          .
        </p>
      </form>
    </div>
  );
}
