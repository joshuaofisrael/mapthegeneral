"use client";

import Link from "@/components/AnchorLink";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CountriesMenu } from "@/components/CountriesMenu";
import type { CountryHubLink } from "@/data/country-nav";
import { PRIMARY_NAV, SITE, TRUST_NAV } from "@/data/site";

function navClass(pathname: string, href: string) {
  const active = pathname === href || (href !== "/" && pathname.startsWith(href));
  return active ? "font-semibold text-navy" : "text-ink-muted hover:text-navy";
}

export function SiteHeader({ hubs }: { hubs: readonly CountryHubLink[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-site items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="min-w-0">
          <span className="block font-serif text-lg font-semibold tracking-tight text-ink sm:text-xl">
            {SITE.name}
          </span>
          <span className="block truncate text-xs text-ink-muted">
            World election maps and live results · unofficial · not affiliated
          </span>
        </Link>
        <nav className="hidden flex-wrap items-center justify-end gap-x-4 gap-y-1 text-sm lg:flex" aria-label="Primary">
          <CountriesMenu hubs={hubs} menuId="countries-desktop" />
          {PRIMARY_NAV.map((item) => (
            <Link key={item.href} href={item.href} className={`whitespace-nowrap ${navClass(pathname, item.href)}`}>
              {item.label}
            </Link>
          ))}
          {TRUST_NAV.map((item) => (
            <Link key={item.href} href={item.href} className={`whitespace-nowrap ${navClass(pathname, item.href)}`}>
              {item.label}
            </Link>
          ))}
        </nav>
        <button
          type="button"
          className="rounded-md border border-line px-3 py-1.5 text-sm lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" className="border-t border-line px-4 py-3 lg:hidden" aria-label="Mobile">
          <ul className="space-y-2 text-sm">
            <li>
              <CountriesMenu hubs={hubs} menuId="countries-mobile" />
            </li>
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={navClass(pathname, item.href)} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
            {TRUST_NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={navClass(pathname, item.href)} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
