import { EDITORIAL_BYLINE } from "@/data/editorial/model";

/** Organization byline. Never a personal name. */
export function Byline({ className = "mt-3" }: { className?: string }) {
  return <p className={`${className} text-sm font-medium text-ink`}>By {EDITORIAL_BYLINE}</p>;
}
