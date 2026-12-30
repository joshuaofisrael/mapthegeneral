import Link from "@/components/AnchorLink";
import { SITE } from "@/data/site";

export function OfficialNotice({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <aside
      className={`rounded-lg border border-notice-line bg-notice-wash px-4 py-3 text-sm leading-6 text-navy-deep ${className}`}
      role="note"
    >
      <p className="font-semibold">Not an official election website</p>
      <p className="mt-1 text-ink">
        {compact
          ? `${SITE.name} is unofficial and independent. Confirm dates, ballots and results with the official election office named on the page.`
          : SITE.officialNotUs}{" "}
        Election dates can change, so confirm every polling day with the official office before you rely on it. See the{" "}
        <Link className="underline underline-offset-2" href="/disclaimer/">
          disclaimer
        </Link>
        .
      </p>
    </aside>
  );
}
