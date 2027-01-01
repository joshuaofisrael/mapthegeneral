import { Suspense } from "react";
import { QuoteWantField } from "@/components/QuoteWantField";
import { QUOTE_CHECKBOX_LABEL, QUOTE_FORM_ACTION } from "@/data/quote";
import { SITE } from "@/data/legal-entity";
import { absoluteUrl } from "@/data/site";

export { QUOTE_FORM_ACTION } from "@/data/quote";

const inputClass = "mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-ink";

const COPY = {
  en: {
    name: "Name",
    email: "Email",
    what: "What they want",
    details: "Details / notes",
    submit: "Request a quote",
    privacy: (
      <>
        Quote requests are delivered to the {SITE.name} team by email through FormSubmit. See the{" "}
        <a className="underline" href="/privacy/#quote-form">
          privacy policy
        </a>
        . No payment is taken on this site; we reply by email with a price quote.
      </>
    ),
  },
  es: {
    name: "Nombre",
    email: "Correo",
    what: "Qué solicitan",
    details: "Detalles / notas",
    submit: "Solicitar presupuesto",
    privacy: (
      <>
        Las solicitudes de presupuesto llegan al equipo de {SITE.name} por correo a través de
        FormSubmit. Consulte la{" "}
        <a className="underline" href="/privacy/#quote-form">
          política de privacidad
        </a>
        . En este sitio no se cobra ningún pago; respondemos por correo con un presupuesto.
      </>
    ),
  },
} as const;

export function QuoteForm({
  lang = "en",
  defaultWant = "",
  id = "quote-form",
}: {
  lang?: "en" | "es";
  defaultWant?: string;
  id?: string;
}) {
  const copy = COPY[lang];
  return (
    <form
      id={id}
      action={QUOTE_FORM_ACTION}
      method="POST"
      className="relative not-prose my-6 rounded-xl border border-line bg-paper-card p-5 shadow-card"
    >
      <input type="hidden" name="_subject" value={`${SITE.name} quote request`} />
      <input type="hidden" name="_next" value={absoluteUrl("/quote/thanks")} />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="Site" value={SITE.name} />
      <input type="hidden" name="Type" value="quote request" />
      {/* Honeypot: off-screen, ignored by people; FormSubmit drops the submission if it is filled. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label>
          Company
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <div className="grid gap-4">
        <label className="block text-sm">
          <span className="font-medium text-ink">{copy.name}</span>
          <input type="text" name="name" required maxLength={200} autoComplete="name" className={inputClass} />
        </label>
        <label className="block text-sm">
          <span className="font-medium text-ink">{copy.email}</span>
          <input type="email" name="email" required maxLength={320} autoComplete="email" className={inputClass} />
        </label>
        <Suspense
          fallback={
            <label className="block text-sm">
              <span className="font-medium text-ink">{copy.what}</span>
              <input
                type="text"
                name="what"
                required
                maxLength={500}
                defaultValue={defaultWant}
                className={inputClass}
              />
            </label>
          }
        >
          <QuoteWantField label={copy.what} defaultWant={defaultWant} />
        </Suspense>
        <label className="block text-sm">
          <span className="font-medium text-ink">{copy.details}</span>
          <textarea name="details" rows={5} maxLength={5000} className={inputClass} />
        </label>
        <label className="flex items-start gap-2 text-sm text-ink">
          <input
            type="checkbox"
            name="quote_ack"
            value="yes"
            required
            className="mt-1 h-4 w-4 shrink-0 rounded border-line"
          />
          <span>{QUOTE_CHECKBOX_LABEL}</span>
        </label>
        <div>
          <button
            type="submit"
            className="rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-deep"
          >
            {copy.submit}
          </button>
        </div>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink-muted">{copy.privacy}</p>
    </form>
  );
}
