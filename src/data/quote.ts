/**
 * Quote-request products. No payment is taken on this site: the visitor
 * submits details through FormSubmit, and the owner replies by email with a
 * price and handles payment manually by invoice.
 */
import { CONTACT_FORM_ACTION } from "@/data/contact";

export const QUOTE_FORM_ACTION = CONTACT_FORM_ACTION;

export const QUOTE_CHECKBOX_LABEL =
  "This is a quote request, not a purchase. No payment is taken on this site.";

/** Guide price for the Israel election-night banner. Not a fixed buy-now price. */
export const ISRAEL_BANNER_GUIDE_FROM_USD = 1000;

export const ISRAEL_BANNER_QUOTE_WANT = {
  en: "Israel election-night sponsor banner on the homepage and country hubs, 27–30 Oct 2026 (guide from $1,000)",
  es: "Banner de patrocinio en la portada y portales de país, noche electoral de Israel, 27–30 oct 2026 (orientativo desde $1,000)",
} as const;

export function quotePath(want?: string): string {
  if (!want?.trim()) return "/quote/";
  return `/quote/?want=${encodeURIComponent(want.trim().slice(0, 500))}`;
}
