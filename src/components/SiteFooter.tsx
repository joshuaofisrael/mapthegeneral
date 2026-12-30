import Link from "@/components/AnchorLink";
import { CookieChoicesButton } from "@/components/GoogleAnalytics";
import { LEGAL_NAV, PRIMARY_NAV, SITE } from "@/data/site";
import { alphaCommunities } from "@/data/spain/places";
import { countryHubs } from "@/lib/country-hubs";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-navy-deep text-white">
      <div className="mx-auto grid max-w-site gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-2xl font-semibold">{SITE.name}</p>
          <p className="mt-3 max-w-lg text-sm leading-6 text-white/80">
            World election maps and live results for the countries this site covers.
          </p>
          <p className="mt-4 text-sm leading-6 text-white/80">{SITE.officialNotUs}</p>
          <p className="mt-4 text-sm leading-6">
            <a className="underline hover:text-white" href={SITE.siblingUrl}>
              US election results: {SITE.siblingName}
            </a>
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-white/60">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                <Link className="hover:underline" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link className="hover:underline" href="/countries/">
                Country hubs
              </Link>
            </li>
            <li>
              <Link className="hover:underline" href="/sources/">
                Sources
              </Link>
            </li>
            <li>
              <Link className="font-semibold hover:underline" href="/es/en/results/">
                Spain results live
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-white/60">Legal</p>
          <ul className="mt-3 space-y-2 text-sm">
            {LEGAL_NAV.map((item) => (
              <li key={item.href}>
                <Link className="hover:underline" href={item.href}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-site px-4 py-6">
          <p className="text-xs leading-5 text-white/70">
            Country hubs:{" "}
            {countryHubs().map((hub, index, list) => (
              <span key={hub.code}>
                <Link className="hover:underline" href={hub.href} lang={hub.lang} dir={hub.dir}>
                  {hub.name}
                </Link>
                {index < list.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
          <p className="mt-4 text-xs leading-5 text-white/70">
            Spain:{" "}
            {alphaCommunities().map((community, index, list) => (
              <span key={community.slug}>
                <Link className="hover:underline" href={`/es/en/${community.slug}/`}>
                  {community.officialName}
                </Link>
                {index < list.length - 1 ? " · " : ""}
              </span>
            ))}
          </p>
          <nav aria-label="Legal" className="mt-4 text-sm leading-6 text-white/90">
            {LEGAL_NAV.map((item) => (
              <span key={`strip-${item.href}`}>
                <Link className="underline hover:text-white" href={item.href}>
                  {item.label}
                </Link>
                {" · "}
              </span>
            ))}
            <CookieChoicesButton className="consent-link underline hover:text-white" />
          </nav>
          <p className="mt-2 text-xs leading-5 text-white/80">
            Candidate names and party labels are for identification only.
          </p>
        </div>
      </div>
    </footer>
  );
}
