import Link from "@/components/AnchorLink";

const LINKS = [
  { href: "/search/", label: "Search places" },
  { href: "/election-calendar/", label: "Election calendar" },
  { href: "/countries/", label: "Country hubs" },
  { href: "/results/", label: "Election results" },
  { href: "/learn/", label: "Explainers" },
];

export function CrossLinks({ omitHref }: { omitHref?: string }) {
  const unique = LINKS.filter((link) => link.href !== omitHref);
  return (
    <nav aria-label="Related sections" className="rounded-xl border border-line bg-paper-tint p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Jump across the hub</p>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm">
        {unique.map((link) => (
          <li key={link.href}>
            <Link className="font-medium text-navy hover:underline" href={link.href}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
