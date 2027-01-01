"use client";

import { useSearchParams } from "next/navigation";

const inputClass = "mt-1 w-full rounded-md border border-line bg-white px-3 py-2 text-ink";

/** Prefills "what they want" from ?want= when present, else from the product default. */
export function QuoteWantField({
  label,
  defaultWant,
}: {
  label: string;
  defaultWant?: string;
}) {
  const fromQuery = useSearchParams().get("want");
  const value =
    fromQuery && fromQuery.length <= 500 ? fromQuery : (defaultWant ?? "");
  return (
    <label className="block text-sm">
      <span className="font-medium text-ink">{label}</span>
      <input
        type="text"
        name="what"
        required
        maxLength={500}
        defaultValue={value}
        className={inputClass}
      />
    </label>
  );
}
